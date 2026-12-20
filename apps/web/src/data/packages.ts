export type PackageId = "web-development" | "ecommerce" | "all-services";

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
    id: "web-development",
    name: "Web Development",
    tagline: "Launch-ready business sites",
    icon: "language",
    color: "#3b82f6",
    priceFrom: "₹45,000",
    priceNote: "starting from",
    timeline: "2–4 weeks",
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
      "2 weeks post-launch support",
    ],
    bestFor: ["Agencies", "Local businesses", "Startups", "Portfolio brands"],
    ctaHref: "/estimate",
  },
  {
    id: "ecommerce",
    name: "E-Commerce",
    tagline: "Sell online with confidence",
    icon: "storefront",
    color: "#10b981",
    priceFrom: "₹95,000",
    priceNote: "starting from",
    timeline: "4–7 weeks",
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
      "Product catalog & cart",
      "Secure payments",
      "Order tracking",
      "Admin product management",
    ],
    bestFor: ["D2C brands", "Retail shops", "Catalog sellers", "Service + product mixes"],
    ctaHref: "/estimate",
  },
  {
    id: "all-services",
    name: "All Services",
    tagline: "A complete product team",
    icon: "widgets",
    color: "#ff6b00",
    priceFrom: "₹2,50,000",
    priceNote: "starting from",
    timeline: "6–12 weeks",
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
    bestFor: ["SaaS founders", "Marketplaces", "Complex ops tools", "Scale-ups"],
    ctaHref: "/estimate",
  },
];

/** Flatten unique feature labels for comparison table (order preserved from All Services). */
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
