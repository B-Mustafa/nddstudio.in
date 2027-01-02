import { enquiryPath } from "@/data/enquiries";
import QuoteLinks from "@/components/QuoteLinks";
import CatalogueDemo from "@/components/CatalogueDemo";
import Link from "next/link";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCover from "@/components/ProjectCover";
import { StructuredData } from "@/components/StructuredData";
import { projects, projectPath, projectImage, type Project } from "@/data/projects";
import { specialties, type Specialty } from "@/data/specialties";
import { organizationId, origin, pageMetadata, pages } from "@/lib/site";

type Topic = Exclude<Specialty, "shopify">;
type Section = [heading: string, body: string];
type Props = {
  topic: Topic;
  name: string;
  intro: string;
  example: string;
  stepsTitle: string;
  steps: Section[];
  questions: Section[];
  brief: string;
  action: string;
};

function featuredProject(key: Topic): Project {
  const project = projects.find(p => p.specialty === key);
  if (!project) throw new Error("Missing example for " + key);
  return project;
}

export function specialtyMetadata(key: Topic) {
  const path = specialties[key].path;
  return pageMetadata(path, pages[path], featuredProject(key));
}

export default function SpecialtyPage({ topic, name, intro, example, stepsTitle, steps, questions, brief, action }: Props) {
  const project = featuredProject(topic);
  const { path, label } = specialties[topic];
  const url = origin + path;
  const heading = "font-syne font-bold text-2xl sm:text-3xl tracking-tight text-balance";
  const paragraph = "text-fg-sec leading-7";
  const button = <QuoteLinks service={topic} label={action} />;
  return <>
    <Cursor />
    <Navbar quoteHref={enquiryPath(topic)} />
    <StructuredData data={{ "@graph": [
      { "@type": "Service", "@id": url + "#service", url, name, serviceType: name,
        provider: { "@id": organizationId }, description: pages[path].description,
        image: origin + projectImage(project), subjectOf: { "@type": "CreativeWork", name: project.title, url: origin + projectPath(project) } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: "Services", item: origin + "/services" },
        { "@type": "ListItem", position: 3, name: label, item: url },
      ] },
    ] }} />
    <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-fg-sec">
        <Link className="hover:underline" href="/">Home</Link> /
        <Link className="hover:underline" href="/services">Services</Link> /
        <span aria-current="page">{label}</span>
      </nav>
      <header className="my-14 lg:my-20 grid lg:grid-cols-2 gap-10 items-center">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[.14em] text-[var(--orange-light)] mb-5">NDD Studio · Godhra, Gujarat</p>
          <h1 className="font-syne font-extrabold text-[clamp(1.35rem,4.2vw,2.9rem)] leading-[1.09] tracking-tightest text-balance break-words">{name}<span className="text-accent">.</span></h1>
          <p className="mt-6 text-lg text-fg-sec leading-relaxed max-w-xl">{intro}</p>
          {button}
        </div>
        <Link href={projectPath(project)} className="group block">
          <ProjectCover project={project} priority />
          <span className="block font-medium mt-5 group-hover:underline">{project.name} · {project.location}</span>
          <span className="block mt-2 text-fg-sec leading-relaxed">{example}</span>
          <span className="inline-block mt-3 text-sm underline underline-offset-4 decoration-orange">{project.status ? "See the work in progress" : "Read the case study"}</span>
        </Link>
      </header>
      {topic === "catalogue" && <CatalogueDemo />}
      <section className="border-y border-theme py-14">
        <h2 className={heading}>{stepsTitle}</h2>
        <div className="mt-9 grid md:grid-cols-3 gap-10">
          {steps.map(([title, text]) => <div key={title}>
            <h3 className="font-syne text-lg font-bold leading-snug mb-3">{title}</h3>
            <p className={paragraph}>{text}</p>
          </div>)}
        </div>
      </section>
      <section className="grid lg:grid-cols-[1.25fr_1fr] gap-12 py-14">
        <div>
          <h2 className={heading}>Common questions</h2>
          {questions.map(([q, a]) => <details key={q} className="border-b border-theme py-5">
            <summary className="font-medium cursor-pointer">{q}</summary>
            <p className="mt-3 leading-7 text-fg-sec">{a}</p>
          </details>)}
        </div>
        <div className="bg-secondary border border-theme rounded-xl p-6 sm:p-8 self-start">
          <h2 className={heading}>What to send us</h2>
          <p className={"mt-4 " + paragraph}>{brief}</p>
          {button}
        </div>
      </section>
      <nav aria-label="Related services" className="flex flex-wrap gap-6 text-sm border-t border-theme pt-8">
        <Link className="hover:underline" href="/services">All services</Link>
        {topic === "catalogue" && <Link className="underline underline-offset-4 decoration-orange" href="/guides/website-cost">Website costs and catalogue pricing</Link>}
        {Object.values(specialties).filter(item => item.path !== path).map(item =>
          <Link key={item.path} className="underline underline-offset-4 decoration-orange" href={item.path}>{item.label}</Link>)}
      </nav>
    </main>
    <Footer />
  </>;
}
