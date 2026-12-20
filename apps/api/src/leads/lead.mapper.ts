import type { Lead as DbLead } from '@prisma/client';
import type { EstimateResult, Lead } from './types/lead.types';

export const LEAD_LIST_SELECT = {
  id: true,
  fullName: true,
  email: true,
  phone: true,
  companyName: true,
  projectType: true,
  description: true,
  features: true,
  timeline: true,
  budgetRange: true,
  source: true,
  status: true,
  score: true,
  scoreLabel: true,
  createdAt: true,
  estimate: true,
} as const;

type LeadListRow = Pick<
  DbLead,
  | 'id'
  | 'fullName'
  | 'email'
  | 'phone'
  | 'companyName'
  | 'projectType'
  | 'description'
  | 'features'
  | 'timeline'
  | 'budgetRange'
  | 'source'
  | 'status'
  | 'score'
  | 'scoreLabel'
  | 'createdAt'
  | 'estimate'
>;

export function toLead(row: LeadListRow): Lead {
  return {
    id: row.id,
    fullName: row.fullName,
    email: row.email,
    phone: row.phone,
    companyName: row.companyName ?? undefined,
    projectType: row.projectType,
    description: row.description,
    features: row.features,
    timeline: row.timeline,
    budgetRange: row.budgetRange ?? undefined,
    source: row.source ?? undefined,
    status: row.status,
    score: row.score,
    scoreLabel: row.scoreLabel as 'hot' | 'warm' | 'cold',
    createdAt: row.createdAt.toISOString(),
    estimate: row.estimate
      ? (row.estimate as unknown as EstimateResult)
      : undefined,
  };
}
