"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** /2026 now lives inside the year-by-year Impact page. */
export default function Year2026Moved() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/impact#y2026");
  }, [router]);
  return (
    <section className="container py-40 text-center">
      <p className="text-muted-foreground">
        2026 now lives on our{" "}
        <Link href="/impact#y2026" className="font-medium text-brand-700 underline underline-offset-4">
          Impact, year by year
        </Link>{" "}
        page.
      </p>
    </section>
  );
}
