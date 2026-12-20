export type PackageId =
  | "consulting-sites"
  | "book-appointment"
  | "ecommerce"
  | "car-rental"
  | "all-services"
  | "management-system";

export type PackageFeature = {
  label: string;
  included: boolean;
};

export type PackageTier = {
  id: PackageId;
  name: string;
  tagline: string;
  icon: string;
  color: string;
  priceFrom: string;
  priceNote: string;
  timeline: string;
  popular?: boolean;
  description: string;
  features: PackageFeature[];
  highlights: string[];
  bestFor: string[];
  ctaHref: string;
};

export const packages: PackageTier[] = [
  {
    id: "consulting-sites",
    name: "Consulting Sites",
    tagline: "Trust-building informational sites",
    icon: "business_center",
    color: "#3b82f6",
    priceFrom: "₹10,000",
    priceNote: "starting from",
    timeline: "10–20 days",
    description:
      "A polished business website with pages your team can edit, built to turn visitors into enquiries.",
    features: [
      { label: "Custom responsive design", included: true },
      { label: "Up to 8 pages", included: true },
      { label: "Contact / lead forms", included: true },
      { label: "Search-friendly pages", included: true },
      { label: "Easy page editing", included: true },
      { label: "Analytics integration", included: true },
      { label: "E-commerce checkout", included: false },
      { label: "Multi-vendor marketplace", included: false },
      { label: "Admin area for your team", included: false },
      { label: "AI automation workflows", included: false },
    ],
    highlights: [
      "Looks right on phones",
      "Fast loading pages",
      "Lead capture ready",
      "1 year hosting",
      "45 days support",
    ],
    bestFor: ["Consultants", "Agencies", "Local businesses", "Portfolio brands"],
    ctaHref: "/packages#plans",
  },
  {
    id: "book-appointment",
    name: "Book Appointment",
    tagline: "Online booking that runs itself",
    icon: "event_available",
    color: "#8b5cf6",
    priceFrom: "₹18,000",
    priceNote: "starting from",
    timeline: "12–25 days",
    description:
      "Booking sites with calendar sync, service catalogs, and optional multi-staff scheduling plus payment gateway.",
    features: [
      { label: "Mobile-responsive layout", included: true },
      { label: "Online booking engine", included: true },
      { label: "Calendar sync", included: true },
      { label: "1 year hosting", included: true },
      { label: "45 days support", included: true },
      { label: "Payment gateway", included: true },
      { label: "Multi-staff / location", included: true },
      { label: "Fleet / inventory modules", included: false },
      { label: "Admin dashboard / ERP", included: false },
      { label: "Product catalog (100+)", included: false },
    ],
    highlights: [
      "Booking engine",
      "Calendar sync",
      "Payment-ready Pro plan",
      "1 year hosting",
    ],
    bestFor: ["Clinics", "Salons", "Consultants", "Service businesses"],
    ctaHref: "/packages#plans",
  },
  {
    id: "ecommerce",
    name: "eCommerce Site",
    tagline: "Sell online with confidence",
    icon: "storefront",
    color: "#10b981",
    priceFrom: "₹20,000",
    priceNote: "starting from",
    timeline: "15–40 days",
    popular: true,
    description:
      "An online store with product pages, cart, payments, and order management, set up so selling feels simple.",
    features: [
      { label: "Custom responsive design", included: true },
      { label: "Up to 8 pages", included: true },
      { label: "Contact / lead forms", included: true },
      { label: "Search-friendly pages", included: true },
      { label: "Easy page editing", included: true },
      { label: "Analytics integration", included: true },
      { label: "E-commerce checkout", included: true },
      { label: "Online payments", included: true },
      { label: "Order & inventory basics", included: true },
      { label: "Multi-vendor marketplace", included: false },
      { label: "Admin area for your team", included: false },
      { label: "AI automation workflows", included: false },
    ],
    highlights: [
      "CMS from ₹20,000",
      "Custom from ₹50,000",
      "Gateway integration",
      "1 year hosting",
    ],
    bestFor: ["D2C brands", "Retail shops", "Catalog sellers"],
    ctaHref: "/packages#plans",
  },
  {
    id: "all-services",
    name: "All Services",
    tagline: "A complete product team",
    icon: "widgets",
    color: "#ff6b00",
    priceFrom: "₹2,50,000",
    priceNote: "starting from",
    timeline: "15–50 days",
    description:
      "A complete build covering website, mobile app, connected tools, and smart helpers — for when you need a full product team.",
    features: [
      { label: "Custom responsive design", included: true },
      { label: "Unlimited scoped pages / modules", included: true },
      { label: "Contact / lead forms", included: true },
      { label: "Search-friendly pages", included: true },
      { label: "Easy page editing", included: true },
      { label: "Analytics & dashboards", included: true },
      { label: "E-commerce / marketplace", included: true },
      { label: "Payment & subscription billing", included: true },
      { label: "Admin area for your team", included: true },
      { label: "Connected business tools", included: true },
      { label: "Mobile app for iPhone and Android", included: true },
      { label: "AI automation workflows", included: true },
    ],
    highlights: [
      "Dedicated delivery squad",
      "Clear project plan included",
      "Launch and setup",
      "Priority support window",
    ],
    bestFor: ["Rental fleets", "Travel operators", "Car dealers"],
    ctaHref: "/packages#plans",
  },
  {
    id: "management-system",
    name: "Management System",
    tagline: "Dashboards to full ERP/CRM",
    icon: "dashboard",
    color: "#ff6b00",
    priceFrom: "₹40,000",
    priceNote: "starting from",
    timeline: "25–65 days",
    description:
      "Core admin dashboards with roles, workflow automation, analytics, or full ERP/CRM custom modules with enterprise database setup.",
    features: [
      { label: "Mobile-responsive layout", included: true },
      { label: "Admin dashboard", included: true },
      { label: "User roles & permissions", included: true },
      { label: "1 year hosting", included: true },
      { label: "45–90 days support", included: true },
      { label: "Workflow automation", included: true },
      { label: "Multi-department analytics", included: true },
      { label: "Custom ERP / CRM modules", included: true },
      { label: "Online booking engine", included: false },
      { label: "Fleet listing & search", included: false },
    ],
    highlights: [
      "Basics → Enterprise",
      "₹40k – ₹1,00,000",
      "Roles & workflows",
      "Up to 90 days support",
    ],
    bestFor: ["Ops teams", "SMEs", "Multi-department orgs"],
    ctaHref: "/packages#plans",
  },
];

/** Flatten unique feature labels for comparison table. */
export const comparisonFeatureLabels: string[] = [
  "Custom responsive design",
  "Search-friendly pages",
  "Easy page editing",
  "E-commerce checkout",
  "Online payments",
  "Order & inventory",
  "Admin area for your team",
  "Connected business tools",
  "Mobile app",
  "AI automation workflows",
];

export function packageHasFeature(pkg: PackageTier, label: string): boolean {
  const aliases: Record<string, string[]> = {
    "Online payments": ["Online payments", "Payment & subscription billing"],
    "Order & inventory": ["Order & inventory basics"],
    "E-commerce checkout": ["E-commerce checkout", "E-commerce / marketplace"],
    "Mobile app": ["Mobile app for iPhone and Android"],
    "Analytics & dashboards": ["Analytics integration", "Analytics & dashboards"],
    "Admin area for your team": ["Admin area for your team"],
    "Connected business tools": ["Connected business tools"],
    "AI automation workflows": ["AI automation workflows"],
    "Easy page editing": ["Easy page editing"],
    "Search-friendly pages": ["Search-friendly pages"],
    "Custom responsive design": ["Custom responsive design"],
  };

  const matchLabels = aliases[label] ?? [label];
  return pkg.features.some((f) => f.included && matchLabels.includes(f.label));
}
