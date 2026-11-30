import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { CONTACT } from "@/content/site";
import { Khatam, Starfield } from "@/components/site/ornaments";

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

/** Privacy and Terms: plain words, numbered, with the contents alongside on a wide screen. */
export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
  other,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  updated: string;
  sections: LegalSection[];
  other: { href: string; label: string };
}) {
  return (
    <article className="relative isolate">
      <Khatam className="absolute -right-10 -top-20 -z-10 hidden h-56 w-56 text-brand-700/[0.08] md:block" />
      <header className="max-w-[46rem]">
        <p className="eyebrow flex items-center gap-3 text-brand-700">
          <span aria-hidden className="h-px w-6 bg-brand-700/50" />
          {eyebrow}
        </p>
        <h1 className="display-md mt-5 text-ink">{title}</h1>
        <p className="lede mt-6 text-ink/75">{intro}</p>
        <p className="chip mt-7 text-ink/70">Last updated {updated}</p>
      </header>

      <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
        <nav aria-label="On this page" className="lg:col-span-4">
          <div className="card-lux p-5 sm:p-6 lg:sticky lg:top-28">
            <p className="eyebrow text-gold-700">On this page</p>
            <ol className="mt-3 divide-y divide-black/[0.06]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="group flex items-baseline gap-3 py-2.5 text-[0.95rem] text-ink/80 transition hover:text-ink">
                    <span className="font-mono text-[11px] text-brand-700">{String(i + 1).padStart(2, "0")}</span>
                    <span className="underline-offset-4 group-hover:underline">{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="lg:col-span-8">
          <div className="card-lux divide-y divide-black/[0.06] px-6 sm:px-10">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 py-8 sm:py-10">
                <p className="font-mono text-[11px] tracking-[0.16em] text-brand-700">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="display-sm mt-2 text-ink">{s.title}</h2>
                <div className="mt-4 space-y-4 text-[1.04rem] leading-[1.7] text-[#24353a] [&_a]:font-medium [&_a]:text-brand-700 [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-ink">
                  {s.body}
                </div>
              </section>
            ))}
          </div>

          <aside className="dawn-card relative isolate mt-6 overflow-hidden rounded-[28px] p-7 sm:p-9">
            <Starfield count={26} seed={52} className="-z-10 opacity-70" />
            <h2 className="display-sm text-ink">
              Something unclear? <span className="serif-accent text-brand-700">Ask us.</span>
            </h2>
            <p className="mt-3 max-w-[50ch] text-[1rem] leading-relaxed text-ink/75">A volunteer reads every message and will answer in plain words.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={`mailto:${CONTACT.general}`} className="btn-ink btn-sm">
                <Mail className="h-4 w-4" aria-hidden /> {CONTACT.general}
              </a>
              <Link href={other.href} className="btn-outline btn-sm">
                {other.label} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
