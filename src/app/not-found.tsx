"use client";

import Link from "next/link";
import { useNur } from "@/components/nur/NurRoot";
import { NurFace } from "@/components/nur/NurFace";
import { Starfield } from "@/components/site/ornaments";

export default function NotFound() {
  const { openChat } = useNur();
  return (
    <section className="dawn relative isolate flex min-h-[86vh] items-center overflow-hidden">
      <Starfield count={90} seed={404} className="-z-10" />
      <div className="container py-36 text-center">
        <NurFace uid="404" mood="surprised" className="mx-auto block h-28 w-28" lookY={-0.4} />
        <p className="eyebrow mt-8 text-gold-700">404 · this page wandered off</p>
        <h1 className="display-lg mt-5 text-ink">
          This page wandered <span className="serif-accent gold-text">off.</span>
        </h1>
        <p className="lede mx-auto mt-6 max-w-xl text-ink/70">
          It may have moved when we rebuilt the site. Head home, or ask Nur where to find what you&apos;re looking for.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-ink">
            Back home
          </Link>
          <button type="button" onClick={() => openChat()} className="btn-outline">
            Ask Nur
          </button>
        </div>
      </div>
    </section>
  );
}
