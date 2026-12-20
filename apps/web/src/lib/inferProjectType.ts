/**
 * Guesses the closest project type from a visitor's own words, so the brief
 * can skip a question for them. Returns undefined when nothing matches.
 * Values must match the `projectType` options in ProjectBriefModal.
 */
const RULES: Array<[string, RegExp]> = [
  ["eCommerce", /\b(store|shop|sell|selling|ecommerce|e-commerce|cart|products?|catalog(ue)?|order online|boutique)\b/i],
  ["Booking Platform", /\b(book|booking|appointment|reservation|salon|clinic|slots?|schedule|ticket)\b/i],
  ["Mobile App", /\b(mobile app|android|ios|iphone|play store|app store|\bapp\b)\b/i],
  ["CRM/Admin Dashboard", /\b(crm|dashboard|admin|inventory|billing|erp|track(ing)? (leads|customers|staff))\b/i],
  ["Marketplace", /\b(marketplace|buyers? and sellers?|multi[- ]vendor|vendors?)\b/i],
  ["SaaS MVP", /\b(saas|subscription|startup|platform where)\b/i],
  ["Automation Workflow", /\b(automat\w*|chatbot|whatsapp bot|workflow)\b/i],
  ["Landing Page", /\b(landing page|one[- ]page)\b/i],
  ["Portfolio / Blog", /\b(portfolio|blog|personal site)\b/i],
  ["Business Website", /\b(website|web site|site|company page|online presence)\b/i],
];

export function inferProjectType(text: string): string | undefined {
  const t = text.trim();
  if (t.length < 4) return undefined;
  for (const [type, re] of RULES) {
    if (re.test(t)) return type;
  }
  return undefined;
}
