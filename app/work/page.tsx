import Link from "next/link";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { StructuredData } from "@/components/StructuredData";
import { projects, projectPath, projectImage } from "@/data/projects";
import { origin, pageMetadata, pages } from "@/lib/site";
import WorkClient from "./WorkClient";

export const metadata = pageMetadata("/work", pages["/work"], projects[0]);

export default function WorkPage() {
  return (
    <>
      <Cursor />
      <Navbar quoteHref="/contact?from=work#contact-form" />
      <StructuredData data={{
        "@type": "CollectionPage", name: pages["/work"].title, url: origin + "/work",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem", position: i + 1, name: p.name,
            url: origin + projectPath(p), image: origin + projectImage(p),
          })),
        },
      }} />
      <main>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-32 lg:pt-40 pb-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-12">
            <h1 className="font-syne text-[clamp(38px,6vw,76px)] font-extrabold tracking-tightest leading-[.98]">
              Selected<br /><span className="text-accent">work.</span>
            </h1>
            <p className="max-w-sm text-fg-sec leading-relaxed">
              Explore websites, WooCommerce catalogues, web apps and{" "}
              <Link href="/services/product-reels" className="underline decoration-orange underline-offset-4">product reels</Link>{" "}
              from Godhra to the Gulf. See how each project works.
            </p>
          </div>
          <WorkClient />
        </div>
        <section className="bg-secondary border-t border-theme">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-8">
            <p className="text-xs uppercase tracking-[.14em] text-[var(--orange-light)]">Our process</p>
            <h2 className="font-syne font-extrabold text-3xl tracking-tight mt-4 mb-10">From brief to launch.</h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                ["Define", "Choose one action your customer should be able to complete."],
                ["Design", "Map the steps and test them in a clickable prototype."],
                ["Build", "Connect the content and check the experience on phones and desktops."],
                ["Improve", "Review search queries and enquiries to plan what to change next."],
              ].map(([title, text], i) => (
                <li key={title} className="border-t border-theme pt-5">
                  <h3 className="font-syne font-bold"><span className="text-accent mr-2 text-xs">0{i+1}</span> {title}</h3>
                  <p className="text-fg-sec mt-3 text-sm leading-relaxed">{text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12 flex items-center gap-6 flex-wrap text-sm font-medium">
              <Link href="/contact?from=work#contact-form" className="rounded-lg bg-orange text-white px-6 py-3 hover:bg-orange-dark">Start a project →</Link>
              <Link href="/services/shopify-development" className="hover:underline">Shopify development →</Link>
              <Link href="/services" className="hover:underline">All services →</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer animate={false} />
    </>
  );
}
