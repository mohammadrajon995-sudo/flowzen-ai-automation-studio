import { ArrowRight, Github, Linkedin, Sparkles, Workflow } from "lucide-react";
import { GooeyButton } from "./effects";

const skills = ["n8n", "AI Agents", "Python", "JavaScript", "PostgreSQL", "REST APIs", "Webhooks"];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_42%,oklch(0.38_0.19_255/0.38),transparent_42%),linear-gradient(135deg,transparent_48%,oklch(0.25_0.12_255/0.24)_48.2%,transparent_68%)]" />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10 opacity-30" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-1/50 bg-background/70 px-4 py-2 text-xs font-semibold tracking-wide text-foreground backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-brand-1 shadow-[0_0_14px_var(--brand-1)]" />
            Founder · AI Automation Engineer
          </p>
          <h1 className="max-w-3xl text-[clamp(3rem,7vw,6.6rem)] font-extrabold leading-[0.91] tracking-[-0.055em]">
            Mohammad Rajon
            <br />
            <span className="text-gradient-brand">& Flowzen</span> Studio
          </h1>
          <p className="mt-7 max-w-2xl text-[clamp(1.2rem,2.4vw,1.8rem)] font-semibold leading-tight text-foreground/90">
            Building smarter business systems with <span className="text-brand-1">AI automation.</span>
          </p>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
            I’m an AI Automation Engineer and the founder of Flowzen Studio. I design practical AI assistants, n8n workflows and connected systems that help businesses handle repetitive work and serve customers better.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <GooeyButton href="#demos">Explore my work <ArrowRight className="h-4 w-4" /></GooeyButton>
            <a href="#founder" className="inline-flex h-14 items-center gap-2 rounded-full border border-foreground/25 px-7 font-semibold transition-colors hover:border-brand-1 hover:bg-brand-1/10">
              <Sparkles className="h-4 w-4 text-brand-1" /> About Rajon
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <a className="inline-flex items-center gap-2 transition-colors hover:text-foreground" href="https://github.com/mohammadrajon995-sudo" target="_blank" rel="noreferrer"><Github className="h-4 w-4" /> GitHub</a>
            <span aria-hidden>·</span>
            <a className="inline-flex items-center gap-2 transition-colors hover:text-foreground" href="https://www.linkedin.com/in/mohammad-rajon-103535451/" target="_blank" rel="noreferrer"><Linkedin className="h-4 w-4" /> LinkedIn</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div aria-hidden className="absolute inset-[8%] rounded-full bg-brand-1/30 blur-[90px]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-brand-1/40 bg-[linear-gradient(145deg,oklch(0.18_0.055_255),oklch(0.11_0.035_255))] p-5 shadow-float md:p-7">
            <div aria-hidden className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-brand-1/30 shadow-[0_0_70px_oklch(0.48_0.2_255/0.35)]" />
            <div aria-hidden className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border border-brand-1/20" />
            <div className="relative flex min-h-[390px] flex-col justify-between md:min-h-[470px]">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-brand-1/40 bg-brand-1/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-1">Personal brand · 01</span>
                <Workflow className="h-5 w-5 text-brand-1" />
              </div>
              <div className="relative mx-auto grid h-56 w-56 place-items-center rounded-full border border-brand-1/50 bg-[radial-gradient(circle,oklch(0.35_0.16_255/0.55),oklch(0.13_0.04_255)_68%)] shadow-[0_0_80px_oklch(0.45_0.2_255/0.35)] md:h-64 md:w-64">
                <div className="absolute inset-3 rounded-full border border-dashed border-brand-1/40" />
                <span className="font-display text-7xl font-extrabold tracking-[-0.08em] text-white md:text-8xl">MR<span className="text-brand-1">.</span></span>
                <span className="absolute -bottom-3 rounded-full border border-brand-1/50 bg-background px-4 py-2 text-xs font-semibold text-foreground">Mohammad Rajon</span>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-1">Founder & Builder</p>
                  <p className="mt-1 text-2xl font-bold text-white">Flowzen Studio</p>
                  <p className="mt-1 text-sm text-white/65">AI Automation & Software</p>
                </div>
                <div className="flex flex-wrap gap-2 sm:max-w-[210px] sm:justify-end">
                  {skills.map((skill) => <span key={skill} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80">{skill}</span>)}
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">A personal brand built around real skills, practical work and honest progress.</p>
        </div>
      </div>
    </section>
  );
}
