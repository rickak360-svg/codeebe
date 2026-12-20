export type ServiceId =
  | "consulting-sites"
  | "book-appointment"
  | "ecommerce"
  | "car-rental"
  | "management-system"
  | "gym"
  | "event-management"
  | "clinic";

export type PlanId =
  | "basics"
  | "professional"
  | "enterprise"
  | "cms"
  | "custom";

export type ConfigStep = 1 | 2;

export type ServicePlan = {
  id: PlanId;
  name: string;
  badge: string;
  tagline: string;
  deliverables: string;
  highlights: string[];
  timeline: string;
  hosting: string;
  support: string;
  price: number;
  popular?: boolean;
};

export type Service = {
  id: ServiceId;
  title: string;
  description: string;
  icon: string;
  emoji: string;
  startingPrice: number;
  plans: ServicePlan[];
};

export const services: Service[] = [
  {
    id: "consulting-sites",
    title: "Consulting Sites",
    description: "Informational sites that establish trust and capture leads.",
    icon: "business_center",
    emoji: "💼",
    startingPrice: 10000,
    plans: [
      {
        id: "basics",
        name: "Basics",
        badge: "Starter",
        tagline: "Clean, professional presence",
        deliverables:
          "Standard 5-page informational site, mobile-responsive layout",
        highlights: [
          "Up to 5 pages",
          "Mobile-responsive layout",
          "Contact / inquiry form",
          "1 year hosting · 45 days support",
        ],
        timeline: "10 – 12 Days",
        hosting: "1 Year",
        support: "45 Days",
        price: 10000,
      },
      {
        id: "professional",
        name: "Professional",
        badge: "Most Popular",
        tagline: "Custom design that converts",
        deliverables:
          "Up to 12 pages, custom UI design, lead capture forms, blog",
        highlights: [
          "Up to 12 pages",
          "Custom UI design",
          "Lead capture forms",
          "Blog section",
          "1 year hosting · 45 days support",
        ],
        timeline: "18 – 20 Days",
        hosting: "1 Year",
        support: "45 Days",
        price: 25000,
        popular: true,
      },
    ],
  },
  {
    id: "book-appointment",
    title: "Book Appointment",
    description: "Online booking with calendars, services, and automation.",
    icon: "event_available",
    emoji: "📅",
    startingPrice: 18000,
    plans: [
      {
        id: "basics",
        name: "Basics",
        badge: "Starter",
        tagline: "Bookings that run themselves",
        deliverables:
          "Online booking engine, calendar sync, service catalog, automation",
        highlights: [
          "Online booking engine",
          "Calendar sync",
          "Service catalog",
          "Basic automation",
          "1 year hosting · 45 days support",
        ],
        timeline: "12 – 15 Days",
        hosting: "1 Year",
        support: "45 Days",
        price: 18000,
      },
      {
        id: "professional",
        name: "Professional",
        badge: "Most Popular",
        tagline: "Multi-staff & payments ready",
        deliverables:
          "Multi-staff/location booking, payment gateway integration",
        highlights: [
          "Multi-staff / location booking",
          "Payment gateway",
          "Advanced scheduling",
          "1 year hosting · 45 days support",
        ],
        timeline: "20 – 25 Days",
        hosting: "1 Year",
        support: "45 Days",
        price: 40000,
        popular: true,
      },
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    description: "Online stores designed to sell well and keep customers coming back.",
    icon: "storefront",
    emoji: "🛒",
    startingPrice: 20000,
    plans: [
      {
        id: "cms",
        name: "CMS Plan",
        badge: "Budget Friendly",
        tagline: "WooCommerce / Shopify",
        deliverables:
          "Up to 100 products setup, standard gateway integration",
        highlights: [
          "WooCommerce or Shopify",
          "Up to 100 products",
          "Standard payment gateway",
          "1 year hosting · 45 days support",
        ],
        timeline: "15 – 20 Days",
        hosting: "1 Year",
        support: "45 Days",
        price: 20000,
        popular: true,
      },
      {
        id: "custom",
        name: "Custom Build",
        badge: "Scale Ready",
        tagline: "Tailored stack & checkout",
        deliverables:
          "Tailored stack/architecture, high-performance checkout",
        highlights: [
          "Custom architecture",
          "High-performance checkout",
          "Full feature flexibility",
          "1 year hosting · 60 days support",
        ],
        timeline: "30 – 40 Days",
        hosting: "1 Year",
        support: "60 Days",
        price: 50000,
      },
    ],
  },
  {
    id: "saas",
    title: "Subscription products",
    description: "Products customers can sign in to, pay for, and manage.",
    icon: "cloud",
    emoji: "⚡",
    startingPrice: 99000,
    baseWeeks: 8,
  },
  {
    id: "ai-solutions",
    title: "Smart helpers",
    description: "Assistants, document sorting, and automation for everyday work.",
    icon: "smart_toy",
    emoji: "🤖",
    startingPrice: 69000,
    baseWeeks: 6,
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    description: "Polished apps for iPhone, Android, or both.",
    icon: "smartphone",
    emoji: "📱",
    startingPrice: 89000,
    baseWeeks: 7,
  },
  {
    id: "cloud-devops",
    title: "Reliable hosting",
    description: "A steady setup, safe launches, and care after go-live.",
    icon: "cloud_sync",
    emoji: "☁️",
    startingPrice: 39000,
    baseWeeks: 4,
  },
];

export const buildApproachesByService: Partial<Record<ServiceId, BuildApproach[]>> = {
  "web-development": [
    {
      id: "cms",
      label: "Easy-edit website",
      description: "A faster launch, with pages your team can update.",
      icon: "web",
      platforms: ["Easy editing", "Quick launch"],
      priceMultiplier: 0.72,
      timelineMultiplier: 0.85,
      savingsLabel: "Budget friendly",
    },
    {
      id: "custom",
      label: "Custom Build",
      description: "A tailored build with full control and a polished finish.",
      icon: "code",
      platforms: ["Custom design", "Full control"],
      priceMultiplier: 1.35,
      timelineMultiplier: 1.2,
    },
  ],
  ecommerce: [
    {
      id: "cms",
      label: "Ready-made store",
      description: "A proven checkout and a quicker launch.",
      icon: "store",
      platforms: ["Proven checkout", "Quick launch"],
      priceMultiplier: 0.75,
      timelineMultiplier: 0.88,
      savingsLabel: "Budget friendly",
    },
    {
      id: "custom",
      label: "Custom Store",
      description: "A custom store with room for the features you need.",
      icon: "shopping_cart",
      platforms: ["Custom store", "Room to grow"],
      priceMultiplier: 1.4,
      timelineMultiplier: 1.25,
    },
  ],
};

export function serviceNeedsBuildApproach(serviceId: ServiceId): boolean {
  return serviceId in buildApproachesByService;
}

export function getBuildApproaches(serviceId: ServiceId): BuildApproach[] {
  return buildApproachesByService[serviceId] ?? [];
}

export function getBuildApproach(serviceId: ServiceId, buildApproachId: BuildApproachId) {
  return getBuildApproaches(serviceId).find((b) => b.id === buildApproachId);
}

export const projectTypesByService: Record<ServiceId, ProjectType[]> = {
  "web-development": [
    { id: "landing-page", label: "Landing Page", priceMultiplier: 0.85, timelineMultiplier: 0.75 },
    { id: "business-website", label: "Business Website", priceMultiplier: 1, timelineMultiplier: 1 },
    { id: "corporate-website", label: "Corporate Website", priceMultiplier: 1.35, timelineMultiplier: 1.2 },
    { id: "portfolio", label: "Portfolio", priceMultiplier: 0.9, timelineMultiplier: 0.85 },
    { id: "restaurant-website", label: "Restaurant Website", priceMultiplier: 1.1, timelineMultiplier: 1 },
    { id: "real-estate-website", label: "Real Estate Website", priceMultiplier: 1.25, timelineMultiplier: 1.15 },
    { id: "booking-website", label: "Booking Website", priceMultiplier: 1.4, timelineMultiplier: 1.25 },
    { id: "healthcare-website", label: "Healthcare Website", priceMultiplier: 1.3, timelineMultiplier: 1.2 },
    { id: "education-website", label: "Education Website", priceMultiplier: 1.2, timelineMultiplier: 1.1 },
    { id: "custom-web-app", label: "Custom Web Application", priceMultiplier: 1.85, timelineMultiplier: 1.5 },
  ],
  ecommerce: [
    { id: "fashion-store", label: "Fashion Store", priceMultiplier: 1, timelineMultiplier: 1 },
    { id: "grocery", label: "Grocery", priceMultiplier: 1.15, timelineMultiplier: 1.1 },
    { id: "medicine", label: "Medicine", priceMultiplier: 1.25, timelineMultiplier: 1.15 },
    { id: "electronics", label: "Electronics", priceMultiplier: 1.1, timelineMultiplier: 1.05 },
    { id: "jewelry", label: "Jewelry", priceMultiplier: 1.05, timelineMultiplier: 1 },
    { id: "furniture", label: "Furniture", priceMultiplier: 1.1, timelineMultiplier: 1.05 },
    { id: "wholesale", label: "Wholesale", priceMultiplier: 1.35, timelineMultiplier: 1.2 },
    { id: "multi-vendor", label: "Multi Vendor", priceMultiplier: 1.65, timelineMultiplier: 1.4 },
    { id: "b2b-ecommerce", label: "Business-to-business store", priceMultiplier: 1.5, timelineMultiplier: 1.3 },
    { id: "custom-store", label: "Custom Store", priceMultiplier: 1.9, timelineMultiplier: 1.55 },
  ],
  saas: [
    { id: "crm", label: "Customer records", priceMultiplier: 1, timelineMultiplier: 1 },
    { id: "erp", label: "Business operations", priceMultiplier: 1.6, timelineMultiplier: 1.45 },
    { id: "hrms", label: "People and HR", priceMultiplier: 1.35, timelineMultiplier: 1.25 },
    { id: "booking-saas", label: "Booking product", priceMultiplier: 1.15, timelineMultiplier: 1.1 },
    { id: "marketplace", label: "Marketplace", priceMultiplier: 1.75, timelineMultiplier: 1.5 },
    { id: "learning-platform", label: "Learning Platform", priceMultiplier: 1.4, timelineMultiplier: 1.3 },
    { id: "subscription-saas", label: "Subscription product", priceMultiplier: 1.25, timelineMultiplier: 1.15 },
    { id: "ai-saas", label: "Smart subscription product", priceMultiplier: 1.55, timelineMultiplier: 1.35 },
    { id: "internal-dashboard", label: "Internal Dashboard", priceMultiplier: 1.1, timelineMultiplier: 1.05 },
    { id: "custom-saas", label: "Custom subscription product", priceMultiplier: 2, timelineMultiplier: 1.65 },
  ],
  "ai-solutions": [
    { id: "ai-chatbot", label: "Customer assistant", priceMultiplier: 0.9, timelineMultiplier: 0.85 },
    { id: "document-ai", label: "Document sorting", priceMultiplier: 1.15, timelineMultiplier: 1.1 },
    { id: "recommendation-engine", label: "Smart recommendations", priceMultiplier: 1.25, timelineMultiplier: 1.15 },
    { id: "computer-vision", label: "Image understanding", priceMultiplier: 1.4, timelineMultiplier: 1.25 },
    { id: "process-automation", label: "Process Automation", priceMultiplier: 1.1, timelineMultiplier: 1.05 },
    { id: "ai-saas-product", label: "Smart subscription product", priceMultiplier: 1.65, timelineMultiplier: 1.45 },
    { id: "custom-ai-integration", label: "Custom smart helper", priceMultiplier: 1.35, timelineMultiplier: 1.2 },
    { id: "voice-assistant", label: "Voice Assistant", priceMultiplier: 1.3, timelineMultiplier: 1.2 },
    { id: "data-analytics-ai", label: "Smart reports", priceMultiplier: 1.2, timelineMultiplier: 1.1 },
    { id: "enterprise-ai", label: "Company-wide smart tools", priceMultiplier: 1.9, timelineMultiplier: 1.6 },
  ],
  "mobile-apps": [
    { id: "ios-app", label: "iOS App", priceMultiplier: 1, timelineMultiplier: 1 },
    { id: "android-app", label: "Android App", priceMultiplier: 1, timelineMultiplier: 1 },
    { id: "cross-platform", label: "iPhone and Android app", priceMultiplier: 1.2, timelineMultiplier: 1.1 },
    { id: "ecommerce-app", label: "E-Commerce App", priceMultiplier: 1.35, timelineMultiplier: 1.2 },
    { id: "on-demand-app", label: "On-Demand App", priceMultiplier: 1.45, timelineMultiplier: 1.3 },
    { id: "social-app", label: "Social App", priceMultiplier: 1.55, timelineMultiplier: 1.35 },
    { id: "fitness-health", label: "Fitness & Health", priceMultiplier: 1.2, timelineMultiplier: 1.1 },
    { id: "food-delivery", label: "Food Delivery", priceMultiplier: 1.4, timelineMultiplier: 1.25 },
    { id: "fintech-app", label: "Money and payments app", priceMultiplier: 1.6, timelineMultiplier: 1.4 },
    { id: "custom-mobile", label: "Custom Mobile App", priceMultiplier: 1.85, timelineMultiplier: 1.55 },
  ],
  "cloud-devops": [
    { id: "cloud-migration", label: "Move to new hosting", priceMultiplier: 1.2, timelineMultiplier: 1.15 },
    { id: "cicd-pipeline", label: "Safer releases", priceMultiplier: 0.95, timelineMultiplier: 0.9 },
    { id: "kubernetes", label: "Larger hosting setup", priceMultiplier: 1.35, timelineMultiplier: 1.2 },
    { id: "serverless", label: "Pay-as-you-grow hosting", priceMultiplier: 1.15, timelineMultiplier: 1.05 },
    { id: "aws-gcp-setup", label: "Hosting setup", priceMultiplier: 1.1, timelineMultiplier: 1 },
    { id: "devops-consulting", label: "Launch guidance", priceMultiplier: 0.85, timelineMultiplier: 0.8 },
    { id: "monitoring-logging", label: "Health monitoring", priceMultiplier: 0.9, timelineMultiplier: 0.85 },
    { id: "security-hardening", label: "Stronger security", priceMultiplier: 1.1, timelineMultiplier: 1 },
    { id: "infrastructure-code", label: "Repeatable setup", priceMultiplier: 1.05, timelineMultiplier: 1 },
    { id: "custom-devops", label: "Custom hosting care", priceMultiplier: 1.5, timelineMultiplier: 1.35 },
  ],
};

export const comparisonRows: ComparisonRow[] = [
  { key: "pages", label: "Pages" },
  { key: "design", label: "Design" },
  { key: "responsive", label: "Responsive" },
  { key: "seo", label: "Search-friendly" },
  { key: "cms", label: "Easy editing" },
  { key: "adminPanel", label: "Admin Panel" },
  { key: "paymentGateway", label: "Online payments" },
  { key: "authentication", label: "Customer sign-in" },
  { key: "apiIntegration", label: "Connected tools" },
  { key: "dashboard", label: "Dashboard" },
  { key: "analytics", label: "Analytics" },
  { key: "security", label: "Security" },
  { key: "performance", label: "Performance" },
  { key: "hostingSupport", label: "Hosting Support" },
  { key: "maintenance", label: "Maintenance" },
  { key: "support", label: "Support" },
];

const basicFeatures: Record<string, boolean | string> = {
  pages: "Up to 5",
  design: "Template-based",
  responsive: true,
  seo: "Basic",
  cms: false,
  adminPanel: false,
  paymentGateway: false,
  authentication: false,
  apiIntegration: false,
  dashboard: false,
  analytics: "Basic",
  security: "Standard",
  performance: "Optimized",
  hostingSupport: "3 months",
  maintenance: "1 month",
  support: "Email",
};

const professionalFeatures: Record<string, boolean | string> = {
  pages: "Up to 15",
  design: "Custom",
  responsive: true,
  seo: "Advanced",
  cms: true,
  adminPanel: true,
  paymentGateway: true,
  authentication: true,
  apiIntegration: "Standard",
  dashboard: true,
  analytics: "Advanced",
  security: "Enhanced",
  performance: "Premium",
  hostingSupport: "6 months",
  maintenance: "3 months",
  support: "Priority",
};

const enterpriseFeatures: Record<string, boolean | string> = {
  pages: "Unlimited",
  design: "Bespoke",
  responsive: true,
  seo: "Enterprise",
  cms: true,
  adminPanel: true,
  paymentGateway: true,
  authentication: true,
  apiIntegration: "Custom",
  dashboard: true,
  analytics: "Custom",
  security: "Enterprise-grade",
  performance: "Maximum",
  hostingSupport: "12 months",
  maintenance: "6 months",
  support: "Dedicated",
};

export const packageTiers: PackageTier[] = [
  {
    id: "basic",
    name: "Basic",
    badge: "Budget Friendly",
    tagline: "Best for startups",
    highlights: ["Small businesses", "Landing pages", "Simple websites"],
    priceMultiplier: 1,
    timelineMultiplier: 1,
    features: basicFeatures,
  },
  {
    id: "professional",
    name: "Professional",
    badge: "Most Popular",
    tagline: "Recommended",
    highlights: ["Growing teams", "Custom design", "Full feature set"],
    priceMultiplier: 1.5,
    timelineMultiplier: 1.25,
    popular: true,
    features: professionalFeatures,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Enterprise",
    tagline: "Built for scale",
    highlights: ["Large organizations", "Custom systems", "Dedicated team", "Priority support"],
    priceMultiplier: 2,
    timelineMultiplier: 1.55,
    features: enterpriseFeatures,
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getService(id: ServiceId) {
  return services.find((s) => s.id === id);
}

export function getServicePlans(serviceId: ServiceId): ServicePlan[] {
  return getService(serviceId)?.plans ?? [];
}

export function getPlan(serviceId: ServiceId, planId: PlanId) {
  return getServicePlans(serviceId).find((p) => p.id === planId);
}

export function isPlanIdForService(serviceId: ServiceId, planId: string): planId is PlanId {
  return getServicePlans(serviceId).some((p) => p.id === planId);
}

export function calculateEstimate(serviceId: ServiceId, planId: PlanId) {
  const plan = getPlan(serviceId, planId);
  if (!plan) {
    throw new Error(`Unknown plan ${planId} for service ${serviceId}`);
  }

  return {
    price: plan.price,
    priceFormatted: formatINR(plan.price),
    timeline: plan.timeline,
    hosting: plan.hosting,
    support: plan.support,
    deliverables: plan.deliverables,
  };
}

export function buildEstimateUrl(serviceId: ServiceId, planId: PlanId) {
  const estimate = calculateEstimate(serviceId, planId);
  const params = new URLSearchParams({
    service: serviceId,
    package: planId,
    price: String(estimate.price),
    timeline: estimate.timeline,
  });
  return `/packages/inquiry?${params.toString()}`;
}

export function buildContactUrl(serviceId: ServiceId, planId: PlanId) {
  const params = new URLSearchParams({
    service: serviceId,
    package: planId,
  });
  return `/contact?${params.toString()}`;
}
