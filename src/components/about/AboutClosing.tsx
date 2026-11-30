"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchPhoto, Reveal } from "@/components/site/primitives";
import { ArchLine, Sparkle } from "@/components/site/ornaments";
import { cn } from "@/lib/utils";

/** A row of arches, highest in the middle. On phones only the middle three show. */
const FACES = [
  { src: "/media/2025-volunteer-smile", alt: "A smiling volunteer in a cream coat and hijab", offset: "translate-y-8", position: "45% 40%" },
  { src: "/media/2025-camp-facepaint", alt: "A volunteer with a smiling girl in face paint and a Camp Giving t-shirt", offset: "translate-y-3", position: "55% 40%" },
  {
    src: "/media/2025-night-crew",
    alt: "Volunteers at night giving a thumbs up in front of a van packed with green grocery bags",
    offset: "-translate-y-2",
    position: "50% 50%",
  },
  { src: "/media/2024-family-hug", alt: "A volunteer hugging a little boy in a plaid shirt", offset: "translate-y-3", position: "50% 45%" },
  { src: "/media/2025-volunteers-duo", alt: "Two volunteers smiling side by side", offset: "translate-y-8", position: "50% 45%" },
];

export function AboutClosing() {
  return (
    <section className="relative overflow-hidden bg-white pb-28 pt-24 sm:pb-36 sm:pt-32">
      <div className="container">
        <Reveal className="relative mx-auto grid max-w-4xl grid-cols-3 items-end gap-3 sm:grid-cols-5 sm:gap-4">
          {FACES.map((f, i) => (
            <div key={f.src} className={cn("relative", f.offset, (i === 0 || i === FACES.length - 1) && "hidden sm:block")}>
              <ArchLine className="absolute -left-1.5 -top-1.5 h-[calc(100%_+_0.375rem)] w-[calc(100%_+_0.75rem)] text-gold-500/45" />
              <ArchPhoto src={f.src} alt={f.alt} className="aspect-[5/7]" sizes="(max-width: 640px) 30vw, 170px" position={f.position} />
            </div>
          ))}
          <Sparkle className="absolute -top-6 left-[6%] h-5 w-5 animate-twinkle text-gold-400" />
          <Sparkle className="absolute -right-2 top-[30%] h-3.5 w-3.5 animate-twinkle text-gold-500 [animation-delay:1.2s]" />
        </Reveal>

        <Reveal delay={100} className="mx-auto mt-20 max-w-3xl text-center">
          <p className="eyebrow flex items-center justify-center gap-2 text-brand-700">
            <span className="h-px w-6 bg-brand-700/40" />
            Your turn
            <span className="h-px w-6 bg-brand-700/40" />
          </p>
          <h2 className="display-lg mt-6 text-ink">
            Come build it <span className="serif-accent pr-1 text-brand-700">with us.</span>
          </h2>
          <p className="lede mx-auto mt-6 max-w-2xl text-muted-foreground">
            Volunteer at a distribution, host a fundraiser or give. We&apos;re 100% volunteer-run, so 100% of every donation goes to the
            programs.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/get-involved" className="btn-ink px-6">
              Get involved <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/donate" className="btn-gold px-6">
              Donate
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
