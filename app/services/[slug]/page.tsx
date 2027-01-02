import QuoteLinks from "@/components/QuoteLinks";
import { enquiryPath } from "@/data/enquiries";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { StructuredData } from "@/components/StructuredData";
import { projects, projectPath } from "@/data/projects";
import { specialties } from "@/data/specialties";
import { guides } from "@/data/service-guides";
import { serviceLinks, servicePath } from "@/data/service-links";
import { services } from "@/data/services";
import { organizationId, origin, pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ id }) => ({ slug: serviceLinks[id].slug }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  const service = services.find(({ id }) => serviceLinks[id].slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await getService(params);
  return pageMetadata(servicePath(id), guides[id]);
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const { id, icon, number, startingAt, timeline, deliverables, process } = service;
  const { name } = serviceLinks[id];
  const guide = guides[id];
  const related = id === "web" ? [specialties.catalogue, specialties.shopify]
    : id === "marketing" || id === "brand" ? [specialties.reels] : [];
  const examples = projects.filter(p => p.services.includes(id)).slice(0, 3);
  const url = origin + servicePath(id);
  const heading = "font-syne font-extrabold text-2xl md:text-3xl tracking-tight text-balance";
  const label = "text-xs font-medium tracking-[0.14em] uppercase text-[var(--orange-light)]";
  const copy = "text-fg-sec leading-relaxed";
  return (
    <>
      <Cursor />
      <Navbar quoteHref={enquiryPath(id)} />
      <StructuredData data={{
        "@graph": [
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name,
            url,
            serviceType: name,
            description: guide.intro,
            provider: { "@id": organizationId },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
              { "@type": "ListItem", position: 2, name: "Services", item: `${origin}/services` },
              { "@type": "ListItem", position: 3, name, item: url },
            ],
          },
        ],
      }} />
      <main>
        <section className="border-b border-theme bg-secondary">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-16 lg:pb-24">
            <nav aria-label="Breadcrumb" className="text-sm text-fg-sec flex flex-wrap gap-2 mb-14">
              <Link className="hover:underline" href="/">Home</Link> /
              <Link className="hover:underline" href="/services">Services</Link> /
              <span aria-current="page">{name}</span>
            </nav>
            <div className="grid lg:grid-cols-[1.8fr_1fr] gap-10 lg:gap-20 items-center">
              <div className="min-w-0">
                <div className={`flex gap-3 items-center mb-6 ${label}`}>{icon} Service {number} / Godhra, Gujarat</div>
                <h1 className="font-syne font-extrabold text-[clamp(1.5rem,7vw,3.75rem)] lg:text-[clamp(2.6rem,4.4vw,3.75rem)] leading-[1.08] tracking-tight text-balance [overflow-wrap:anywhere]">
                  {name}<span className="text-accent">.</span>
                </h1>
                <p className={`mt-6 max-w-xl text-lg ${copy}`}>{guide.intro}</p>
              </div>
              <aside className="p-7 lg:p-9 bg-primary border border-theme rounded-2xl">
                <p className={label}>Starting at</p>
                <p className="font-syne font-extrabold text-2xl sm:text-3xl mt-2">{startingAt}</p>
                <p className={`text-sm mt-3 ${copy}`}>{timeline}</p>
                <QuoteLinks service={id} />
                {id === "web" && <Link href="/guides/website-cost" className="block mt-3 text-sm underline underline-offset-4 decoration-orange">What affects website pricing?</Link>}
              </aside>
            </div>
          </div>
        </section>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <section className="grid lg:grid-cols-2 gap-14 py-16 lg:py-24">
            <div>
              <h2 className={heading}>What’s included</h2>
              <ul className="mt-7">
                {deliverables.map(item => (
                  <li key={item} className="border-b border-theme py-3 flex gap-4">
                    <span aria-hidden="true" className="text-accent">→</span>{item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={heading}>How we work</h2>
              <ol className="mt-8 space-y-6">
                {process.map(({ step, desc }, index) => (
                  <li key={step} className="flex gap-5 items-baseline">
                    <span className={label}>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-syne font-bold mb-1">{step}</h3>
                      <p className={copy}>{desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
          <section className="border-y border-theme py-14 grid lg:grid-cols-2 gap-10 lg:gap-14">
            <div>
              <h2 className={heading}>{guide.question}</h2>
              <p className={`mt-5 ${copy}`}>{guide.answer}</p>
              <Link href="/work" className="inline-block mt-6 text-[var(--orange-light)] hover:underline">See our portfolio →</Link>
            </div>
            <div>
              <h2 className={heading}>What to send us</h2>
              <p className={`mt-5 ${copy}`}>{guide.brief}</p>
              <Link href={enquiryPath(id)} className="inline-block mt-6 text-[var(--orange-light)] hover:underline">Share your project brief →</Link>
            </div>
          </section>
          {id === "seo" && (
            <section className="py-14 border-b border-theme" aria-labelledby="seo-example">
              <p className={label}>Local SEO example</p>
              <h2 id="seo-example" className={heading + " mt-4 max-w-3xl"}>Which local searches turn into enquiries?</h2>
              <p className={copy + " mt-5 max-w-2xl"}>Imagine a plumbing supplier in Godhra. Someone searching for a fitting needs to know if it comes in the right size and whether the shop can supply it locally. Here’s how we’d check the path from that search to a sale.</p>
              <ol className="grid md:grid-cols-3 gap-8 mt-8">
                {[
                  ["Check the search", "In Search Console, look at the words people use to find the product page. Separate searches for the shop name from searches for a product or size."],
                  ["Answer the buying question", "Show a photo, compatible sizes, where the shop delivers and how to ask about stock. Make it easy to send the product name and quantity from a phone."],
                  ["Check what reached sales", "Compare visits and WhatsApp clicks with actual requests for a price. Ask which requests became quotes and which were for products the shop doesn’t sell."],
                ].map(([title, detail], index) => (
                  <li key={title} className="border-t border-theme pt-5">
                    <h3 className="font-semibold"><span className="text-accent mr-2">0{index + 1}</span>{title}</h3>
                    <p className={copy + " mt-3"}>{detail}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-7">
                <Link href={specialties.catalogue.path} className="underline decoration-orange underline-offset-4">Try a product enquiry example →</Link>
              </div>
              <QuoteLinks service="seo" label="Discuss my website" />
            </section>
          )}
          {(related.length > 0 || examples.length > 0) && (
            <section className="pt-12">
              <h2 className={heading}>{related.length ? "Related services and projects" : "Related projects"}</h2>
              <div className="mt-5 flex gap-5 flex-wrap text-sm">
                {related.map(({ path, label }) => <Link className="text-[var(--orange-light)] hover:underline" key={path} href={path}>{label} →</Link>)}
                {examples.map(p => (
                  <Link key={p.slug} href={projectPath(p)} className="hover:underline">{p.name} →</Link>
                ))}
              </div>
            </section>
          )}
          <div className="py-12 flex flex-wrap gap-4 justify-between">
            <Link className="hover:underline" href="/services">← All services</Link>
            <Link className="hover:underline" href={servicePath(guide.related)}>{serviceLinks[guide.related].name} →</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
