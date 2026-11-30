import { NurFace } from "@/components/nur/NurFace";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4" aria-busy="true" aria-live="polite">
      <NurFace uid="loading" mood="happy" className="block h-16 w-16 animate-float" />
      <p className="eyebrow text-muted-foreground">Loading</p>
    </div>
  );
}
