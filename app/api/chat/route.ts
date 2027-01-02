import { NextRequest, NextResponse } from "next/server";

// ── Rule-based chatbot — no API key needed ─────────────────────────────────
// Fast, free, and covers every common visitor question about NDD Studio.

interface Rule {
  keywords: string[];
  response: string;
}

const RULES: Rule[] = [
  {
    keywords: ["smbbmt", "smb building", "woocommerce", "woo commerce", "b2b catalogue", "b2b catalog"],
    response: "Our latest WooCommerce catalogue for SMB Building Materials Trading in Dubai lets buyers check specifications and enquire by WhatsApp or email. See /work/smbbmt or plan your catalogue at /services/woocommerce-catalogue.",
  },
  {
    keywords: ["shopify", "ecommerce", "e-commerce", "online store", "shopify store"],
    response: "We build and redesign Shopify stores for online sales and quote enquiries. Explore our services at /services/shopify-development or tell us about your products at /contact.",
  },
  {
    keywords: ["reels", "product reel", "instagram reels", "al aiman"],
    response: "We create product reels and brand content. Explore the Al Aiman Sanitary project at /work/al-aiman-sanitary or plan your shoot at /services/product-reels.",
  },
  {
    keywords: ["hostinger", "hosting", "coupon", "referral", "mustafa0203", "domain"],
    response: "NDD.Studio is a Hostinger Partner. Explore hosting here:\nhttps://www.hostinger.com/in?REFERRALCODE=Mustafa0203\n\nCoupon code: MUSTAFA0203\nEligibility and any discount are confirmed by Hostinger at checkout. We may earn a commission through this referral link.\n\nNeed help planning your website? Tell us what you want to build, or visit /contact.",
  },
  {
    keywords: ["github", "git hub", "source code", "repositories"],
    response: "You can explore Mustafa's GitHub here:\nhttps://github.com/B-Mustafa\n\nFor client projects, see /work. Want to discuss something similar? Visit /contact.",
  },
  {
    keywords: ["whatsapp", "email", "phone", "human", "person", "speak to someone"],
    response: "Talk directly with NDD.Studio:\n\nWhatsApp: https://wa.me/919106579181\nEmail: hello@nddstudio.in\nProject enquiry: /contact\n\nShare what you want to build, your budget range, and your ideal launch date so we can discuss the next step.",
  },
  {
    keywords: ["hello", "hi", "hey", "good morning", "good evening", "namaste", "hii", "helo"],
    response: "Hey! 👋 Great to have you here. I can help with questions about our services, pricing, timelines, or how to get started. What would you like to know?",
  },
  {
    keywords: ["service", "offer", "what do you do", "what can you do", "help with"],
    response: "We offer 6 core services:\n\n• SEO & Search\n• Website Design & Dev\n• App Development\n• UI / UX Design\n• Brand & Graphic Design\n• Digital Marketing\n\nNeed details on any specific one? Just ask!",
  },
  {
    keywords: ["seo", "search engine", "rank", "google", "ranking", "organic", "keyword"],
    response: "Our SEO service starts at ₹15,000/mo. We cover on-page, technical, and local SEO. See our approach at /services/seo or send your website and the areas you serve at /contact.",
  },
  {
    keywords: ["website", "website cost", "website pricing", "website price", "web design", "web development", "next.js", "webflow", "landing page", "redesign"],
    response: "Business websites start at ₹30,000 and typically take 2–5 weeks. Compare the scope for a business website, WooCommerce catalogue or Shopify store in our pricing guide at /guides/website-cost.\n\nRequest an estimate at /contact.",
  },
  {
    keywords: ["app", "mobile", "ios", "android", "flutter", "react native", "application"],
    response: "App development starts at ₹80,000. We build iOS, Android, and cross-platform apps — from idea to App Store. Typical timeline is 4–10 weeks.\n\nLet's discuss your app → /contact",
  },
  {
    keywords: ["design", "ui", "ux", "figma", "prototype", "wireframe", "interface"],
    response: "UI/UX design starts at ₹20,000. We do user research, wireframes, Figma prototypes, and full design systems — developer-ready handoff included.",
  },
  {
    keywords: ["brand", "logo", "identity", "branding", "graphic", "visual"],
    response: "Brand & graphic design starts at ₹12,000. You get 3 logo concepts, a full brand kit, color system, typography, social templates, and every file format you'll ever need.",
  },
  {
    keywords: ["marketing", "ads", "google ads", "meta", "facebook", "instagram ads", "campaign", "paid"],
    response: "Digital marketing starts at ₹20,000/mo. We run Google Ads and Meta campaigns — every rupee tracked, optimised for cost per lead, not just clicks.",
  },
  {
    keywords: ["price", "cost", "pricing", "how much", "rate", "charge", "fee", "budget", "₹", "rupee"],
    response: "Starting prices:\n\n• SEO — ₹15,000/mo\n• Website — ₹30,000\n• App — ₹80,000\n• UI/UX — ₹20,000\n• Brand — ₹12,000\n• Marketing — ₹20,000/mo\n\nBundle 2+ services and save 10–15%. Get an exact quote → /contact",
  },
  {
    keywords: ["timeline", "how long", "time", "duration", "deadline", "fast", "quick", "week", "days"],
    response: "Typical timelines:\n\n• Brand identity — 5–10 days\n• Website — 2–5 weeks\n• App — 4–10 weeks\n• SEO results — 30–90 days\n\nWe always give you a fixed deadline before starting — and we hit it.",
  },
  {
    keywords: ["contact", "reach", "talk", "call", "meeting", "consult", "consultation", "enquire", "enquiry"],
    response: "Best ways to reach us:\n\n📧 hello@nddstudio.in\n💬 WhatsApp via the contact page\n📋 Fill the project brief → /contact\n\nWe reply within 24 hours. Free 30-min call, no commitment.",
  },
  {
    keywords: ["free", "no cost", "free consultation", "trial"],
    response: "Yes — our discovery consultation is completely free. 30 minutes, no commitment. We'll tell you exactly what to focus on even if you don't hire us. Book it → /contact",
  },
  {
    keywords: ["where", "location", "based", "godhra", "gujarat", "india", "remote"],
    response: "We're based in Godhra, Gujarat, India — but work 100% remotely with clients across India, UAE, Kuwait, and beyond. Time zones haven't been a problem.",
  },
  {
    keywords: ["who", "founder", "mustafa", "about", "team", "people", "studio"],
    response: "NDD.Studio was founded by Mustafa Bhikhapur in Godhra, Gujarat. We're a lean studio — you work directly with the person doing the work, no account managers, no layers. Learn more → /about",
  },
  {
    keywords: ["work", "portfolio", "project", "case study", "example", "past work", "client"],
    response: "Our work includes a community portal for Godhra Jamaat and a WooCommerce catalogue for SMB Building Materials Trading in Dubai. Explore our projects → /work",
  },
  {
    keywords: ["package", "bundle", "combo", "together", "multiple"],
    response: "Bundling services saves you 10–15%! Popular combos:\n\n• Launch Kit — Brand + Website\n• Growth Bundle — Website + SEO\n• Full Digital — Website + SEO + Marketing\n\nMention it when you enquire → /contact",
  },
  {
    keywords: ["guarantee", "refund", "satisfaction", "promise", "quality"],
    response: "Scope, revisions, payment terms, and any cancellation or refund terms should be confirmed in your project proposal. Please contact us at /contact to discuss your requirements before booking.",
  },
  {
    keywords: ["start", "begin", "get started", "next step", "how to", "process"],
    response: "Getting started is easy:\n\n1️⃣ Fill the brief → /contact (3 mins)\n2️⃣ We review and reach out same day\n3️⃣ Free 30-min discovery call\n4️⃣ Fixed proposal with price + timeline\n\nThat's it — no lengthy onboarding.",
  },
  {
    keywords: ["thanks", "thank you", "perfect", "great", "awesome", "helpful"],
    response: "Happy to help! If you're ready to talk about a project, head to /contact — we'd love to hear what you're building. 🚀",
  },
];

const FALLBACK =
  "Sorry, I can't answer that right now. Please contact us at hello@nddstudio.in or fill out the form at /contact, and our team will reply back soon.";

function findResponse(message: string): string {
  const lower = message.toLowerCase().replace(/[^\p{L}\p{N}₹]+/gu, " ").trim();
  const padded = ` ${lower} `;
  let best: Rule | undefined;
  let bestScore = 0;
  for (const rule of RULES) {
    const score = rule.keywords.reduce((total, keyword) => {
      const normalized = keyword.toLowerCase().replace(/[^\p{L}\p{N}₹]+/gu, " ").trim();
      return padded.includes(` ${normalized} `)
        ? total + normalized.split(" ").length * 10 + Math.min(normalized.length, 9)
        : total;
    }, 0);
    if (score > bestScore) {
      best = rule;
      bestScore = score;
    }
  }
  return best?.response ?? FALLBACK;
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    const lastMessage = messages?.[messages.length - 1];
    if (!Array.isArray(messages) || lastMessage?.role !== "user" || typeof lastMessage.content !== "string" || !lastMessage.content.trim() || lastMessage.content.length > 2000) {
      return NextResponse.json({ message: "Please send a question of up to 2,000 characters." }, { status: 400 });
    }
    const response = findResponse(lastMessage.content);
    return NextResponse.json({ message: response });
  } catch {
    return NextResponse.json({ message: FALLBACK });
  }
}
