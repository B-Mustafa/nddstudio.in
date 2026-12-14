import type { ServiceId } from "./service-links";

type Guide = {
  title: string;
  description: string;
  intro: string;
  question: string;
  answer: string;
  brief: string;
  related: ServiceId;
};

export const guides: Record<ServiceId, Guide> = {
  seo: {
    title: "Local & Technical SEO Services in Godhra | NDD Studio",
    description: "Get a technical SEO audit, keyword research, local search improvements and monthly reporting from NDD Studio in Godhra, Gujarat.",
    intro: "We check which pages Google can reach, what people search for and where a visit should lead. For a local business that might be a phone call. For a Shopify store it might be a collection page and a purchase.",
    question: "My website is live. Why can’t I find it on Google?",
    answer: "Start with one important URL in Google Search Console. If Google hasn’t found it, check your internal links and sitemap. If it has crawled the page, check the selected canonical and whether the page answers a distinct customer question. For a store like Bintelsoor, that means reviewing individual product collections alongside the homepage.",
    brief: "Share your website, the locations you serve and the three products or services you most want customers to find. A sample of the questions you hear on sales calls helps us choose search terms.",
    related: "web",
  },
  web: {
    title: "Website Design & Development in Godhra | NDD Studio",
    description: "Plan a business website, Shopify store or product catalogue with NDD Studio in Godhra. See our design process, starting price, timeline and portfolio.",
    intro: "We design and develop websites around what your visitors need to do. Our work ranges from a mobile-friendly community site for Godhra Jamaat to a Shopify catalogue for warehouse equipment supplier I Best FZE.",
    question: "Do I need a product catalogue or an online store?",
    answer: "If buyers need a custom price, let them select a product and request a quote with the item details attached. That fits industrial suppliers like I Best FZE. If buyers can choose a size, see a fixed price and pay immediately, a store with checkout makes more sense. Bintelsoor’s children’s clothing store is an example.",
    brief: "Tell us who buys from you and what counts as an enquiry or sale. Include a sample product, the pages you need and who will update the site after launch. For a redesign, send the current URL too.",
    related: "seo",
  },
  apps: {
    title: "Mobile App Design & Development | NDD Studio, Godhra",
    description: "Explore iOS and Android app development from NDD Studio. See how we scope a first release, design screens, connect APIs and prepare for store submission.",
    intro: "We plan and build mobile apps for iOS and Android. Starting with one task, such as booking an appointment, helps us identify the screens, user roles, backend and notifications needed for the first release.",
    question: "Should my first version be a web app or a mobile app?",
    answer: "A dashboard that staff use mostly at a desk can work well in a browser. The Saifee Homeopathy tracker in our portfolio is a web app for recording consultations and reviewing progress. A mobile app is worth considering when people need push reminders, offline access or frequent use of the device camera.",
    brief: "Describe one complete task from sign-in to completion. List the people involved, which devices they use, and any existing software or APIs the app needs to connect to.",
    related: "design",
  },
  design: {
    title: "UI/UX Design & Figma Prototypes | NDD Studio, Godhra",
    description: "Turn a website, store or app idea into user flows, wireframes, an interactive Figma prototype and a design system your developers can use.",
    intro: "We map how people move through a website or app, then build a Figma prototype you can try before development. Our design work covers mobile shopping, product enquiries and dashboards.",
    question: "What can we test before writing code?",
    answer: "For a clothing store, ask someone to find a size, change a selection and reach checkout on a phone. For a B2B catalogue, ask them to compare two models and request a quote. Watching where they hesitate tells us which labels, filters and steps need another pass.",
    brief: "Send a link or screenshots of the current experience, the task people struggle with and any brand guidelines. If development is already underway, tell us which components the team can reuse.",
    related: "apps",
  },
  brand: {
    title: "Logo, Branding & Graphic Design | NDD Studio, Godhra",
    description: "Explore logo design, typography, brand guidelines, business cards and social templates for your business from NDD Studio in Godhra, Gujarat.",
    intro: "We develop visual identities for businesses that need to look consistent across a storefront, website, packaging and social profiles. We start with logo concepts and test them on the formats you actually use.",
    question: "What files do I need for print and digital use?",
    answer: "A sign maker needs artwork that scales cleanly, while a website needs lightweight files and a small, legible icon. We plan vector artwork for scaling, transparent exports for digital layouts and colour references for both print and screens. The guidelines show how much space to leave around each version.",
    brief: "Send the exact business name, any existing artwork and two or three places the identity will appear first. Include the dimensions or printer specifications for physical materials when available.",
    related: "web",
  },
  marketing: {
    title: "Google Ads & Social Media Marketing | NDD Studio",
    description: "Plan Google Ads and Meta campaigns with NDD Studio in Godhra, Gujarat. Explore campaign setup, creative testing, conversion tracking and reporting.",
    intro: "We plan Google Ads and Meta campaigns around a business outcome, such as a qualified enquiry, a booking or an online sale. We connect the campaign to the landing page and check how conversions are recorded.",
    question: "Should I start with Google Ads or Meta ads?",
    answer: "If customers already search for a specific service in your area, search ads can take them directly to a relevant quote page. If a new collection is easier to explain visually, test two creatives on Instagram or Facebook. Compare the cost of a qualified enquiry or completed sale across campaigns.",
    brief: "Share your target area, offer, monthly advertising budget and how you decide whether a lead is useful. If you already run ads, bring a recent report and the landing page URL.",
    related: "seo",
  },
};
