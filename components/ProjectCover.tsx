import { projectImage, type Project } from "@/data/projects";

export default function ProjectCover({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <span className="relative block overflow-hidden rounded-xl p-[5.5%]" style={{ backgroundColor: project.tint }}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-black/10" />
      <span className="relative block overflow-hidden rounded-md bg-white shadow-[0_12px_26px_-8px_rgba(0,0,0,0.3)] ring-1 ring-black/10 transition-transform duration-500 motion-safe:group-hover:-translate-y-1">
        <span aria-hidden="true" className="flex items-center gap-1 bg-[#f6f6f6] px-2 py-[1.1%]">
          {[1, 2, 3].map(n => <span key={n} className="w-[1.1%] aspect-square bg-black/20 rounded-full" />)}
        </span>
        <img src={projectImage(project)} width={project.width} height={project.height} alt={project.alt}
          loading={priority ? "eager" : "lazy"} decoding="async"
          className="w-full aspect-[2/1] object-cover object-top" />
      </span>
    </span>
  );
}
