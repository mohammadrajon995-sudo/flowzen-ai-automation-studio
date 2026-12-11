import { ArrowUpRight, Github, Linkedin, Workflow } from "lucide-react";
import { SectionHead } from "./sections";

const focus = [
  "AI agents & customer support automation",
  "n8n workflows, APIs & integrations",
  "Lead, order and business process automation",
];

export function Founder() {
  return (
    <section id="founder" className="py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute -inset-5 rounded-[2.5rem] bg-gradient-brand opacity-20 blur-2xl" />
          <div className="relative flex aspect-[4/5] items-end overflow-hidden rounded-[2rem] border border-border bg-muted p-7 shadow-float">
            <div className="absolute inset-0 grain opacity-50" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground">Founder · Flowzen Studio</p>
              <p className="mt-2 font-display text-6xl font-extrabold tracking-tight">MR<span className="text-gradient-brand">.</span></p>
              <p className="mt-2 text-sm text-muted-foreground">Founder portrait will be added here.</p>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">Mohammad Rajon · Bangladesh</p>
        </div>

        <div>
          <SectionHead
            kicker="The person behind the work"
            title={<>Hi, I'm <span className="font-serif font-normal italic">Mohammad Rajon.</span></>}
            sub="I build practical AI automation and software systems that help businesses spend less time on repetitive work and more time serving customers."
          />
          <p className="max-w-2xl text-muted-foreground">
            I'm an AI Automation Engineer focused on turning everyday business problems into useful workflows — from customer conversations and lead capture to order handling and connected business tools. I share what I'm learning, what I'm building, and the lessons behind the work.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {focus.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl border border-border bg-background p-4 text-sm font-medium">
                <Workflow className="mt-0.5 h-4 w-4 shrink-0 text-brand-1" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5">
              Work with Flowzen <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="https://github.com/mohammadrajon995-sudo" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-muted">
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/mohammad-rajon-103535451/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-muted">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
