// These are specific briefs within the main services, not additional pricing tiers.
export const specialties = {
  shopify: { path: "/services/shopify-development", label: "Shopify development", option: "Shopify store or redesign" },
  catalogue: { path: "/services/woocommerce-catalogue", label: "WooCommerce catalogues", option: "WooCommerce product catalogue" },
  reels: { path: "/services/product-reels", label: "Product reels", option: "Product reels" },
} as const;

export type Specialty = keyof typeof specialties;
export const specialtyList = Object.values(specialties);
export const enquiryPath = (key: Specialty) => `/contact?service=${key}`;
