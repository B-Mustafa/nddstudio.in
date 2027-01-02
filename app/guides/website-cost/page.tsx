import Link from "next/link";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteLinks from "@/components/QuoteLinks";
import { StructuredData } from "@/components/StructuredData";
import { servicePath } from "@/data/service-links";
import { services } from "@/data/services";
import { specialties } from "@/data/specialties";
import { origin, organizationId, pageMetadata, pages } from "@/lib/site";

const path = "/guides/website-cost";
const url = origin + path;
export const metadata = pageMetadata(path, pages[path]);
const web = services.find(s => s.id === "web")!;
const seo = services.find(s => s.id === "seo")!;
const options = [
  {
    title: "Business website", service: "web", href: servicePath("web"),
    outcome: "You want people to call, book a visit or ask for an estimate.",
    detail: "List the services that need a page of their own. A contact form that sends one email is a smaller job than a booking system that checks staff calendars and takes a deposit.",
    sample: "A local installer could start with a homepage, two service pages, a project gallery and a quote form.",
  },
  {
    title: "WooCommerce catalogue", service: "catalogue", href: specialties.catalogue.path,
    outcome: "Your buyers need specifications before they ask for a trade price.",
    detail: "Count product families as well as individual items. A supplier with 300 sizes of one fastener may need a single template. Three ranges with different dimensions and filters may need three.",
    sample: "Send one spreadsheet row and photo per family. We can check what will import cleanly and what needs manual work.",
  },
  {
    title: "Shopify store", service: "shopify", href: specialties.shopify.path,
    outcome: "Your customers choose a variant and pay online.",
    detail: "Separate theme changes from work on your product data, shipping rules and payment setup. For a migration, include the time to match existing URLs, move collections and check orders on a phone.",
    sample: "List the number of products and variants, countries you ship to and any apps the new store must keep.",
  },
] as const;
const link = "underline decoration-orange underline-offset-4 hover:decoration-current";
const heading = "font-syne text-2xl sm:text-3xl font-bold tracking-tight text-balance";
const copy = "text-fg-sec leading-7";
export default function WebsiteCostGuide() {
  return <>
    <Cursor />
    <Navbar quoteHref="/contact?from=pricing#contact-form" />
    <StructuredData data={{ "@graph": [
      { "@type": "Article", headline: "How much does a website cost in Godhra?", url,
        description: pages[path].description, mainEntityOfPage: url,
        author: { "@id": organizationId }, publisher: { "@id": organizationId } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: "Services", item: origin + "/services" },
        { "@type": "ListItem", position: 3, name: "Website cost guide", item: url },
      ] },
    ] }} />
    <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-20">
      <nav aria-label="Breadcrumb" className={"flex flex-wrap gap-2 text-sm " + copy}>
        <Link href="/">Home</Link> / <Link href="/services">Services</Link> / <span aria-current="page">Website cost guide</span>
      </nav>
      <article>
        <header className="grid lg:grid-cols-[1.7fr_1fr] gap-10 items-center py-14 lg:py-20">
          <div>
            <p className="text-xs tracking-widest uppercase text-[var(--orange-light)] mb-5">Pricing guide by NDD Studio</p>
            <h1 className="font-syne font-extrabold text-[clamp(1.7rem,4vw,3.3rem)] tracking-tight leading-[1.08] text-balance">How much does a website cost in Godhra<span className="text-accent">?</span></h1>
            <p className={"text-lg mt-6 max-w-xl " + copy}>Our business websites start at {web.startingAt}. The biggest cost difference usually comes from what a customer can do on the site. Displaying a product, getting a trade quote and taking payment each require different work.</p>
          </div>
          <aside className="bg-secondary rounded-2xl border border-theme p-6 sm:p-8">
            <p className="text-sm text-fg-sec">NDD Studio · Website design and development</p>
            <p className="font-syne font-bold text-3xl my-3">From {web.startingAt}</p>
            <p className={copy}>{web.timeline}. We quote catalogues and stores after reviewing your range.</p>
            <QuoteLinks service="web" source="pricing" label="Get a project estimate" />
          </aside>
        </header>
        <section className="border-t border-theme pt-12">
          <h2 className={heading}>Which build fits your business?</h2>
          {options.map((item, i) => <div key={item.service} className="grid lg:grid-cols-[1fr_1.35fr] gap-5 lg:gap-14 py-10 border-b border-theme">
            <div>
              <span className="font-medium text-sm text-[var(--orange-light)]">0{i + 1}</span>
              <h3 className="font-syne text-xl sm:text-2xl font-bold mt-2"><Link className={link} href={item.href}>{item.title}</Link></h3>
              <p className="mt-3 leading-7">{item.outcome}</p>
            </div>
            <div>
              <p className={copy}>{item.detail}</p>
              <p className={"mt-3 " + copy}>{item.sample}</p>
              <QuoteLinks service={item.service} source="pricing" label="Request an estimate" />
            </div>
          </div>)}
        </section>
        <section className="grid lg:grid-cols-2 gap-10 lg:gap-16 py-14 border-b border-theme">
          <div>
            <h2 className={heading}>What will I pay after launch?</h2>
            <p className={"mt-5 " + copy}>Ask for two totals. The first covers design, development and content entry. The second covers a year of domain renewal, hosting or Shopify fees, app subscriptions and any ongoing support you choose.</p>
            <p className={"mt-4 " + copy}>Our web builds include an SEO-ready structure. Ongoing <Link className={link} href="/services/seo">local and technical SEO</Link> is a separate service from {seo.startingAt}. Ask who will update the site and what happens when included support ends.</p>
          </div>
          <div>
            <h2 className={heading}>How can I reduce the scope?</h2>
            <p className={"mt-5 " + copy}>Start with the action your customers already take. For <Link href="/work/smbbmt" className={link}>SMB Building Materials Trading</Link>, buyers compare hardware specifications and ask sales for a price. Their catalogue uses WhatsApp and email, so the build could leave out the cart, payment gateway and shipping calculator.</p>
            <p className={"mt-4 " + copy}>If you have hundreds of products, prepare a small, consistent sample before paying for a full import. Check the names, units and photo quality while changing them is still easy.</p>
          </div>
        </section>
        <section className="pt-12 max-w-2xl">
          <h2 className={heading}>A brief you can copy</h2>
          <blockquote className="mt-6 border-l-2 border-orange pl-5 text-lg leading-8">“We supply bathroom fittings in Godhra. We have 120 products in Excel and photos for 80. Customers should filter by brand and send a model number on WhatsApp. Please quote for the launch, adding the remaining products later and the annual running costs.”</blockquote>
          <p className={"mt-4 " + copy}>Replace the example with your own details. Add a link to your existing site and a target date if you have one.</p>
          <QuoteLinks service="web" source="pricing" label="Send your brief" />
        </section>
      </article>
    </main>
    <Footer />
  </>;
}
