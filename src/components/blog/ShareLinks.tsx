import { Facebook, Mail, Twitter } from "lucide-react";
import { cn } from "@/lib/utils";
import { CopyLinkButton } from "./CopyLinkButton";

const ROUND =
  "grid h-11 w-11 place-items-center rounded-full bg-white text-ink/70 ring-1 ring-black/10 transition duration-300 hover:-translate-y-0.5 hover:text-ink hover:ring-black/25";

/** X, Facebook and email, as the story page always offered, plus copy-link. */
export function ShareLinks({ title, url, className }: { title: string; url: string; className?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow text-[0.64rem] text-muted-foreground">Share this story</p>
      <div className="mt-4 flex flex-wrap gap-2 lg:flex-col">
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X (Twitter)"
          className={ROUND}
        >
          <Twitter className="h-[18px] w-[18px]" />
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
          className={ROUND}
        >
          <Facebook className="h-[18px] w-[18px]" />
        </a>
        <a
          href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Check out this article: ${url}`)}`}
          aria-label="Share by email"
          className={ROUND}
        >
          <Mail className="h-[18px] w-[18px]" />
        </a>
        <CopyLinkButton url={url} className={cn(ROUND, "cursor-pointer")} />
      </div>
    </div>
  );
}
