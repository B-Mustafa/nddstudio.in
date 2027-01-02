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
  "/guides/website-cost": {
    title: "Website Design Cost in Godhra, Gujarat | NDD Studio",
    description: "Compare the cost of a business website, WooCommerce catalogue and Shopify store. See NDD Studio’s starting price, ongoing costs and a sample quote brief.",
  },
  "/services": {
    title: "Web Design, App Development & SEO Services | NDD Studio",
    description: "Compare NDD Studio’s website, app, SEO, UI/UX, branding and digital marketing services. See starting prices in rupees, project timelines and what’s included.",
  },
  "/services/shopify-development": {
    title: "Shopify Store Development in Godhra, Gujarat | NDD Studio",
    description: "Plan a Shopify store or redesign with NDD Studio in Godhra. Get help with collections, mobile layouts, product variants, checkout and quote requests.",
  },
  "/services/woocommerce-catalogue": {
    title: "B2B WooCommerce Catalogue Design & Quote Requests | NDD Studio",
    description: "Build a WordPress product catalogue with filters, specifications and WhatsApp or email quote requests. See our WooCommerce work for a Dubai supplier.",
  },
  "/services/product-reels": {
    title: "Product Reels for Showrooms in Godhra, Gujarat | NDD Studio",
    description: "Plan Instagram Reels for a showroom or retail brand in Godhra. See how NDD Studio connects product demos and close-ups to catalogue visits and enquiries.",
  },
  "/work": {
    title: "Website, App & Brand Case Studies | NDD Studio",
    description: "Explore NDD Studio’s work, from SMB’s WooCommerce catalogue in Dubai to Al Aiman Sanitary’s product reels and the Godhra Jamaat community portal.",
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
