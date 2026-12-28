// Site-wide lists used by build.mjs
export const GROUPS = { market: 'Marketplace profit', price: 'Pricing and margins', law: 'Labels and rules', pack: 'Pack sizes and print', ship: 'Shipping and stock', brand: 'Brand and launch', play: 'Games and quizzes', kit: 'Templates and lists' };
export const REGIONS = { any: 'Any country', in: 'India', us: 'United States', uk: 'United Kingdom', eu: 'Europe', gulf: 'UAE and Saudi' };
// the four original tools, written by hand in /tools
export const LEGACY = [
  { slug: 'blinkit-profit-calculator', short: 'Blinkit profit calculator', group: 'market', region: ['in'], card: 'Blinkit’s fees, your bank payout and your real profit per unit.' },
  { slug: 'quick-commerce-fee-comparison', short: 'Quick commerce fee comparison', group: 'market', region: ['in'], card: 'Blinkit, Zepto, Instamart and BigBasket side by side for the same product.' },
  { slug: 'amazon-flipkart-profit-calculator', short: 'Amazon vs Flipkart calculator', group: 'market', region: ['in'], card: 'See which site leaves you more on each order.' },
  { slug: 'label-requirement-checker', short: 'FSSAI label checker', group: 'law', region: ['in'], card: 'Everything an Indian pack must say, as a checklist.' },
];
export const FOOT = {
  tools: ['blinkit-profit-calculator', 'amazon-fba-calculator-us', 'dieline-generator', 'barcode-generator', 'label-requirement-checker'],
  places: ['dubai', 'new-york', 'london', 'toronto', 'chandigarh', 'mumbai', 'indore'],
};
// hand-written pages: [path, last changed]
export const SITEMAP = [
  ["", "2026-12-23"],
  ["portfolio", "2026-12-23"],
  ["services", "2026-12-23"],
  ["process", "2026-12-23"],
  ["contact", "2026-12-23"],
  ["booking", "2026-12-23"],
  ["tools/amazon-flipkart-profit-calculator", "2026-12-23"],
  ["tools/blinkit-profit-calculator", "2026-12-23"],
  ["tools/label-requirement-checker", "2026-12-23"],
  ["tools/quick-commerce-fee-comparison", "2026-12-23"],
  ["Feronia%20Catalogue/", "2026-12-23"],
  ["Funtrip%20Mayo%20Range/", "2026-12-23"],
  ["Funtrip%20Mayonnaise/", "2026-12-23"],
  ["Mister%20Truk%20Sauce%20Range/", "2026-12-23"],
  ["The%20Oat%20Project/", "2026-12-23"],
  ["the-body-shop-campaign", "2026-12-23"],
  ["luxury-cosmetics-logo-design-and-branding", "2026-12-23"],
  ["the-bodyshop-india-the-india-edit", "2026-12-23"],
  ["image-retouching-manipulation-for-shaze", "2026-12-23"],
  ["cloudpop-packaging-design-for-womens-wellness-gummies", "2026-12-23"],
  ["sushi-zen-minimalist-japanese-sushi-brand-nyc", "2026-12-23"],
  ["allagitek-minimalist-high-end-ai-branding", "2026-12-23"],
  ["potapop-chips-canister-packaging-design", "2026-12-23"],
  ["logofolio", "2026-12-23"],
  ["upside-logo-evolution", "2026-12-23"],
  ["animated-icons-for-tromdel", "2026-12-23"],
  ["social-media-posts-for-pulsehound", "2026-12-23"],
  ["vibrant-tangyo-cereal-packaging-design", "2026-12-23"],
  ["funtrip-msg-monosodium-glutamate-packaging-design", "2026-12-23"],
];
