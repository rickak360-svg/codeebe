import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CacheKeys, CacheTtl } from '../cache/cache.keys';
import { CacheService } from '../cache/cache.service';
import { PrismaService } from '../prisma/prisma.service';
import { toPublicServices, toServiceItem } from './service.mapper';
import type {
  PublicServicesResponse,
  ServiceItem,
  UpsertServiceItemInput,
} from './types/service.types';

@Injectable()
export class ServicesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
  ) {}

  async findPublished(): Promise<PublicServicesResponse> {
    return this.cache.wrap(CacheKeys.services, CacheTtl.cms, async () => {
      const rows = await this.prisma.serviceItem.findMany({
        where: { published: true },
        orderBy: [{ sortOrder: 'asc' }, { title: 'asc' }],
        select: {
          kind: true,
          title: true,
          description: true,
        },
      });
      return toPublicServices(rows);
    });
  }

  async findAllAdmin(): Promise<ServiceItem[]> {
    const rows = await this.prisma.serviceItem.findMany({
      orderBy: [{ kind: 'asc' }, { sortOrder: 'asc' }, { title: 'asc' }],
    });
    return rows.map(toServiceItem);
  }

  async findOneAdmin(id: string): Promise<ServiceItem> {
    const row = await this.prisma.serviceItem.findUnique({ where: { id } });
    if (!row) {
      throw new NotFoundException(`Service item ${id} not found`);
    }
    return toServiceItem(row);
  }

  async create(input: UpsertServiceItemInput): Promise<ServiceItem> {
    this.validate(input);
    const row = await this.prisma.serviceItem.create({
      data: this.toCreateData(input),
    });
    await this.invalidatePublicCache();
    return toServiceItem(row);
  }

  async update(
    id: string,
    input: Partial<UpsertServiceItemInput>,
  ): Promise<ServiceItem> {
    try {
      const row = await this.prisma.serviceItem.update({
        where: { id },
        data: {
          ...(input.kind !== undefined && { kind: input.kind }),
          ...(input.title !== undefined && { title: input.title.trim() }),
          ...(input.description !== undefined && {
            description: input.description.trim(),
          }),
          ...(input.published !== undefined && { published: input.published }),
          ...(input.sortOrder !== undefined && { sortOrder: input.sortOrder }),
        },
      });
      await this.invalidatePublicCache();
      return toServiceItem(row);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Service item ${id} not found`);
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.prisma.serviceItem.delete({ where: { id } });
      await this.invalidatePublicCache();
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Service item ${id} not found`);
      }
      throw error;
    }
  }

  async countStats(): Promise<{ total: number; published: number }> {
    const groups = await this.prisma.serviceItem.groupBy({
      by: ['published'],
      _count: { _all: true },
    });
    const published = groups.find((g) => g.published)?._count._all ?? 0;
    const unpublished = groups.find((g) => !g.published)?._count._all ?? 0;
    return { total: published + unpublished, published };
  }

  private async invalidatePublicCache() {
    await this.cache.del(CacheKeys.services, CacheKeys.adminOverview);
  }

  private toCreateData(
    input: UpsertServiceItemInput,
  ): Prisma.ServiceItemCreateInput {
    return {
      kind: input.kind,
      title: input.title.trim(),
      description: input.description?.trim() ?? '',
      published: input.published ?? true,
      sortOrder: input.sortOrder ?? 0,
    };
  }

  private validate(input: UpsertServiceItemInput): void {
    if (!input.title?.trim()) {
      throw new BadRequestException('title is required');
    }
    if (input.kind === 'card' && !input.description?.trim()) {
      throw new BadRequestException('description is required for service cards');
    }
  }
}
