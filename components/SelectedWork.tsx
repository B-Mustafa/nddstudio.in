import Link from "next/link";
import { projects, projectPath } from "@/data/projects";
import { specialties } from "@/data/specialties";
import ProjectCover from "./ProjectCover";

export default function SelectedWork() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28" aria-labelledby="selected-work">
      <div className="flex flex-wrap justify-between items-end gap-5 mb-10">
        <div>
          <p className="uppercase text-[var(--orange-light)] text-xs tracking-widest mb-3">Selected work</p>
          <h2 id="selected-work" className="font-syne font-extrabold text-[clamp(1.6rem,3.5vw,3rem)] leading-tight tracking-tight">
            From Godhra to Dubai<span className="text-accent">.</span>
          </h2>
        </div>
        <Link href="/work" className="underline decoration-orange underline-offset-4">All projects →</Link>
      </div>
      <div className="grid md:grid-cols-2 gap-12 md:gap-8">
        {projects.filter(p => p.latest).slice(0, 2).map(p => (
          <article key={p.slug} className="flex flex-col">
            <Link href={projectPath(p)} className="group block">
              <ProjectCover project={p} />
              <div className="mt-5 text-sm text-fg-sec">{p.location}{p.status && " · " + p.status}</div>
              <h3 className="font-syne text-xl sm:text-2xl leading-tight font-bold tracking-tight mt-2 group-hover:underline decoration-orange underline-offset-4">{p.name} <span className="text-accent" aria-hidden="true">→</span></h3>
            </Link>
            <p className="mt-3 text-fg-sec leading-7 max-w-lg mb-4">{p.summary}</p>
            {p.specialty && <Link href={specialties[p.specialty].path} className="self-start mt-auto py-2 font-medium text-sm underline decoration-orange underline-offset-4">
              Explore {specialties[p.specialty].label} →
            </Link>}
          </article>
        ))}
      </div>
    </section>
  );
}
