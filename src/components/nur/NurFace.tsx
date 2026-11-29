"use client";

import { useMemo } from "react";
// drawing.js is pure (no window access), so the static drawing renders on the server too.
import { petMarkup } from "@/lib/nur/pet/drawing.js";

type Look = { fur?: string; eyes?: string; accessory?: string };

/** Nur, still: for avatars, buttons and cards. */
export function NurFace({
  className,
  mood = "neutral",
  look = { accessory: "rg" },
  uid,
  lookX = 0,
  lookY = 0,
}: {
  className?: string;
  mood?: "neutral" | "happy" | "surprised" | "sleepy";
  look?: Look;
  uid: string;
  lookX?: number;
  lookY?: number;
}) {
  const svg = useMemo(
    () =>
      (petMarkup as (o: Record<string, unknown>) => string)({
        uid,
        look,
        face: { mood, lookX, lookY },
        className: "block h-full w-full overflow-visible",
      }),
    [uid, look, mood, lookX, lookY],
  );
  return <span aria-hidden className={className} dangerouslySetInnerHTML={{ __html: svg }} />;
}
