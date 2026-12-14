import Link from "next/link";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectCover from "@/components/ProjectCover";
import { StructuredData } from "@/components/StructuredData";
import { projects, projectPath } from "@/data/projects";
import { organizationId, origin, pageMetadata, pages } from "@/lib/site";

const path = "/services/shopify-development";
const stores = projects.filter(p => p.categories.includes("Shopify"));
export const metadata = pageMetadata(path, pages[path], stores[0]);

const questions = [
  ["Can you redesign our existing Shopify store?", "Yes. Send the current URL, the collections or products that matter most and a short description of where customers get stuck. We can scope a targeted change to the theme, navigation or product pages before considering a larger rebuild."],
  ["What if some of our products need a quote?", "You can sell standard products through checkout and direct custom orders to an enquiry form. We plan which details the team needs for a quote, such as product, quantity and installation location."],
  ["What does a Shopify project cost?", "The quote depends on the number of collections, existing theme, catalogue migration and any custom features. Send a sample product and an approximate catalogue size for a project estimate. Shopify subscriptions and paid apps are separate costs to plan for."],
  ["Do you work outside Godhra?", "Yes. Our studio is based in Godhra, Gujarat. We work remotely with businesses across India and have built Shopify storefronts for clients in Kuwait and the UAE."],
];

export default function ShopifyPage() {
  return (
    <>
      <Cursor />
      <Navbar />
      <StructuredData data={{ "@graph": [
        { "@type": "Service", name: "Shopify store design and development", url: origin + path,
          description: pages[path].description, provider: { "@id": organizationId } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
          { "@type": "ListItem", position: 2, name: "Services", item: origin + "/services" },
          { "@type": "ListItem", position: 3, name: "Shopify development", item: origin + path },
        ] },
      ] }} />
      <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-fg-sec">
          <Link href="/" className="hover:underline">Home</Link> /
          <Link href="/services" className="hover:underline">Services</Link> /
          <span aria-current="page">Shopify development</span>
        </nav>
        <header className="my-14 lg:my-20 grid lg:grid-cols-[1.5fr_1fr] gap-8 items-end">
          <div className="min-w-0">
            <p className="text-xs text-[var(--orange-light)] tracking-[.14em] uppercase mb-5">NDD Studio · Godhra, Gujarat</p>
            <h1 className="font-syne font-extrabold leading-[1.05] tracking-tightest text-[clamp(1.6rem,4.8vw,3.65rem)] break-words">
              Shopify store<br />design &amp;<br /><span className="text-accent">development.</span>
            </h1>
          </div>
          <div>
            <p className="text-lg text-fg-sec leading-relaxed">We build and redesign Shopify stores for retail brands and B2B suppliers. We plan how customers find a product, choose a variant and complete an order or request a quote.</p>
            <Link href="/contact?service=shopify" className="mt-6 inline-block font-medium text-sm bg-orange text-white rounded-lg px-6 py-3 hover:bg-orange-dark">Discuss my store →</Link>
          </div>
        </header>
        <section className="border-y border-theme py-14">
          <h2 className="font-syne font-bold text-3xl tracking-tight mb-8">Two different buying journeys</h2>
          <div className="grid md:grid-cols-2 gap-10">
            {stores.map(p => (
              <Link key={p.slug} href={projectPath(p)} className="group">
                <ProjectCover project={p} priority />
                <h3 className="font-syne text-xl font-bold mt-6">{p.name} · {p.location}</h3>
                <p className="mt-3 text-fg-sec leading-relaxed max-w-lg">{p.summary}</p>
                <span className="inline-block mt-4 text-sm text-[var(--orange-light)] group-hover:underline">Read case study →</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="py-16">
          <h2 className="font-syne font-bold text-3xl mb-10">What we work on</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              ["Catalogue structure", "Group products by how people shop. Plan collections, variants, navigation and filters before importing a full catalogue."],
              ["Theme and mobile layout", "Design the homepage and product templates, then check how tapping, selecting options and adding items to the cart work on a phone."],
              ["Search visibility", "Write relevant page titles and collection descriptions, review internal links and plan redirects for any URLs that change during a redesign."],
            ].map(([title, copy]) => (
              <div key={title}>
                <h3 className="font-syne text-lg font-bold mb-3">{title}</h3>
                <p className="leading-relaxed text-fg-sec">{copy}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="grid lg:grid-cols-[1fr_1.5fr] gap-10 border-t border-theme pt-14">
          <div>
            <h2 className="font-syne font-bold text-3xl tracking-tight">Planning your store</h2>
            <p className="mt-5 text-fg-sec max-w-sm">Share an existing store link or one sample product, the market you sell in and your target launch date.</p>
            <Link href="/contact?service=shopify" className="mt-5 inline-block text-[var(--orange-light)] hover:underline">Request a Shopify quote →</Link>
            <p className="mt-5 text-fg-sec max-w-sm">Only taking quote requests? Compare a <Link className="underline decoration-orange underline-offset-4" href="/services/woocommerce-catalogue">WooCommerce product catalogue</Link>.</p>
          </div>
          <div>
            {questions.map(([q,a]) => (
              <details key={q} className="py-5 border-b border-theme first:pt-0">
                <summary className="font-medium">{q}</summary>
                <p className="mt-4 text-fg-sec leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
