import type { Specialty } from "./specialties";
import type { stories } from "./case-studies";
import type { ServiceId } from "./service-links";

export const filters = ["All", "Web", "Brand", "App"] as const;
export type Filter = (typeof filters)[number];
export type Project = {
  slug: keyof typeof stories;
  name: string;
  location: string;
  year: string;
  categories: Exclude<Filter, "All">[];
  services: ServiceId[];
  scope: string[];
  title: string;
  summary: string;
  url?: string;
  status?: string;
  latest?: boolean;
  specialty?: Specialty;
  alt: string;
  width: number;
  height: number;
  tint: string;
};

// Keep the current projects together at the top of the gallery.
export const projects: Project[] = [
  {
    slug: "smbbmt", specialty: "catalogue", name: "SMB Building Materials Trading", location: "Dubai, UAE", year: "2026", latest: true,
    categories: ["Web"], services: ["web", "design"],
    scope: ["WooCommerce", "WordPress", "B2B catalogue"],
    title: "A product catalogue for trade buyers in Dubai",
    summary: "We built a WooCommerce catalogue for SMB in Dubai. Buyers can compare fittings and fasteners, check specifications and request a quote by WhatsApp or email.",
    url: "https://smbbmt.ae/",
    alt: "SMB Building Materials Trading homepage showing corner brackets and steel plates, with a link to the product catalogue",
    width: 1864, height: 893, tint: "#9eafb5",
  },
  {
    slug: "al-aiman-sanitary", specialty: "reels", name: "Al Aiman Sanitary", location: "Godhra, Gujarat", year: "2026", latest: true,
    categories: ["Brand", "Web"], services: ["marketing", "brand", "web"],
    scope: ["Product reels", "Brand content", "Website design"],
    title: "Product reels and a sanitaryware catalogue for Al Aiman",
    summary: "We’re creating product reels for Al Aiman Sanitary in Godhra and building a website where customers can browse sanitaryware, taps and pipe fittings.",
    status: "Website in progress",
    alt: "Al Aiman Sanitary website design in progress with a basin, tap and product browsing options",
    width: 1849, height: 886, tint: "#cab995",
  },
  {
    slug: "godhra-jamaat", name: "Godhra Jamaat", location: "Godhra, Gujarat", year: "2024",
    categories: ["Web", "App"], services: ["web", "design"],
    scope: ["Community portal", "Event access", "Mobile UX"],
    title: "A mobile community portal for Godhra Jamaat",
    summary: "A simple member sign-in brings the community to current event information, with a separate entry point for administrators.",
    url: "https://godhrajamaat.org/login",
    alt: "Public Godhra Jamaat sign-in screen with a single member ID field and a separate administrator login",
    width: 1849, height: 886, tint: "#c1a782",
  },
  {
    slug: "saifee-homeopathy", name: "Saifee Homeopathy", location: "India", year: "2024",
    categories: ["App"], services: ["design", "apps"],
    scope: ["Web app", "React", "Dashboard design"],
    title: "A consultation tracker for Saifee Homeopathy",
    summary: "A clinic web app brings consultation notes, symptoms and prescription history together for follow-up visits.",
    url: "https://saifeehomeopathy-tracker.vercel.app/",
    alt: "Public sign-in screen for Health Tracker Pro, the Saifee Homeopathy web application",
    width: 1864, height: 893, tint: "#afb1da",
  },
  {
    slug: "digital-bareeq", name: "Digital Bareeq", location: "Remote", year: "2024",
    categories: ["Web"], services: ["web", "design"],
    scope: ["Next.js", "Web design", "Copywriting"],
    title: "A marketing agency website for Digital Bareeq",
    summary: "We designed a Next.js site that introduces the agency’s marketing services and connects prospective clients with its team.",
    url: "https://bareeq.vercel.app/",
    alt: "Digital Bareeq’s dark agency homepage with orange links to services and portfolio projects",
    width: 1854, height: 888, tint: "#bba79c",
  },
];

export const projectPath = (project: Project) => `/work/${project.slug}`;
export const projectImage = (project: Project) => `/work/${project.slug}.webp`;
