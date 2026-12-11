import { createFileRoute } from "@tanstack/react-router";
import { GooeyLink, RevealText, SiteFilters } from "@/components/site/motion";
import { WorkflowViz } from "@/components/site/workflow";
import { BRAND } from "@/components/site/data";

const title = "Flowzen Studio | AI Automation & Software Solutions";
const description = "Flowzen Studio builds AI-powered systems and intelligent automations that help businesses work smarter, respond faster and grow efficiently.";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }] }),
  component: Index,
});

function Index() {
  return (
    <main className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
      <SiteFilters />
      <div>
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{BRAND.name}</p>
        <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1]">
          <RevealText text="Less Manual Work." />
          <br />
          <RevealText text="More Intelligent Business." className="text-orange" delay={0.2} />
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">We build AI-powered systems and intelligent automations that help businesses work smarter, respond faster, and grow efficiently.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <GooeyLink to="/">Start a Project</GooeyLink>
          <a href={`mailto:${BRAND.businessEmail}`} className="inline-flex h-12 items-center rounded-full border border-foreground px-6 text-sm font-semibold">{BRAND.businessEmail}</a>
        </div>
      </div>
      <WorkflowViz />
    </main>
  );
}
