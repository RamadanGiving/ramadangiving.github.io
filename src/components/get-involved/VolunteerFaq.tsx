"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Mail, Plus } from "lucide-react";
import { CONTACT, FAQS } from "@/content/site";
import { useNur } from "@/components/nur/NurRoot";
import { NurFace } from "@/components/nur/NurFace";
import { Reveal, SectionHead } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const coreTeam = FAQS.find((f) => f.q === "How do I join the core team?");

const QA = [
  {
    q: "Do I need any experience?",
    a: "Not at all. No prior experience is required: just show up with care and a willingness to serve.",
  },
  {
    q: "Who can volunteer?",
    a: "Anyone. Students, families, professionals, community members and groups all volunteer with us. All ages and backgrounds are welcome.",
  },
  {
    q: "Can I help remotely?",
    a: "Yes. Not everything happens on distribution day: you can help with social media, outreach, fundraising and admin from wherever you are.",
  },
  {
    q: "How will I hear about distribution days?",
    a: "They're posted in our WhatsApp communities first, usually a week or two ahead. There's one for the GTA and one for Ottawa.",
  },
  {
    q: "What happens after I sign up?",
    a: "We'll email you the next steps and a link to our WhatsApp volunteer group chat. Distribution days are posted there first.",
  },
  ...(coreTeam ? [{ q: "Can I join the core team?", a: coreTeam.a }] : []),
];

export function VolunteerFaq() {
  const { openChat } = useNur();
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="faq" className="bg-white py-20 sm:py-28 lg:py-36">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead
            eyebrow="Volunteering, answered"
            title={
              <>
                Good <span className="serif-accent text-brand-700">questions.</span>
              </>
            }
            lede="Short answers before you sign up. Anything else, ask Nur or write to the team."
          />
          <Reveal delay={100} className="mt-8 flex flex-wrap gap-2">
            <button type="button" onClick={() => openChat()} className="btn-outline btn-sm pl-1.5">
              <NurFace uid="get-involved-faq" className="h-7 w-7" /> Ask Nur
            </button>
            <a href={`mailto:${CONTACT.general}`} className="btn-outline btn-sm">
              <Mail className="h-4 w-4" aria-hidden /> Email us
            </a>
            <Link href="/faq" className="btn-outline btn-sm">
              All questions
            </Link>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 break-all text-[0.92rem] text-muted-foreground">{CONTACT.general}</p>
          </Reveal>
        </div>

        <Reveal delay={80} className="lg:col-span-8">
          <ul className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {QA.map((f, i) => {
              const isOpen = open === i;
              const panel = `${uid}-panel-${i}`;
              const button = `${uid}-button-${i}`;
              return (
                <li key={f.q}>
                  <h3>
                    <button
                      id={button}
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={panel}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-[1.2rem] font-semibold tracking-tight text-ink sm:text-[1.25rem]">{f.q}</span>
                      <Plus className={cn("h-5 w-5 shrink-0 text-ink/60 transition duration-300", isOpen && "rotate-45")} aria-hidden />
                    </button>
                  </h3>
                  <div
                    id={panel}
                    inert={!isOpen}
                    className={cn("grid transition-all duration-500", isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0")}
                  >
                    <p className="overflow-hidden pr-10 text-[1rem] leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
