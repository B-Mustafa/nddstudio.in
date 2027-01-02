import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Project brief sent | NDD Studio",
  robots: { index: false, follow: false },
};

// Keep the confirmation URL free of form data. Its pageviews are a directional
// analytics signal only. Use the received emails for the actual enquiry count.
export default function Confirmation() {
  return <>
    <Cursor />
    <Navbar />
    <main className="min-h-[80vh] max-w-3xl mx-auto px-6 py-32 flex flex-col justify-center">
      <p className="uppercase tracking-widest text-xs text-[var(--orange-light)] mb-6">Project brief sent</p>
      <h1 className="font-syne font-extrabold tracking-tight leading-tight text-3xl sm:text-5xl">Thanks for reaching out<span className="text-accent">.</span></h1>
      <p className="mt-6 max-w-lg text-lg leading-8 text-fg-sec">We’ll review your brief and reply by email to arrange a free consultation. We usually respond within 24 hours on weekdays.</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Link href="/work" className="rounded-lg bg-orange text-void font-semibold px-5 py-3">Explore our work →</Link>
        <Link href="/" className="underline underline-offset-4 decoration-orange">Back to home</Link>
      </div>
    </main>
    <Footer />
  </>;
}
