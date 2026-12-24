export type Project = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  techStack: string[];
  overview: string;
  problemSolved: string;
  keyFeatures: string[];
  businessValue: string;
  costRange: string;
  screenshots?: string[];
};

export const projects: Project[] = [
  {
    slug: "turmeric-arc",
    name: "Turmeric Arc",
    category: "Interior Design",
    shortDescription:
      "Space design studio website for complete homes, from 1 RK to 5 BHK, in Ranchi.",
    techStack: ["Studio website", "Project archive", "Enquiry flow"],
    overview:
      "Turmeric Arc is a Ranchi space design studio. The site presents complete home interiors — kitchens, bedrooms, pooja rooms and ceilings — with home scales, featured residences, and a clear path to start a project.",
    problemSolved:
      "The studio needed a site that feels as considered as the rooms they design, so visitors can browse the work, understand home scales, and enquire without a generic template look.",
    keyFeatures: [
      "Studio homepage with featured residence",
      "Home scale browsing from 1 RK to 5 BHK",
      "Project archive and room stories",
      "Craft, method, and visit pages",
      "Enquiry and WhatsApp contact",
    ],
    businessValue:
      "A stronger first impression for a design studio and a clearer path from browsing rooms to starting a project.",
    costRange: "₹50,000 – ₹1,50,000",
    screenshots: [
      "/projects/turmeric-arc/01-homepage-hero.jpg",
      "/projects/turmeric-arc/02-studio-section.jpg",
    ],
  },
  {
    slug: "dream-drive-car-rental",
    name: "Dream Drive Car Rental",
    category: "Booking / Rental",
    shortDescription:
      "Car rental platform with booking flows, vehicle listings, and customer-friendly UX.",
    techStack: ["React", "Node.js", "PostgreSQL"],
    overview:
      "Dream Drive offers end-to-end rental discovery with availability-focused booking journeys.",
    problemSolved:
      "Customers wanted instant clarity on vehicles, pricing, and booking steps without back-and-forth calls.",
    keyFeatures: [
      "Vehicle search & filters",
      "Booking calendar",
      "Admin fleet management",
      "Customer accounts",
      "Email confirmations",
    ],
    businessValue:
      "Reduced manual coordination and faster booking completion.",
    costRange: "₹1,00,000 – ₹3,00,000",
    screenshots: [
      "/projects/dream-drive-car-rental/01-homepage-hero.png",
      "/projects/dream-drive-car-rental/02-journey-section.png",
    ],
  },
  {
    slug: "sona-paisa",
    name: "Sona Paisa",
    category: "Finance / Loans",
    shortDescription:
      "Loan and insurance website where people compare offers, check eligibility and apply online.",
    techStack: ["Loan calculator", "Bank comparison", "Online applications"],
    overview:
      "Sona Paisa is a financial services website (sonapaisa.com) covering personal, vehicle, home and gold loans, credit cards and insurance, with tools to compare banks and plan repayments.",
    problemSolved:
      "People looking for a loan had to visit many bank sites to compare rates, check what they qualify for and gather the right documents. Sona Paisa brings all of that into one clear place.",
    keyFeatures: [
      "Loan and insurance categories on one page",
      "Side-by-side bank loan comparison",
      "Loan calculator with monthly repayment preview",
      "Step-by-step guide from eligibility to approval",
      "Eligibility check and document checklist",
      "Talk-to-an-expert contact and quick apply",
    ],
    businessValue:
      "A clearer path from browsing to applying, so more visitors turn into loan and insurance enquiries.",
    costRange: "On request",
    screenshots: [
      "/projects/sona-paisa/01-homepage-hero.png",
      "/projects/sona-paisa/02-loans-insurance.jpg",
      "/projects/sona-paisa/03-loan-comparison.png",
      "/projects/sona-paisa/04-how-it-works.png",
      "/projects/sona-paisa/05-loan-calculator.png",
    ],
  },
  {
    slug: "scanpubs",
    name: "Scanpubs",
    category: "Publishing / QR Platform",
    shortDescription:
      "QR-based publishing solution for digital content access and publication management.",
    techStack: ["Next.js", "API", "MongoDB", "Cloud Storage"],
    overview:
      "Scanpubs helps publishers bridge print and digital with scannable experiences and managed content.",
    problemSolved:
      "Publishers needed a simple way to attach rich digital experiences to physical materials.",
    keyFeatures: [
      "QR generation & tracking",
      "Content library",
      "Publisher admin",
      "Access analytics",
      "Multi-format support",
    ],
    businessValue:
      "Measurable engagement from print campaigns and reduced friction for readers.",
    costRange: "₹1,50,000 – ₹5,00,000",
    screenshots: [
      "/projects/scanpubs/01-homepage-hero.png",
      "/projects/scanpubs/02-blog-page.png",
      "/projects/scanpubs/03-testimonials-page.png",
    ],
  },
  {
    slug: "real-estate-portfolio",
    name: "Real Estate Portfolio",
    category: "Real Estate / Investment",
    shortDescription:
      "Distressed asset turnaround and redevelopment portfolio (in development).",
    techStack: ["Next.js", "Tailwind CSS", "CMS-ready"],
    overview:
      "A real estate investment portfolio site in development, built to present turnaround expertise, case studies, and property highlights for lenders, investors, and partners.",
    problemSolved:
      "The firm needed a credible web presence to communicate distressed-asset recovery, redevelopment track record, and partnership opportunities.",
    keyFeatures: [
      "Mission-led homepage",
      "Our story & leadership",
      "Performance metrics",
      "Redevelopment case studies",
      "Property portfolio grid",
      "Contact & inquiry forms",
    ],
    businessValue:
      "Clear positioning for distressed-asset partnerships and stronger trust during investor conversations.",
    costRange: "In development",
    screenshots: [
      "/projects/real-estate-portfolio/01-homepage-hero.png",
      "/projects/real-estate-portfolio/02-about-our-story.png",
      "/projects/real-estate-portfolio/03-reviving-potential.png",
      "/projects/real-estate-portfolio/04-performance-stats.png",
      "/projects/real-estate-portfolio/05-redevelopment-projects.png",
      "/projects/real-estate-portfolio/06-property-portfolio-grid.png",
      "/projects/real-estate-portfolio/07-capabilities-section.png",
      "/projects/real-estate-portfolio/08-contact.png",
    ],
  },
  {
    slug: "digiborr",
    name: "Digiborr",
    category: "Tech Support Agency",
    shortDescription:
      "Tech support and digital growth agency portfolio spanning PPC, SEO, web, and security services.",
    techStack: ["React", "Next.js", "WordPress", "GA4 + GTM"],
    overview:
      "Digiborr is a tech support and growth agency portfolio built to present remote support, paid acquisition, SEO, web development, and security services in one conversion-focused experience.",
    problemSolved:
      "The agency needed a unified web presence that builds trust for tech support while showcasing broader digital marketing and development capabilities.",
    keyFeatures: [
      "Tech support landing & Telegram CTA",
      "Services grid (PPC, SEO, SMO, video, web, security)",
      "Growth studio & strategy pages",
      "Industry-specific PPC funnels",
      "Web development showcase",
      "Performance metrics & trust signals",
    ],
    businessValue:
      "Clear service positioning and stronger lead capture across support and growth offerings.",
    costRange: "₹25,000 – ₹80,000",
    screenshots: [
      "/projects/digiborr/01-homepage-tech-support.png",
      "/projects/digiborr/02-services-grid.png",
      "/projects/digiborr/03-growth-pillars.png",
      "/projects/digiborr/04-strategies-metrics.png",
      "/projects/digiborr/05-tech-finance-ppc.png",
      "/projects/digiborr/06-web-development.png",
      "/projects/digiborr/07-services-bento.png",
      "/projects/digiborr/08-growth-studio.png",
    ],
  },
  {
    slug: "paisa-solutions",
    name: "Paisa Solutions",
    category: "Finance / Loans",
    shortDescription:
      "Digital loan marketplace portfolio for personal, business, and secured lending.",
    techStack: ["React", "Next.js", "Tailwind CSS", "Lead Forms"],
    overview:
      "Paisa Solutions is a finance agency portfolio built to help users compare loan options, apply digitally, and access transparent approval workflows across multiple loan types.",
    problemSolved:
      "Borrowers needed a single, trustworthy platform to explore loan products, check eligibility, and complete applications without opaque paperwork or slow turnaround.",
    keyFeatures: [
      "Personal loan hero & quick apply",
      "Multi-product loan catalog",
      "6-step application journey",
      "Bank comparison & eligibility",
      "Impact metrics & trust signals",
      "Credit score guidance",
    ],
    businessValue:
      "Faster lead capture and clearer conversion paths for loan products up to ₹50 lakhs.",
    costRange: "₹50,000 – ₹1,50,000",
    screenshots: [
      "/projects/paisa-solutions/09-new-homepage-hero.jpg",
      "/projects/paisa-solutions/10-new-loan-products.jpg",
    ],
  },
  {
    slug: "namokashirudraksh",
    name: "Namo Kashi Rudraksh",
    category: "Indian eCommerce",
    shortDescription:
      "Spiritual eCommerce store for Rudraksha, puja kits, murtis, and religious products.",
    techStack: ["WooCommerce", "WordPress", "Payment Gateway", "SEO"],
    overview:
      "Namo Kashi Rudraksh is an Indian eCommerce store for original Rudraksha beads, puja kits, murtis, malas, and spiritual accessories with category-led shopping and promotional offers.",
    problemSolved:
      "Customers needed a trusted online destination to browse authentic spiritual products by mukhi type, compare pricing, and order with clear stock and discount visibility.",
    keyFeatures: [
      "Multi-category catalog (Rudraksha, Puja Kit, Murtis)",
      "Product grids with discounts & ratings",
      "Promotional banners & combo offers",
      "Price filter & category listings",
      "Cart, wishlist & account flows",
      "App download & payment integrations",
    ],
    businessValue:
      "Broader reach for niche spiritual inventory and stronger conversion through structured merchandising.",
    costRange: "₹50,000 – ₹1,50,000",
    screenshots: [
      "/projects/namokashirudraksh/01-homepage-hero.png",
      "/projects/namokashirudraksh/02-popular-categories.png",
      "/projects/namokashirudraksh/03-puja-kit-offer.png",
      "/projects/namokashirudraksh/04-rudraksha-grid.png",
      "/projects/namokashirudraksh/05-spiritual-stones.png",
      "/projects/namokashirudraksh/06-hindu-murtis.png",
      "/projects/namokashirudraksh/07-category-listing.png",
      "/projects/namokashirudraksh/08-footer.png",
    ],
  },
  {
    slug: "sthulas-ecommerce",
    name: "Sthulas eCommerce",
    category: "eCommerce",
    shortDescription:
      "Online store for product catalog, cart, and streamlined checkout experience.",
    techStack: ["WooCommerce", "WordPress", "Payment Gateway"],
    overview:
      "Sthulas eCommerce enables product sales online with catalog management and order workflows.",
    problemSolved:
      "Retail needed to move beyond offline-only sales with a manageable online storefront.",
    keyFeatures: [
      "Product catalog",
      "Cart & checkout",
      "Order notifications",
      "Category management",
      "Mobile shopping UX",
    ],
    businessValue:
      "Expanded sales channels and easier inventory presentation for customers.",
    costRange: "₹50,000 – ₹1,50,000",
    screenshots: [
      "/projects/sthulas-ecommerce/01-homepage-hero.png",
      "/projects/sthulas-ecommerce/02-collections-grid.png",
      "/projects/sthulas-ecommerce/03-finest-handicrafts.png",
      "/projects/sthulas-ecommerce/04-trend-wear-hero.png",
      "/projects/sthulas-ecommerce/05-bamboo-craft.png",
      "/projects/sthulas-ecommerce/06-featured-products.png",
      "/projects/sthulas-ecommerce/07-sale-subscribe.png",
      "/projects/sthulas-ecommerce/08-new-arrivals.png",
    ],
  },
  {
    slug: "leatherkart-ecommerce",
    name: "LeatherKart eCommerce",
    category: "eCommerce / Fashion",
    shortDescription:
      "Leather goods store with rich product presentation and conversion-focused UX.",
    techStack: ["Shopify / WooCommerce", "Custom UI", "SEO"],
    overview:
      "LeatherKart showcases premium leather products with imagery-led pages and smooth purchase flows.",
    problemSolved:
      "Generic templates failed to reflect product quality and brand positioning.",
    keyFeatures: [
      "Product galleries",
      "Variant selection",
      "Promotions support",
      "Trust elements (reviews, policies)",
      "SEO product pages",
    ],
    businessValue:
      "Higher perceived brand value and improved conversion on high-ticket items.",
    costRange: "₹80,000 – ₹2,00,000",
    screenshots: [
      "/projects/leatherkart-ecommerce/01-homepage-hero.png",
      "/projects/leatherkart-ecommerce/02-home-decor-categories.png",
      "/projects/leatherkart-ecommerce/03-promotional-banners.png",
      "/projects/leatherkart-ecommerce/04-australian-owned-banner.png",
      "/projects/leatherkart-ecommerce/05-kids-footwear-hero.png",
      "/projects/leatherkart-ecommerce/06-product-categories-grid.png",
      "/projects/leatherkart-ecommerce/07-womens-tote-new-arrivals.png",
      "/projects/leatherkart-ecommerce/08-our-products-carousel.png",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
