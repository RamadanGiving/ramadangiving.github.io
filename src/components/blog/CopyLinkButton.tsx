"use client";

import { Check, Link2 } from "lucide-react";
import { useCopy } from "@/components/site/primitives";

/** The one interactive bit of the story page: copy its link. */
export function CopyLinkButton({ url, className }: { url: string; className?: string }) {
  const { copied, copy } = useCopy();
  const done = copied === url;
  return (
    <button type="button" onClick={() => copy(url)} className={className} aria-label={done ? "Link copied" : "Copy link"} title={done ? "Link copied" : "Copy link"}>
      {done ? <Check className="h-[18px] w-[18px] text-brand-600" /> : <Link2 className="h-[18px] w-[18px]" />}
      <span className="sr-only" aria-live="polite">
        {done ? "Link copied" : ""}
      </span>
    </button>
  );
}
