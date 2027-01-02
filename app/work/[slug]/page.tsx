import { enquiryPath } from "@/data/enquiries";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectCover from "@/components/ProjectCover";
import { StructuredData } from "@/components/StructuredData";
import { specialties } from "@/data/specialties";
import { stories } from "@/data/case-studies";
import { projects, projectPath, projectImage } from "@/data/projects";
import { serviceLinks, servicePath } from "@/data/service-links";
import { organizationId, origin, pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const p = await getProject(params);
  return pageMetadata(projectPath(p), {
    title: `${p.name} | ${p.scope[0]} ${p.status ? "Project" : "Case Study"} | NDD Studio`,
    description: p.summary,
  }, p);
}

export default async function CaseStudy({ params }: Props) {
  const p = await getProject(params);
  const url = origin + projectPath(p);
  const specialty = p.specialty && specialties[p.specialty];
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <Cursor />
      <Navbar quoteHref={enquiryPath(p.specialty ?? p.services[0], p.slug)} />
      <StructuredData data={{
        "@graph": [
          { "@type": "CreativeWork", name: p.title, url, image: origin + projectImage(p), description: p.summary,
            creator: { "@id": organizationId }, about: { "@type": "Organization", name: p.name } },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
            { "@type": "ListItem", position: 2, name: "Work", item: origin + "/work" },
            { "@type": "ListItem", position: 3, name: p.name, item: url },
          ] },
        ],
      }} />
      <main className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-20">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-fg-sec">
          <Link href="/" className="hover:underline">Home</Link> /
          <Link href="/work" className="hover:underline">Work</Link> /
          <span aria-current="page">{p.name}</span>
        </nav>
        <article>
          <header className="my-12 lg:my-16 grid lg:grid-cols-[1.5fr_1fr] items-end gap-6">
            <div className="min-w-0">
              <p className="mb-5 text-[var(--orange-light)] uppercase tracking-[.12em] text-xs">{p.location} · {p.year} · {p.status ?? "Case study"}</p>
              <h1 className="font-syne font-extrabold leading-[1.03] tracking-tightest text-[clamp(1.6rem,5vw,3.75rem)] break-words">{p.name}<span className="text-accent">.</span></h1>
              <p className="mt-5 text-base text-fg-sec">{p.scope.join("  /  ")}</p>
            </div>
            <div>
              <p className="leading-relaxed text-lg">{p.summary}</p>
              {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-block text-sm mt-5 pb-1 border-b border-orange">Visit {p.name} ↗</a>}
            </div>
          </header>
          <figure>
            <a href={projectImage(p)} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${p.name} preview`} className="group block">
              <ProjectCover project={p} priority />
            </a>
            <figcaption className="text-right text-xs text-fg-sec mt-3">Open the image for a full-size preview ↗</figcaption>
          </figure>
          <div className="mt-14 grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-20">
            <h2 className="font-syne text-2xl font-bold tracking-tight text-balance">{p.title}</h2>
            <div className="space-y-9">
              {stories[p.slug].map(([heading, paragraph]) => (
                <section key={heading}>
                  <h3 className="font-syne font-bold text-xl mb-3">{heading}</h3>
                  <p className="leading-7 text-fg-sec">{paragraph}</p>
                </section>
              ))}
              <section className="pt-8 border-t border-theme">
                <h3 className="font-syne font-bold text-lg mb-4">Related services</h3>
                <div className="flex gap-4 flex-wrap text-sm text-[var(--orange-light)]">
                  {specialty && <Link href={specialty.path} className="hover:underline">{specialty.label} →</Link>}
                  {p.services.map(id => <Link key={id} href={servicePath(id)} className="hover:underline">{serviceLinks[id].name} →</Link>)}
                </div>
              </section>
            </div>
          </div>
        </article>
        <div className="flex flex-wrap justify-between items-center gap-6 mt-16 pt-10 border-t border-theme font-medium text-sm">
          <Link href="/work" className="hover:underline">← All projects</Link>
          <Link href={enquiryPath(p.specialty ?? p.services[0], p.slug)} className="bg-orange rounded-lg px-6 py-3 text-white hover:bg-orange-dark">Discuss a similar project</Link>
          <Link href={projectPath(next)} className="hover:underline">Next · {next.name} →</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
