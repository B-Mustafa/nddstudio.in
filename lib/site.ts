import { projectImage, type Project } from "@/data/projects";
import type { Metadata } from "next";

export const origin = "https://www.nddstudio.in";
export const siteName = "NDD Studio";
export const organizationId = `${origin}/#organization`;

export const pages = {
  "/": {
    title: "Web Design & SEO Agency in Godhra, Gujarat | NDD Studio",
    description: "NDD Studio in Godhra, Gujarat builds business websites, Shopify stores and WooCommerce catalogues. Explore our work, local SEO services and project pricing.",
  },
  "/services": {
    title: "Web Design, App Development & SEO Services | NDD Studio",
    description: "Compare NDD Studio’s website, app, SEO, UI/UX, branding and digital marketing services. See starting prices in rupees, project timelines and what’s included.",
  },
  "/services/shopify-development": {
    title: "Shopify Store Development in Godhra, Gujarat | NDD Studio",
    description: "Plan a Shopify store or redesign with NDD Studio in Godhra. Compare two real projects, from a Kuwait clothing store to a UAE supplier’s product catalogue.",
  },
  "/services/woocommerce-catalogue": {
    title: "WooCommerce Catalogue Websites for Suppliers | NDD Studio",
    description: "Build a WordPress product catalogue with filters, specifications and WhatsApp or email quote requests. See our WooCommerce work for a Dubai supplier.",
  },
  "/services/product-reels": {
    title: "Product Reels for Showrooms in Godhra, Gujarat | NDD Studio",
    description: "Plan Instagram Reels for a showroom or retail brand in Godhra. See how NDD Studio connects product demos and close-ups to catalogue visits and enquiries.",
  },
  "/work": {
    title: "Shopify, Website, App & Brand Case Studies | NDD Studio",
    description: "Explore SMB’s WooCommerce catalogue in Dubai, Shopify stores for Bintelsoor and I Best FZE, and Al Aiman Sanitary’s product reels by NDD Studio.",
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

export function pageMetadata(path: string, { title, description }: { title: string; description: string }, project?: Project): Metadata {
  const url = new URL(path, origin).href;
  const image = project
    ? { url: origin + projectImage(project), width: project.width, height: project.height, alt: project.alt }
    : { url: `${origin}/logo.png`, width: 512, height: 512, alt: siteName };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName, locale: "en_IN", url, title, description, images: [image] },
    twitter: { card: project ? "summary_large_image" : "summary", title, description, images: [image] },
  };
}
