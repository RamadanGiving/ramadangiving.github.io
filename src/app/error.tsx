"use client";

import Link from "next/link";
import { useEffect } from "react";
import { NurFace } from "@/components/nur/NurFace";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <section className="paper flex min-h-[80vh] items-center">
      <div className="container py-36 text-center">
        <NurFace uid="error" mood="surprised" className="mx-auto block h-24 w-24" />
        <p className="eyebrow mt-8 text-brand-700">Something went wrong</p>
        <h1 className="display-md mt-4 text-ink">
          That wasn&apos;t supposed to <span className="serif-accent text-brand-700">happen.</span>
        </h1>
        <p className="lede mx-auto mt-5 max-w-lg text-muted-foreground">
          Try again, and if it keeps happening, let us know at givingramadan@gmail.com.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn-ink">
            Try again
          </button>
          <Link href="/" className="btn-outline">
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
