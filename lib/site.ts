import type { Metadata } from "next";

export const origin = "https://www.nddstudio.in";
export const siteName = "NDD Studio";
export const organizationId = `${origin}/#organization`;

export const pages = {
  "/": {
    title: "Web Design & SEO Agency in Godhra, Gujarat | NDD Studio",
    description: "NDD Studio designs websites, Shopify stores and mobile apps in Godhra, Gujarat. Explore our projects, SEO services and pricing, or book a free consultation.",
  },
  "/services": {
    title: "Web Design, App Development & SEO Services | NDD Studio",
    description: "Compare NDD Studio’s website, app, SEO, UI/UX, branding and digital marketing services. See starting prices in rupees, project timelines and what’s included.",
  },
  "/work": {
    title: "Website, Shopify & App Portfolio | NDD Studio",
    description: "Explore our work for Godhra Jamaat, Bintelsoor and I Best FZE, from a community website in Gujarat to Shopify stores in Kuwait and the UAE.",
  },
  "/about": {
    title: "About NDD Studio | Digital Studio in Godhra, Gujarat",
    description: "Meet Mustafa Bhikhapur, founder of NDD Studio. Learn how our Godhra studio works with businesses in India and abroad on design, development and SEO.",
  },
  "/contact": {
    title: "Contact NDD Studio in Godhra | Request a Project Quote",
    description: "Contact NDD Studio by phone, WhatsApp, email or project brief. Discuss your website, app or marketing project in a free consultation and get a reply within 24 hours.",
  },
};

export function pageMetadata(path: string, { title, description }: { title: string; description: string }): Metadata {
  const url = new URL(path, origin).href;
  const image = { url: `${origin}/logo.png`, width: 512, height: 512, alt: siteName };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName, locale: "en_IN", url, title, description, images: [image] },
    twitter: { card: "summary", title, description, images: [image] },
  };
}
