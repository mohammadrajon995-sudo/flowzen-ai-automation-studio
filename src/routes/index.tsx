import { createFileRoute } from "@tanstack/react-router";
import { SvgFilters } from "@/components/flowzen/effects";
import { Navbar } from "@/components/flowzen/navbar";
import { Hero } from "@/components/flowzen/hero";
import { Founder } from "@/components/flowzen/founder";
import { Industries, ProblemSolution, Services, SpiralChannels, Workflow, WhyFlowzen } from "@/components/flowzen/sections";
import { Demos } from "@/components/flowzen/demos";
import { Contact, Footer } from "@/components/flowzen/contact";

const title = "Mohammad Rajon | AI Automation Engineer & Founder of Flowzen Studio";
const description = "Meet Mohammad Rajon, AI Automation Engineer and founder of Flowzen Studio. Practical AI assistants, n8n workflows and business automation for Bangladesh and worldwide.";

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
        <Founder />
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
