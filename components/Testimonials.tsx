"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { clientReviews, sampleReviews } from "@/data/reviews";
import ReviewCard from "./ReviewCard";
import ProjectCover from "./ProjectCover";
import { projects, projectPath } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

const reviews = clientReviews.length ? clientReviews : sampleReviews;
const hasReviews = reviews.length > 0;
const demo = hasReviews && !clientReviews.length;

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testi-header", {
        opacity: 0, y: 40, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".testi-header", start: "top 85%", once: true },
      });

      if (hasReviews) {
        gsap.from(".testi-card", {
          opacity: 0, y: 50, scale: 0.97, duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: ".testi-grid", start: "top 82%", once: true },
        });

        // Quote mark swoops in
        gsap.from(".quote-mark", {
          opacity: 0, x: -20, duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: ".testi-grid", start: "top 82%", once: true },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-24 lg:py-32"
      style={{ background: "var(--bg-tertiary)", borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="testi-header mb-14">
          <p className="text-[10px] font-medium tracking-[0.16em] uppercase mb-3" style={{ color: "var(--orange)" }}>
            {demo ? "Layout samples · fictional reviews" : hasReviews ? "Client reviews" : "Selected work"}
          </p>
          <h2 id="reviews-heading" className="font-syne font-extrabold text-[clamp(32px,5vw,52px)] leading-[1] tracking-tight" style={{ color: "var(--fg-primary)" }}>
            {demo ? "Review preview" : hasReviews ? (
              <>Their projects.<br /><span style={{ color: "var(--fg-secondary)" }}>Their words.</span></>
            ) : (
              <>Stores, catalogues<br /><span style={{ color: "var(--fg-secondary)" }}>and brand projects.</span></>
            )}
          </h2>
        </div>

        {!hasReviews ? (
          <>
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-8">
              {projects.slice(0, 4).map(p => (
                <Link key={p.slug} href={projectPath(p)} className="group">
                  <ProjectCover project={p} />
                  <h3 className="font-syne text-lg font-bold mt-5 group-hover:text-accent">{p.name} →</h3>
                  <p className="text-sm mt-2 text-fg-sec">
                    {p.latest && <span className="text-[var(--orange-light)]">Latest project · </span>}
                    {p.scope[0]} · {p.location}
                  </p>
                </Link>
              ))}
            </div>
            <Link href="/work" className="inline-flex mt-9 rounded-lg px-5 py-3 text-sm font-medium bg-orange text-white border border-orange hover:bg-orange-dark hover:border-orange-dark">See all projects →</Link>
          </>
        ) : (
        <div className="testi-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {reviews.map((review) => <ReviewCard key={review.id} review={review} />)}
        </div>
        )}
      </div>
    </section>
  );
}
