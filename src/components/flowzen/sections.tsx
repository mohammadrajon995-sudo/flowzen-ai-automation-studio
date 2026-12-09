import { useEffect, useRef, useState } from "react";
import { Bot, ClipboardList, Database, Inbox, Mail, MessageSquare, Send, Sheet, Sparkles, UserCheck, Zap } from "lucide-react";
import { AsciiField, ParticlePortrait } from "./effects";
import { useInView, useReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

export function SectionHead({ kicker, title, sub, invert }: { kicker: string; title: React.ReactNode; sub?: string; invert?: boolean }) {
  return (
    <div className="mb-14 max-w-3xl">
      <p className={cn("mb-4 font-mono text-xs uppercase tracking-[0.25em]", invert ? "text-ink-muted" : "text-muted-foreground")}>{kicker}</p>
      <h2 className="text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] font-extrabold">{title}</h2>
      {sub && <p className={cn("mt-5 text-lg", invert ? "text-ink-muted" : "text-muted-foreground")}>{sub}</p>}
    </div>
  );
}

export function ProblemSolution() {
  const problems = ["Messages pile up overnight and on Fridays", "Same 10 questions answered 200 times a day", "Orders scattered across screenshots and notebooks", "Email inbox eats your mornings"];
  const fixes = ["Instant replies, any hour, in the customer's language", "Answers from your own FAQ & product sheet", "Every order captured in clean, structured rows", "Draft replies ready — you approve, then send"];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead kicker="01 — The problem" title={<>Growth shouldn't mean <span className="font-serif font-normal italic">more inbox</span>.</>} />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[2rem] border border-dashed border-foreground/25 p-8">
            <p className="mb-6 font-display text-xl font-bold">Today</p>
            <ul className="space-y-4">{problems.map((p) => <li key={p} className="flex gap-3 text-muted-foreground line-through decoration-foreground/30"><span aria-hidden>✕</span>{p}</li>)}</ul>
          </div>
          <div className="rounded-[2rem] bg-ink p-8 text-ink-foreground md:translate-y-8">
            <p className="mb-6 font-display text-xl font-bold">With Flowzen</p>
            <ul className="space-y-4">{fixes.map((p) => <li key={p} className="flex gap-3"><Sparkles aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand-3" />{p}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  {
    n: "01", id: "support", title: "24/7 multilingual AI support", icon: MessageSquare,
    body: "One assistant across Facebook Messenger, WhatsApp, website chat and email, trained on your FAQ or Google Sheets product catalog. Fluent in Bangla, Banglish and English.",
    points: ["Answers prices, stock, delivery & policies", "Hands off to a human when unsure", "Tone matched to your brand"],
    layers: ["Channels: Messenger · WhatsApp · Web · Email", "AI brain: your FAQ + product sheet", "Reply in বাংলা / Banglish / English"],
  },
  {
    n: "02", id: "orders", title: "Automated lead & order collection", icon: ClipboardList,
    body: "The assistant asks for name, phone, address, product and order details in natural conversation — then organizes each record into rows ready for Google Sheets.",
    points: ["Validates phone numbers & addresses", "No more screenshot-hunting", "Ready for your team to confirm"],
    layers: ["Conversation: “2 ta panjabi chai”", "Extraction: name · phone · address · item", "Row → Google Sheets"],
  },
  {
    n: "03", id: "email", title: "AI email assistant & daily summaries", icon: Mail,
    body: "Reply drafts generated for every incoming email — always waiting for your approval, never auto-sent. Plus a daily digest of messages and orders by email or Telegram.",
    points: ["Human approval on every email", "Daily summary at a time you choose", "Flags urgent and unhappy customers"],
    layers: ["Inbox: new customer email", "Draft: written in your voice", "You: approve → send"],
  },
];

function ExplodedStack({ layers, icon: Icon }: { layers: string[]; icon: typeof Bot }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className="group relative h-72 [perspective:1100px]" tabIndex={0} aria-label={layers.join(", ")}>
      <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(52deg)_rotateZ(-22deg)]">
        {layers.map((l, i) => (
          <div
            key={l}
            className={cn(
              "absolute inset-x-12 top-1/2 flex h-24 -translate-y-1/2 items-center gap-3 rounded-2xl border p-4 text-sm font-semibold shadow-float transition-transform duration-700 ease-out",
              i === 0 && "border-border bg-background",
              i === 1 && "border-transparent bg-brand-3 text-foreground",
              i === 2 && "border-transparent bg-ink text-ink-foreground",
            )}
            style={{ transform: `translate3d(0, ${inView ? (1 - i) * 42 : (1 - i) * 6}px, ${inView ? i * 40 : i * 6}px)`, transitionDelay: `${i * 90}ms` }}
          >
            {i === 2 && <Icon className="h-5 w-5 shrink-0" />}
            <span className="[transform:rotateZ(0deg)]">{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-muted/60 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead kicker="02 — Services" title={<>Three automations.<br />Zero extra hires.</>} sub="Each one is configured around your business — your products, prices, policies and voice." />
        <div className="space-y-6">
          {SERVICES.map((s, i) => (
            <article key={s.id} id={`service-${s.id}`} className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-border bg-background p-6 md:grid-cols-2 md:p-10">
              <div className={cn(i % 2 === 1 && "md:order-2")}>
                <p className="font-mono text-sm text-muted-foreground">{s.n}</p>
                <h3 className="mt-2 text-3xl font-extrabold md:text-4xl">{s.title}</h3>
                <p className="mt-4 text-muted-foreground">{s.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">{s.points.map((p) => <li key={p} className="rounded-full border border-border px-3 py-1.5 text-sm">{p}</li>)}</ul>
              </div>
              <ExplodedStack layers={s.layers} icon={s.icon} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { icon: Inbox, t: "Customer writes", d: "Message arrives on any channel, any hour." },
  { icon: Bot, t: "AI understands", d: "Detects language & intent, checks your catalog." },
  { icon: Database, t: "Data organized", d: "Orders and leads structured into rows." },
  { icon: UserCheck, t: "You stay in control", d: "Summaries, approvals and human hand-off." },
];

export function Workflow() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const reduced = useReducedMotion();
  return (
    <section id="how" className="relative overflow-hidden bg-ink py-24 text-ink-foreground">
      <AsciiField className="absolute inset-0 text-[11px] text-ink-foreground/10" rows={40} cols={180} />
      <div className="relative mx-auto max-w-7xl px-5">
        <SectionHead invert kicker="03 — How it works" title={<>From “hello” to <span className="font-serif font-normal italic">handled</span>.</>} sub="Built on workflow automation (n8n-ready) so every step can connect to your real tools when you go live." />
        <div ref={ref} className="relative grid gap-4 md:grid-cols-4">
          <svg aria-hidden className="absolute top-12 left-0 hidden h-2 w-full md:block" preserveAspectRatio="none" viewBox="0 0 100 2">
            <line x1="0" y1="1" x2="100" y2="1" stroke="currentColor" strokeOpacity=".3" strokeWidth=".4" strokeDasharray="2 2" style={{ animation: inView && !reduced ? "flow-dash 1.2s linear infinite" : undefined }} />
          </svg>
          {STEPS.map((s, i) => (
            <button
              type="button"
              key={s.t}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-pressed={active === i}
              className={cn("relative rounded-3xl border p-6 text-left transition-all duration-500", active === i ? "border-ink-foreground/40 bg-ink-foreground/10 md:-translate-y-2" : "border-ink-foreground/10 bg-ink/60")}
              style={{ opacity: inView || reduced ? 1 : 0, transform: inView || reduced ? undefined : "translateY(24px)", transitionDelay: `${i * 120}ms` }}
            >
              <span className={cn("grid h-12 w-12 place-items-center rounded-2xl transition-colors", active === i ? "bg-brand-3 text-foreground" : "bg-ink-foreground/10")}><s.icon className="h-5 w-5" /></span>
              <p className="mt-6 font-mono text-xs text-ink-muted">STEP {i + 1}</p>
              <p className="mt-1 font-display text-xl font-bold">{s.t}</p>
              <p className="mt-2 text-sm text-ink-muted">{s.d}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

const CHANNELS = [
  { icon: MessageSquare, l: "Messenger" }, { icon: Send, l: "WhatsApp" }, { icon: Bot, l: "Website chat" }, { icon: Mail, l: "Email" },
  { icon: Sheet, l: "Google Sheets" }, { icon: Send, l: "Telegram" }, { icon: Zap, l: "n8n workflows" }, { icon: Database, l: "Your CRM" },
];

/** Spiral gallery: channel tiles on an Archimedean spiral that turns with scroll. */
export function SpiralChannels() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [rot, setRot] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const on = () => {
      const r = ref.current?.getBoundingClientRect();
      if (r) setRot((window.innerHeight - r.top) * 0.12);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [reduced]);
  return (
    <section className="overflow-hidden py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2">
        <div>
          <SectionHead kicker="04 — Where it works" title={<>Every channel,<br />one brain.</>} sub="These are the channels and tools Flowzen is designed to connect to. Each integration is set up and tested for your business during onboarding — nothing on this page is connected live." />
        </div>
        <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[520px]">
          <div aria-hidden className="absolute inset-[38%] grid place-items-center rounded-full bg-gradient-brand font-display text-2xl font-extrabold text-primary-foreground shadow-float">AI</div>
          <ul className="absolute inset-0" style={{ transform: `rotate(${rot}deg)` }}>
            {CHANNELS.map((c, i) => {
              const a = i * 0.95 + 0.4;
              const r = 22 + i * 3.4;
              return (
                <li key={c.l} className="absolute" style={{ left: `${50 + Math.cos(a) * r}%`, top: `${50 + Math.sin(a) * r}%`, transform: `translate(-50%,-50%) rotate(${-rot}deg)` }}>
                  <span className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-xs font-semibold whitespace-nowrap shadow-float sm:text-sm">
                    <c.icon className="h-4 w-4" />{c.l}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

const INDUSTRIES = [
  { t: "F-commerce shops", d: "Facebook pages selling clothes, cosmetics & gadgets — answer “dam koto?” instantly and capture COD orders." },
  { t: "E-commerce stores", d: "Website chat that knows your catalog, delivery zones and return policy." },
  { t: "Clinics & salons", d: "Collect appointment requests with name, phone and preferred time." },
  { t: "Real estate", d: "Qualify leads by budget and area before your agent calls back." },
  { t: "Education", d: "Course fees, schedules and admissions questions — in Bangla or English." },
  { t: "Global SMBs", d: "Same stack, any language your customers speak." },
];

/** Image accordion: panels expand on hover, focus or tap. Pattern panels stand in for imagery until the owner adds photos. */
export function Industries() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-muted/60 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead kicker="05 — Who it's for" title={<>Built for businesses that <span className="font-serif font-normal italic">talk</span> a lot.</>} />
        <div className="flex flex-col gap-3 md:h-[440px] md:flex-row">
          {INDUSTRIES.map((x, i) => (
            <button
              type="button"
              key={x.t}
              aria-expanded={open === i}
              onClick={() => setOpen(i)}
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              className={cn(
                "relative overflow-hidden rounded-[1.75rem] p-6 text-left transition-all duration-500 ease-out",
                open === i ? "min-h-64 bg-ink text-ink-foreground md:flex-[4]" : "min-h-20 bg-background md:flex-1",
              )}
            >
              <span aria-hidden className={cn("grain absolute inset-0 transition-opacity", open === i ? "opacity-30" : "opacity-60")} />
              <span aria-hidden className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-gradient-brand opacity-40 blur-2xl" />
              <span className="relative flex h-full flex-col justify-between gap-4">
                <span className="font-mono text-xs opacity-60">0{i + 1}</span>
                <span>
                  <span className={cn("block font-display text-xl font-bold md:whitespace-nowrap", open !== i && "md:[writing-mode:vertical-rl] md:rotate-180")}>{x.t}</span>
                  <span className={cn("mt-3 block max-w-sm text-sm text-ink-muted transition-opacity", open === i ? "opacity-100" : "hidden")}>{x.d}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyFlowzen() {
  const items = [
    ["Local language, for real", "Bangla script, Banglish and English — mixed in one chat, like your customers actually type."],
    ["Humans stay in charge", "Email drafts need your approval. The assistant hands off when it isn't sure."],
    ["Built on open workflows", "n8n-based automations you can inspect, extend and own — no black box."],
    ["Fast, careful launch", "We start with your FAQ and catalog, test with you, then go live channel by channel."],
  ];
  return (
    <section id="why" className="py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative h-[340px] overflow-hidden rounded-[2rem] bg-ink text-ink-foreground md:h-[460px]">
          <ParticlePortrait glyph="FZ" className="text-ink-foreground" />
          <p className="pointer-events-none absolute bottom-5 left-6 font-mono text-xs text-ink-muted">move your cursor ↝</p>
        </div>
        <div>
          <SectionHead kicker="06 — Why Flowzen" title={<>Automation with <span className="font-serif font-normal italic">manners</span>.</>} />
          <dl className="grid gap-6 sm:grid-cols-2">
            {items.map(([t, d]) => (
              <div key={t} className="border-t border-foreground/20 pt-4"><dt className="font-display text-lg font-bold">{t}</dt><dd className="mt-2 text-sm text-muted-foreground">{d}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
