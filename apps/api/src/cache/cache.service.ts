import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

type MemoryEntry = { expiresAt: number; value: string };

@Injectable()
export class CacheService implements OnModuleDestroy {
  private readonly logger = new Logger(CacheService.name);
  private readonly memory = new Map<string, MemoryEntry>();
  private readonly inflight = new Map<string, Promise<unknown>>();
  private readonly redis: Redis | null;
  private readonly cleanupTimer: NodeJS.Timeout;
  hits = 0;
  misses = 0;

  constructor() {
    this.redis = this.connectRedis();
    this.cleanupTimer = setInterval(() => this.evictExpiredMemory(), 60_000);
    this.cleanupTimer.unref?.();
  }

  get redisEnabled(): boolean {
    return this.redis !== null;
  }

  async get<T>(key: string): Promise<T | null> {
    const local = this.readMemory<T>(key);
    if (local !== null) {
      this.hits += 1;
      return local;
    }

    if (this.redis) {
      try {
        const raw = await this.redis.get(key);
        if (raw) {
          this.hits += 1;
          const parsed = JSON.parse(raw) as T;
          this.writeMemory(key, raw, 15);
          return parsed;
        }
      } catch (err) {
        this.logger.warn(`Redis GET failed for ${key}: ${(err as Error).message}`);
      }
    }

    this.misses += 1;
    return null;
  }

  async set(key: string, value: unknown, ttlSeconds: number): Promise<void> {
    const raw = JSON.stringify(value);
    this.writeMemory(key, raw, ttlSeconds);

    if (!this.redis) return;
    try {
      await this.redis.set(key, raw, 'EX', Math.max(1, ttlSeconds));
    } catch (err) {
      this.logger.warn(`Redis SET failed for ${key}: ${(err as Error).message}`);
    }
  }

  async del(...keys: string[]): Promise<void> {
    for (const key of keys) {
      this.memory.delete(key);
    }
    if (!this.redis || keys.length === 0) return;
    try {
      await this.redis.del(...keys);
    } catch (err) {
      this.logger.warn(`Redis DEL failed: ${(err as Error).message}`);
    }
  }

  async wrap<T>(
    key: string,
    ttlSeconds: number,
    factory: () => Promise<T>,
  ): Promise<T> {
    const cached = await this.get<T>(key);
    if (cached !== null) return cached;

    const pending = this.inflight.get(key) as Promise<T> | undefined;
    if (pending) return pending;

    const task = (async () => {
      const value = await factory();
      await this.set(key, value, ttlSeconds);
      return value;
    })().finally(() => {
      this.inflight.delete(key);
    });

    this.inflight.set(key, task);
    return task;
  }

  async getBuffer(key: string): Promise<Buffer | null> {
    const encoded = await this.get<string>(key);
    if (!encoded) return null;
    return Buffer.from(encoded, 'base64');
  }

  async setBuffer(key: string, value: Buffer, ttlSeconds: number): Promise<void> {
    await this.set(key, value.toString('base64'), ttlSeconds);
  }

  async onModuleDestroy() {
    clearInterval(this.cleanupTimer);
    if (this.redis) {
      await this.redis.quit().catch(() => undefined);
    }
  }

  private connectRedis(): Redis | null {
    const url = process.env.REDIS_URL;
    if (
      !url ||
      process.env.NODE_ENV === 'test' ||
      process.env.REDIS_CACHE === 'false'
    ) {
      this.logger.log('Redis cache using in-memory fallback');
      return null;
    }

    const needsTls = url.startsWith('rediss://') || /upstash\.io/i.test(url);
    const client = new Redis(url, {
      maxRetriesPerRequest: 1,
      enableOfflineQueue: false,
      lazyConnect: true,
      ...(needsTls ? { tls: {} } : {}),
    });

    client.on('error', (err) => {
      this.logger.warn(`Redis cache connection error: ${err.message}`);
    });

    void client.connect().then(
      () => this.logger.log('Redis cache connected'),
      (err: Error) =>
        this.logger.warn(
          `Redis cache unavailable, using memory fallback: ${err.message}`,
        ),
    );

    return client;
  }

  private readMemory<T>(key: string): T | null {
    const entry = this.memory.get(key);
    if (!entry) return null;
    if (entry.expiresAt <= Date.now()) {
      this.memory.delete(key);
      return null;
    }
    return JSON.parse(entry.value) as T;
  }

  private writeMemory(key: string, raw: string, ttlSeconds: number) {
    if (this.memory.size > 500) {
      this.evictExpiredMemory();
    }
    this.memory.set(key, {
      value: raw,
      expiresAt: Date.now() + Math.max(1, ttlSeconds) * 1000,
    });
  }

  private evictExpiredMemory() {
    const now = Date.now();
    for (const [key, entry] of this.memory) {
      if (entry.expiresAt <= now) this.memory.delete(key);
    }
  }
}
