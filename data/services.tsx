export const services = [
  {
    id: "seo" as const,
    number: "01",
    title: "SEO",
    tagline: "Be found. Stay found.",
    color: "#E8630A",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
    ),
    summary: "Rank higher, get found faster. We handle everything from on-page optimisation to technical audits and local SEO — so your ideal customers find you, not your competitors.",
    deliverables: [
      "Full technical SEO audit",
      "On-page optimisation",
      "Keyword research & strategy",
      "Local SEO & Google Business",
      "Backlink building",
      "Core Web Vitals fixes",
      "Monthly ranking reports",
    ],
    process: [
      { step: "Audit", desc: "We analyse your current rankings, site structure, and competitors." },
      { step: "Strategy", desc: "Build a keyword map and content plan targeted at your actual customers." },
      { step: "Optimise", desc: "Fix technical issues, rewrite meta, restructure pages for search intent." },
      { step: "Build", desc: "Create content and earn backlinks that grow domain authority." },
      { step: "Report", desc: "Monthly reports showing ranking movement, traffic, and conversions." },
    ],
    results: ["Page 4 → #2 in 60 days", "3× organic traffic", "40% more leads from search"],
    timeline: "Allow 30–90 days to assess early progress",
    startingAt: "₹15,000/mo",
  },
  {
    id: "web" as const,
    number: "02",
    title: "Website Design & Dev",
    tagline: "Fast, beautiful, built to convert.",
    color: "#5E6AD2",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
      </svg>
    ),
    summary: "Business websites, product catalogues and Shopify stores built around the next step a customer needs to take, from choosing a product to asking for a price.",
    deliverables: [
      "UI/UX design in Figma",
      "Next.js, WordPress, Webflow or Shopify development",
      "Mobile-first, responsive layout",
      "CMS integration",
      "SEO-ready structure",
      "Performance optimisation and Lighthouse testing",
      "3 months post-launch support",
    ],
    process: [
      { step: "Discovery", desc: "Understand your goals, audience, and what success looks like." },
      { step: "Design", desc: "Wireframes → high-fidelity Figma mockups. You approve before we build." },
      { step: "Build", desc: "Clean, scalable code. Daily updates so you always know where we're at." },
      { step: "Test", desc: "Cross-device testing, performance audits, accessibility checks." },
      { step: "Launch", desc: "Go live + handover walkthrough so you can manage your own site." },
    ],
    results: ["40% more conversions post-redesign", "98 Lighthouse score", "Launched in 3 weeks"],
    timeline: "2–5 weeks from kickoff",
    startingAt: "₹30,000",
  },
  {
    id: "apps" as const,
    number: "03",
    title: "App Development",
    tagline: "From idea to App Store, fast.",
    color: "#1DA8A0",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" />
      </svg>
    ),
    summary: "iOS, Android, and cross-platform apps that users actually want to keep. We handle product thinking, design, development, and App Store submission — end to end.",
    deliverables: [
      "Product scoping & wireframes",
      "React Native or Flutter development",
      "iOS & Android builds",
      "Backend API development",
      "App Store & Play Store submission",
      "Push notifications & analytics",
      "Post-launch maintenance",
    ],
    process: [
      { step: "Scope", desc: "Define the MVP — what's essential for launch vs. what can wait." },
      { step: "Design", desc: "Full UI/UX in Figma. Native patterns for iOS and Android." },
      { step: "Build", desc: "Sprint-based development with weekly demos you can actually interact with." },
      { step: "Test", desc: "Beta testing, crash reporting, performance profiling on real devices." },
      { step: "Ship", desc: "App Store and Play Store submission, then v1 is live." },
    ],
    results: ["10k+ downloads in 90 days", "4.7★ App Store rating", "Shipped in 6 weeks"],
    timeline: "4–10 weeks from kickoff",
    startingAt: "₹80,000",
  },
  {
    id: "design" as const,
    number: "04",
    title: "UI / UX Design",
    tagline: "Interfaces people actually enjoy.",
    color: "#E84393",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
      </svg>
    ),
    summary: "Clean, intentional design that guides users where you need them. From user research to polished Figma files ready for any developer — we make complex products feel simple.",
    deliverables: [
      "User research & personas",
      "Information architecture",
      "Wireframes & prototypes",
      "High-fidelity Figma designs",
      "Design system & component library",
      "Interaction specs for developers",
      "Usability testing",
    ],
    process: [
      { step: "Research", desc: "User interviews, competitor audits, and heatmap analysis." },
      { step: "Architecture", desc: "Sitemap, user flows, and information hierarchy." },
      { step: "Wireframe", desc: "Low-fidelity layouts to test structure before any styling." },
      { step: "Design", desc: "High-fidelity screens with your brand applied at every pixel." },
      { step: "Handoff", desc: "Developer-ready Figma with specs, assets, and a design system." },
    ],
    results: ["30% lower bounce rate", "2× time on site", "User testing scored 9.1/10"],
    timeline: "1–3 weeks per project",
    startingAt: "₹20,000",
  },
  {
    id: "brand" as const,
    number: "05",
    title: "Brand & Graphic Design",
    tagline: "Look the part. Everywhere.",
    color: "#F4935A",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
    summary: "Your brand is your first impression. We build identities that look sharp on a business card, a website, a billboard, and an Instagram story — consistent and unmistakeable everywhere.",
    deliverables: [
      "Logo design (3 concepts)",
      "Brand guidelines document",
      "Color system & typography",
      "Business card & stationery",
      "Social media templates",
      "Presentation template",
      "All files in every format",
    ],
    process: [
      { step: "Brief", desc: "Understand your brand positioning, audience, and competitors." },
      { step: "Concepts", desc: "Three distinct logo directions — we present rationale, not just visuals." },
      { step: "Refine", desc: "Two rounds of revisions on your chosen direction." },
      { step: "System", desc: "Build the full identity — colors, typography, usage rules." },
      { step: "Deliver", desc: "Every file format you'll ever need, organised and ready to use." },
    ],
    results: ["Used by 50+ businesses", "Brand kit in 5 days", "Zero revision disputes"],
    timeline: "5–10 business days",
    startingAt: "₹12,000",
  },
  {
    id: "marketing" as const,
    number: "06",
    title: "Digital Marketing",
    tagline: "Growth that compounds.",
    color: "#28C840",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    summary: "Google Ads, Meta campaigns, and content strategy that generates real leads — not just impressions. Every rupee tracked, every campaign optimised for cost-per-acquisition.",
    deliverables: [
      "Google Ads setup & management",
      "Meta (Facebook/Instagram) ads",
      "Campaign strategy & creative",
      "A/B testing & optimisation",
      "Conversion tracking setup",
      "Monthly performance reports",
      "Competitor ad intelligence",
    ],
    process: [
      { step: "Audit", desc: "Review current spend, tracking, and what's actually working." },
      { step: "Strategy", desc: "Define target audience, funnel, and budget allocation." },
      { step: "Launch", desc: "Build campaigns, creatives, and tracking from scratch." },
      { step: "Optimise", desc: "Weekly bid adjustments, creative testing, audience refinement." },
      { step: "Report", desc: "Monthly report with spend, CPA, ROAS, and recommendations." },
    ],
    results: ["3.2× ROAS on Meta", "CPA down 55%", "₹2L budget → ₹6.5L revenue"],
    timeline: "Campaigns live in 5–7 days",
    startingAt: "₹20,000/mo",
  },
];
