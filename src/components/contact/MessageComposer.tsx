"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { CONTACT, LINKS } from "@/content/site";
import { useCopy } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/** Who each kind of note goes to. Everything is plain email: nothing is sent from this page. */
const TOPICS = [
  { id: "question", label: "A question", subject: "A question", email: CONTACT.general },
  { id: "in-kind", label: "In-kind donation", subject: "In-kind donation", email: CONTACT.general },
  { id: "zakat", label: "Zakat", subject: "Zakat", email: CONTACT.general },
  { id: "fundraising", label: "Fundraising or e-Transfer", subject: "Fundraising", email: CONTACT.fundraising },
  { id: "egypt", label: "Our work in Egypt", subject: "Egypt", email: CONTACT.egypt },
  { id: "camp", label: "Camp Giving or Family Fun Day", subject: "Camp Giving", email: CONTACT.camp },
  { id: "partner", label: "Partnering with us", subject: "Partnership", email: CONTACT.general },
] as const;

type TopicId = (typeof TOPICS)[number]["id"];

const field =
  "mt-2 w-full rounded-2xl bg-paper px-4 text-[1rem] text-ink outline-none ring-1 ring-black/10 transition placeholder:text-ink/35 focus:bg-white focus:ring-2 focus:ring-brand-600/40";

export function MessageComposer() {
  const [topic, setTopic] = useState<TopicId>("question");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);
  const { copied, copy } = useCopy();
  const t = TOPICS.find((x) => x.id === topic) ?? TOPICS[0];

  const href = useMemo(() => {
    const who = name.trim();
    const subject = who ? `${t.subject} · ${who}` : t.subject;
    const body = message.trim() + (who ? `\n\n${who}` : "");
    return `mailto:${t.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [t, name, message]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    window.location.href = href;
    setOpened(true);
  };

  return (
    <form onSubmit={onSubmit} className="card-lux p-6 sm:p-9">
      <fieldset>
        <legend className="eyebrow text-brand-700">What&apos;s it about?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {TOPICS.map((x) => (
            <label
              key={x.id}
              className={cn(
                "cursor-pointer rounded-full px-4 py-2 text-[0.88rem] font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-500",
                topic === x.id ? "bg-ink text-white" : "bg-black/[0.04] text-ink/75 hover:bg-black/[0.08] hover:text-ink",
              )}
            >
              <input
                type="radio"
                name="topic"
                value={x.id}
                checked={topic === x.id}
                onChange={() => {
                  setTopic(x.id);
                  setOpened(false);
                }}
                className="sr-only"
              />
              {x.label}
            </label>
          ))}
        </div>
      </fieldset>

      <p className="mt-5 text-[13px] text-muted-foreground">
        Goes to <span className="font-medium text-ink">{t.email}</span>
        {t.id === "partner" && (
          <>
            {" "}
            · or use our{" "}
            <a
              href={LINKS.partnerForm}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-medium text-ink underline decoration-black/20 underline-offset-4 hover:decoration-black/60"
            >
              partner interest form <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </>
        )}
      </p>

      <div className="mt-8 grid gap-5">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium text-ink">
            Your name <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={cn(field, "h-12")}
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="text-sm font-medium text-ink">
            Your message
          </label>
          <textarea
            id="contact-message"
            rows={6}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setOpened(false);
            }}
            placeholder="How can we help?"
            className={cn(field, "resize-y py-3 leading-relaxed")}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={!message.trim()} className="btn-gold px-6 disabled:pointer-events-none disabled:opacity-50">
          Open in my email app <Send className="h-4 w-4" />
        </button>
        <p className="text-[13px] leading-snug text-muted-foreground">Nothing is sent from this page: your email app opens with your note ready to go.</p>
      </div>

      {opened && (
        <div role="status" className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-brand-50 px-5 py-4 ring-1 ring-brand-100">
          <p className="text-[0.92rem] text-ink/80">
            Didn&apos;t open? Write to <span className="font-medium text-ink">{t.email}</span> directly.
          </p>
          <button type="button" onClick={() => copy(t.email)} className="btn-outline btn-sm">
            {copied === t.email ? <Check className="h-4 w-4 text-brand-600" /> : <Copy className="h-4 w-4" />}
            {copied === t.email ? "Copied" : "Copy address"}
          </button>
        </div>
      )}
    </form>
  );
}
