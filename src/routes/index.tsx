import { createFileRoute } from "@tanstack/react-router";
import { SvgFilters } from "@/components/flowzen/effects";
import { Navbar } from "@/components/flowzen/navbar";
import { Hero } from "@/components/flowzen/hero";
import { Industries, ProblemSolution, Services, SpiralChannels, Workflow, WhyFlowzen } from "@/components/flowzen/sections";
import { Demos } from "@/components/flowzen/demos";
import { Contact, Footer } from "@/components/flowzen/contact";

const title = "Flowzen — AI customer support, order collection & email automation";
const description = "24/7 AI assistants that reply in Bangla, Banglish and English, collect orders into Google Sheets-ready rows, and draft emails you approve. Bangladesh & worldwide.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background">Skip to content</a>
      <SvgFilters />
      <Navbar />
      <main id="main">
        <Hero />
        <ProblemSolution />
        <Services />
        <Workflow />
        <Demos />
        <SpiralChannels />
        <Industries />
        <WhyFlowzen />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
