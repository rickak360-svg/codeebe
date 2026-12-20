import { Injectable } from '@nestjs/common';
import { LeadStatus } from '@prisma/client';
import { CacheKeys, CacheTtl } from '../cache/cache.keys';
import { CacheService } from '../cache/cache.service';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectsService } from '../projects/projects.service';
import { ServicesService } from '../services/services.service';
import { TeamService } from '../team/team.service';

@Injectable()
export class AdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly projectsService: ProjectsService,
    private readonly teamService: TeamService,
    private readonly servicesService: ServicesService,
    private readonly cache: CacheService,
  ) {}

  async getOverview() {
    return this.cache.wrap(
      CacheKeys.adminOverview,
      CacheTtl.adminOverview,
      async () => {
        const [statusGroups, leadsHot, projects, team, services, recentLeads] =
          await Promise.all([
            this.prisma.lead.groupBy({
              by: ['status'],
              _count: { _all: true },
            }),
            this.prisma.lead.count({ where: { scoreLabel: 'hot' } }),
            this.projectsService.countStats(),
            this.teamService.countStats(),
            this.servicesService.countStats(),
            this.prisma.lead.findMany({
              orderBy: { createdAt: 'desc' },
              take: 5,
              select: {
                id: true,
                fullName: true,
                email: true,
                projectType: true,
                status: true,
                score: true,
                scoreLabel: true,
                createdAt: true,
              },
            }),
          ]);

        const countFor = (status: LeadStatus) =>
          statusGroups.find((g) => g.status === status)?._count._all ?? 0;
        const leadsTotal = statusGroups.reduce(
          (sum, group) => sum + group._count._all,
          0,
        );

        return {
          leads: {
            total: leadsTotal,
            new: countFor(LeadStatus.new),
            hot: leadsHot,
            meetingScheduled: countFor(LeadStatus.meeting_scheduled),
            converted: countFor(LeadStatus.converted),
          },
          projects,
          team,
          services,
          recentLeads: recentLeads.map((l) => ({
            ...l,
            createdAt: l.createdAt.toISOString(),
          })),
        };
      },
    );
  }
}
