import { buildKnowledge } from "@/content/knowledge";

// Built once at export time: /nur/knowledge.md, the facts Nur answers from.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildKnowledge(), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
