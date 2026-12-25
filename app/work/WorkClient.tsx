"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ProjectCover from "@/components/ProjectCover";
import { filters, projects, projectImage, projectPath, type Filter } from "@/data/projects";

function readFilter() {
  const value = new URLSearchParams(window.location.search).get("category");
  return filters.find(filter => filter.toLowerCase() === value) ?? "All";
}

export default function WorkClient() {
  const [filter, setFilter] = useState<Filter>("All");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = projects.filter(p => filter === "All" || p.categories.includes(filter));
  const selected = visible[index] ?? visible[0];

  useEffect(() => {
    const sync = () => {
      dialog.current?.close();
      setFilter(readFilter());
      setIndex(0);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function selectFilter(next: Filter) {
    if (next === filter) return;
    const url = new URL(window.location.href);
    if (next === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", next.toLowerCase());
    window.history.pushState(null, "", url);
    setFilter(next);
    setIndex(0);
  }

  function step(by: number) {
    setIndex(i => (i + by + visible.length) % visible.length);
  }

  const control = "rounded-full border border-[var(--border-strong)] h-10 w-10 text-lg hover:border-orange focus-visible:outline-orange";
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-theme pb-5 mb-8">
        <div role="group" aria-label="Filter projects" className="flex gap-1 sm:gap-2 flex-wrap">
          {filters.map(f => (
            <button key={f} aria-pressed={filter === f} onClick={() => selectFilter(f)}
              className={`px-3 sm:px-5 py-2.5 rounded-full border text-xs sm:text-sm font-medium transition-colors ${filter === f ? "border-transparent bg-[var(--fg-primary)] text-[var(--bg-primary)]" : "border-[var(--border-strong)] text-fg-sec hover:text-fg"}`}>
              {f}
            </button>
          ))}
        </div>
        <span role="status" className="text-xs text-fg-sec tabular-nums">{visible.length} {visible.length === 1 ? "project" : "projects"}</span>
      </div>
      <div className="grid md:grid-cols-2 gap-x-7 gap-y-14 lg:gap-y-20">
        {visible.map((project, i) => (
          <article key={project.slug} className="min-w-0 flex flex-col">
            <button className="group block w-full relative text-left rounded-xl focus-visible:outline-orange focus-visible:outline-offset-4"
              aria-label={`Preview ${project.name}`} aria-haspopup="dialog"
              onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
              <ProjectCover project={project} priority={i < 2} />
              <span className="absolute bottom-3 right-3 rounded-full w-10 h-10 grid place-items-center bg-[#111] text-white shadow-md transition-colors group-hover:bg-orange">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />
                </svg>
              </span>
            </button>
            <div className="mt-6 flex items-center gap-2 flex-wrap text-[11px] tracking-[.10em] uppercase font-medium text-[var(--orange-light)]">
              {project.latest && <span className="rounded-full bg-[var(--orange-bg)] border border-[var(--orange-border)] px-2.5 py-1 text-[10px] tracking-wider">Latest project</span>}
              <span>{project.scope[0]} · {project.location} · {project.year}</span>
            </div>
            <h2 className="font-syne font-extrabold text-[clamp(22px,2.4vw,32px)] leading-tight tracking-tight mt-2 break-words">
              <Link href={projectPath(project)} className="hover:text-accent">{project.name}</Link>
            </h2>
            <p className="mt-3 mb-5 text-[15px] leading-relaxed text-fg-sec max-w-lg">{project.summary}</p>
            <div className="mt-auto flex items-center gap-5 flex-wrap text-sm font-medium">
              <Link href={projectPath(project)} aria-label={`Read the ${project.name} case study`} className="border-b border-orange pb-1 hover:text-accent">
                {project.status ? "Read project notes" : "Read case study"} →
              </Link>
              {project.url ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="pb-1 text-fg-sec hover:text-fg" aria-label={`Visit ${project.name} in a new tab`}>Visit site ↗</a>
              ) : <span className="rounded-full bg-secondary border border-md px-2.5 py-1 text-fg-sec text-xs">{project.status}</span>}
            </div>
          </article>
        ))}
      </div>

      <dialog ref={dialog} aria-labelledby="preview-title" data-lenis-prevent=""
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="portfolio-preview m-auto w-[96vw] max-w-7xl rounded-2xl bg-card text-fg border border-theme backdrop:bg-black/85">
        {selected && (
          <div className="p-3 sm:p-5">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 id="preview-title" aria-live="polite" className="text-base font-syne font-bold">{selected.name}</h2>
              <button className={`${control} shrink-0`} aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button>
            </div>
            <img className="block w-full max-h-[65dvh] object-contain rounded-md" alt={selected.alt}
              width={selected.width} height={selected.height} src={projectImage(selected)} loading="lazy" />
            <div className="flex items-center justify-between flex-wrap gap-3 mt-4 text-sm">
              <div className="flex gap-2 items-center">
                {visible.length > 1 && <>
                  <button className={control} aria-label="Previous project" onClick={() => step(-1)}>←</button>
                  <span className="tabular-nums text-xs text-fg-sec">{index + 1} / {visible.length}</span>
                  <button className={control} aria-label="Next project" onClick={() => step(1)}>→</button>
                </>}
              </div>
              <div className="flex gap-4 items-center">
                {selected.url && <a href={selected.url} target="_blank" rel="noopener noreferrer" className="hover:underline">Visit site ↗</a>}
                <Link href={projectPath(selected)} onClick={() => dialog.current?.close()} className="text-[var(--orange-light)] hover:underline">View project →</Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
