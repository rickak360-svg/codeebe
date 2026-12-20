export type ServiceId =
  | "consulting-sites"
  | "book-appointment"
  | "ecommerce"
  | "car-rental"
  | "management-system"
  | "gym"
  | "event-management"
  | "clinic";

export type PlanId = "basics" | "professional" | "enterprise" | "cms" | "custom";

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

const sharedHosting = "1 Year";
const sharedSupport = "45 Days";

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
        deliverables: "Standard 5-page informational site, mobile-responsive layout",
        highlights: ["Up to 5 pages", "Mobile-responsive layout", "Contact / inquiry form", "1 year hosting · 45 days support"],
        timeline: "10 - 12 Days",
        hosting: sharedHosting,
        support: sharedSupport,
        price: 10000,
      },
      {
        id: "professional",
        name: "Professional",
        badge: "Most Popular",
        tagline: "Custom design that converts",
        deliverables: "Up to 12 pages, custom UI design, lead capture forms, blog",
        highlights: ["Up to 12 pages", "Custom UI design", "Lead capture forms", "Blog section"],
        timeline: "18 - 20 Days",
        hosting: sharedHosting,
        support: sharedSupport,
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
        deliverables: "Online booking engine, calendar sync, service catalog, automation",
        highlights: ["Online booking engine", "Calendar sync", "Service catalog", "Basic automation"],
        timeline: "12 - 15 Days",
        hosting: sharedHosting,
        support: sharedSupport,
        price: 18000,
      },
      {
        id: "professional",
        name: "Professional",
        badge: "Most Popular",
        tagline: "Multi-staff & payments ready",
        deliverables: "Multi-staff/location booking, payment gateway integration",
        highlights: ["Multi-staff / location booking", "Payment gateway", "Advanced scheduling", "Automated reminders"],
        timeline: "20 - 25 Days",
        hosting: sharedHosting,
        support: sharedSupport,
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
        deliverables: "Up to 100 products setup, standard gateway integration",
        highlights: ["WooCommerce or Shopify", "Up to 100 products", "Standard payment gateway", "Order management"],
        timeline: "15 - 20 Days",
        hosting: sharedHosting,
        support: sharedSupport,
        price: 20000,
        popular: true,
      },
      {
        id: "custom",
        name: "Custom Build",
        badge: "Scale Ready",
        tagline: "Tailored stack & checkout",
        deliverables: "Tailored stack/architecture, high-performance checkout",
        highlights: ["Custom architecture", "High-performance checkout", "Full feature flexibility", "60 days support"],
        timeline: "30 - 40 Days",
        hosting: sharedHosting,
        support: "60 Days",
        price: 50000,
      },
    ],
  },
  {
    id: "car-rental",
    title: "Car Rental",
    description: "Fleet listings, reservations, pricing, and rental inquiries.",
    icon: "directions_car",
    emoji: "🚗",
    startingPrice: 22000,
    plans: [
      {
        id: "basics",
        name: "Basics",
        badge: "Starter",
        tagline: "Launch your rental catalog",
        deliverables: "Vehicle listings, availability inquiry, pricing pages, lead forms",
        highlights: ["Vehicle catalog", "Availability inquiry", "Lead forms", "Admin-ready content"],
        timeline: "14 - 18 Days",
        hosting: sharedHosting,
        support: sharedSupport,
        price: 22000,
      },
      {
        id: "professional",
        name: "Professional",
        badge: "Recommended",
        tagline: "Bookings and fleet management",
        deliverables: "Booking workflow, fleet filters, add-ons, inquiry automation",
        highlights: ["Booking workflow", "Fleet filters", "Add-ons", "Inquiry automation"],
        timeline: "24 - 30 Days",
        hosting: sharedHosting,
        support: "60 Days",
        price: 55000,
        popular: true,
      },
    ],
  },
  {
    id: "management-system",
    title: "Management System",
    description: "Custom dashboards and workflows for internal operations.",
    icon: "dashboard_customize",
    emoji: "📊",
    startingPrice: 45000,
    plans: [
      {
        id: "professional",
        name: "Professional",
        badge: "Core System",
        tagline: "Your workflow in one place",
        deliverables: "Admin dashboard, CRUD workflows, roles, reports, deployment",
        highlights: ["Admin dashboard", "User roles", "Reports", "Secure deployment"],
        timeline: "25 - 35 Days",
        hosting: sharedHosting,
        support: "60 Days",
        price: 45000,
        popular: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        badge: "Advanced",
        tagline: "Complex workflows and integrations",
        deliverables: "Advanced modules, integrations, audit trails, priority support",
        highlights: ["Advanced modules", "Integrations", "Audit trails", "Priority support"],
        timeline: "45 - 60 Days",
        hosting: sharedHosting,
        support: "90 Days",
        price: 95000,
      },
    ],
  },
  {
    id: "gym",
    title: "Gym & Fitness",
    description: "Memberships, classes, trainer profiles, and fitness business tools.",
    icon: "fitness_center",
    emoji: "🏋️",
    startingPrice: 18000,
    plans: [
      {
        id: "basics",
        name: "Basics",
        badge: "Starter",
        tagline: "A polished gym website",
        deliverables: "Class schedule, membership pages, trainer profiles, contact forms",
        highlights: ["Class schedule", "Membership pages", "Trainer profiles", "Contact forms"],
        timeline: "12 - 15 Days",
        hosting: sharedHosting,
        support: sharedSupport,
        price: 18000,
      },
      {
        id: "professional",
        name: "Professional",
        badge: "Recommended",
        tagline: "Membership and bookings",
        deliverables: "Membership inquiry flow, booking integrations, offers, automation",
        highlights: ["Membership flow", "Booking integrations", "Offer sections", "Automation"],
        timeline: "20 - 25 Days",
        hosting: sharedHosting,
        support: "60 Days",
        price: 42000,
        popular: true,
      },
    ],
  },
  {
    id: "event-management",
    title: "Event Management",
    description: "Event pages, registrations, vendor details, and booking inquiries.",
    icon: "celebration",
    emoji: "🎉",
    startingPrice: 20000,
    plans: [
      {
        id: "basics",
        name: "Basics",
        badge: "Starter",
        tagline: "Showcase your events",
        deliverables: "Event landing pages, gallery, inquiry forms, service sections",
        highlights: ["Event pages", "Gallery", "Inquiry forms", "Service sections"],
        timeline: "12 - 16 Days",
        hosting: sharedHosting,
        support: sharedSupport,
        price: 20000,
      },
      {
        id: "professional",
        name: "Professional",
        badge: "Recommended",
        tagline: "Registrations and automation",
        deliverables: "Registration workflow, payment-ready forms, packages, automation",
        highlights: ["Registration workflow", "Payment-ready forms", "Packages", "Automation"],
        timeline: "22 - 28 Days",
        hosting: sharedHosting,
        support: "60 Days",
        price: 48000,
        popular: true,
      },
    ],
  },
  {
    id: "clinic",
    title: "Clinic & Healthcare",
    description: "Clinic websites with appointments, doctor profiles, and patient inquiries.",
    icon: "local_hospital",
    emoji: "🏥",
    startingPrice: 20000,
    plans: [
      {
        id: "basics",
        name: "Basics",
        badge: "Starter",
        tagline: "Trust-building clinic presence",
        deliverables: "Doctor profiles, services, appointment inquiry, responsive pages",
        highlights: ["Doctor profiles", "Services", "Appointment inquiry", "Responsive pages"],
        timeline: "12 - 15 Days",
        hosting: sharedHosting,
        support: sharedSupport,
        price: 20000,
      },
      {
        id: "professional",
        name: "Professional",
        badge: "Recommended",
        tagline: "Appointments and patient flow",
        deliverables: "Appointment booking, department pages, notifications, admin workflow",
        highlights: ["Appointment booking", "Department pages", "Notifications", "Admin workflow"],
        timeline: "22 - 30 Days",
        hosting: sharedHosting,
        support: "60 Days",
        price: 50000,
        popular: true,
      },
    ],
  },
];

export const SERVICE_IDS = services.map((service) => service.id) as ServiceId[];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getService(id: ServiceId) {
  return services.find((service) => service.id === id);
}

export function getServicePlans(serviceId: ServiceId): ServicePlan[] {
  return getService(serviceId)?.plans ?? [];
}

export function getPlan(serviceId: ServiceId, planId: PlanId) {
  return getServicePlans(serviceId).find((plan) => plan.id === planId);
}

export function isPlanIdForService(serviceId: ServiceId, planId: string): planId is PlanId {
  return getServicePlans(serviceId).some((plan) => plan.id === planId);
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
