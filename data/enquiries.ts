import { specialties, type Specialty } from "./specialties";
import type { ServiceId } from "./service-links";

export type Enquiry = ServiceId | Specialty;
export const briefs = {
  web: { label: "Website design and development", prompt: "What do you sell, where do you work and what should a visitor do? Include your current URL if you have one." },
  seo: { label: "SEO", prompt: "Share your website, the locations you serve and the products or services you want customers to find." },
  catalogue: { label: specialties.catalogue.option, prompt: "What do you supply? Include an approximate product count, a sample product and how you’d like buyers to request a quote." },
  shopify: { label: specialties.shopify.option, prompt: "Share a store link or example product, the number of collections and what you’d like to change." },
  reels: { label: specialties.reels.option, prompt: "Which products would you like to film? Share your location, Instagram handle and preferred shoot date." },
  apps: { label: "App development", prompt: "Who will use the app? Describe one task they should be able to complete." },
  design: { label: "UI / UX design", prompt: "Which screens need work? Tell us where people get stuck in your website or app." },
  brand: { label: "Brand and graphic design", prompt: "Tell us your brand name and where you plan to use the designs." },
  marketing: { label: "Digital marketing", prompt: "Which audience are you trying to reach, and what would you like them to do?" },
} satisfies Record<Enquiry, { label: string; prompt: string }>;

export function enquiryFor(value: string | null): Enquiry | undefined {
  if (value && Object.hasOwn(briefs, value)) return value as Enquiry;
}
export function enquiryPath(key: Enquiry, source?: string) {
  const params = new URLSearchParams({ service: key });
  if (source) params.set("from", source);
  return "/contact?" + params.toString() + "#contact-form";
}
export function whatsappLink(key?: Enquiry) {
  const subject = key ? briefs[key].label : "a project";
  return "https://wa.me/919106579181?text=" + encodeURIComponent(
    "Hi NDD Studio, I’d like to discuss " + subject + ". Could you help me with the scope, cost and timeline?"
  );
}
