export const CacheKeys = {
  health: 'health',
  projects: 'cms:projects',
  project: (slug: string) => `cms:project:${slug}`,
  team: 'cms:team',
  services: 'cms:services',
  adminOverview: 'admin:overview',
  quotation: (token: string) => `quote:${token}`,
  quotationPdf: (token: string) => `quote:pdf:${token}`,
  chatSession: (id: string) => `chat:session:${id}`,
} as const;

export const CacheTtl = {
  health: 20,
  cms: 300,
  adminOverview: 10,
  quotation: 30,
  quotationPdf: 300,
} as const;
