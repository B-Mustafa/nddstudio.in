export const serviceLinks = {
  seo: { slug: "seo", name: "Local & Technical SEO" },
  web: { slug: "web-design-development", name: "Website Design & Development" },
  apps: { slug: "app-development", name: "Mobile App Development" },
  design: { slug: "ui-ux-design", name: "UI/UX Design" },
  brand: { slug: "branding-graphic-design", name: "Branding & Graphic Design" },
  marketing: { slug: "digital-marketing", name: "Digital Marketing" },
} as const;

export type ServiceId = keyof typeof serviceLinks;
export const servicePath = (id: ServiceId) => `/services/${serviceLinks[id].slug}`;
