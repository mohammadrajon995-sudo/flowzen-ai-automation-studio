import { useRef, useState } from "react";
import { ArrowRight, Bot, CheckCheck, MessageCircle, Moon, PhoneMissed } from "lucide-react";
import { GooeyButton, LiquidText } from "./effects";
import { useFinePointer, useReducedMotion } from "@/hooks/use-motion";

const chaos = [
  { t: "Apu dam koto?? 🙏", s: "Messenger · 2h unanswered", r: "-rotate-3" },
  { t: "Order dite chai, kivabe?", s: "WhatsApp · 5h unanswered", r: "rotate-2" },
  { t: "Is COD available outside Dhaka?", s: "Website · seen, no reply", r: "-rotate-1" },
  { t: "হ্যালো? কেউ আছেন?", s: "Messenger · 11:48 PM", r: "rotate-3" },
];
const calm = [
  { t: "Price shared · order started", s: "Messenger · replied in 4s" },
  { t: "Order #1042 logged to sheet", s: "WhatsApp · replied in 6s" },
  { t: "COD confirmed, ৳130 delivery", s: "Website · replied in 3s" },
  { t: "উত্তর দেওয়া হয়েছে (বাংলা)", s: "Messenger · 11:48 PM" },
];

export function Hero() {
  const [split, setSplit] = useState(52);
  const box = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const dragging = useRef(false);
  const setFromX = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setSplit(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 md:pt-36">
      <div aria-hidden className="grain absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div aria-hidden className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-brand-3/40 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-brand-1" /> AI automation · Dhaka → worldwide
          </p>
          <h1 className="text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.9] font-extrabold">
            Your business,
            <br />
            <span className="font-serif text-[1.08em] font-normal italic tracking-normal">replying</span>{" "}
            <LiquidText className="text-gradient-brand">at 3&nbsp;AM.</LiquidText>
          </h1>
          <p className="mt-7 max-w-xl text-lg text-muted-foreground">
            Flowzen builds AI assistants that answer customers in Bangla, Banglish and English, collect orders into tidy sheets, and draft your emails — while you sleep.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <GooeyButton href="#contact">Book a free audit <ArrowRight className="h-4 w-4" /></GooeyButton>
            <a href="#demos" className="inline-flex h-14 items-center rounded-full border border-foreground/20 px-7 font-semibold transition-colors hover:bg-foreground hover:text-background">Try the live demos</a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
            {[["24/7", "always on"], ["3", "languages"], ["0", "auto-sent emails"]].map(([a, b]) => (
              <div key={b}><dt className="sr-only">{b}</dt><dd className="font-display text-3xl font-extrabold">{a}</dd><dd className="text-xs text-muted-foreground">{b}</dd></div>
            ))}
          </dl>
        </div>

        {/* Before/After + 3D parallax */}
        <div
          className="[perspective:1400px]"
          onPointerMove={(e) => {
            if (!fine || reduced) return;
            const r = e.currentTarget.getBoundingClientRect();
            setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -8, y: ((e.clientX - r.left) / r.width - 0.5) * 10 });
          }}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        >
          <div className="relative transition-transform duration-300 ease-out [transform-style:preserve-3d]" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
            <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-brand opacity-30 blur-2xl" style={{ transform: "translateZ(-80px)" }} />
            <div
              ref={box}
              className="relative h-[460px] touch-none overflow-hidden rounded-[2rem] border border-border shadow-float select-none"
              onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); setFromX(e.clientX); }}
              onPointerMove={(e) => dragging.current && setFromX(e.clientX)}
              onPointerUp={() => (dragging.current = false)}
            >
              {/* AFTER (base) */}
              <div className="absolute inset-0 bg-ink p-6 text-ink-foreground">
                <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-widest text-ink-muted">
                  <span className="flex items-center gap-2"><Bot className="h-4 w-4" /> With Flowzen</span><span>all caught up</span>
                </div>
                <ul className="ml-auto flex w-[85%] flex-col gap-3">
                  {calm.map((c) => (
                    <li key={c.t} className="flex items-center gap-3 rounded-2xl bg-ink-foreground/10 p-4 backdrop-blur" style={{ transform: "translateZ(30px)" }}>
                      <CheckCheck className="h-5 w-5 shrink-0 text-brand-3" />
                      <div className="min-w-0"><p className="truncate font-medium">{c.t}</p><p className="text-xs text-ink-muted">{c.s}</p></div>
                    </li>
                  ))}
                </ul>
              </div>
              {/* BEFORE (clipped) */}
              <div className="absolute inset-0 bg-muted p-6" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
                <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                  <span className="flex items-center gap-2"><PhoneMissed className="h-4 w-4" /> Without</span><span>37 unread</span>
                </div>
                <ul className="flex w-[85%] flex-col gap-3">
                  {chaos.map((c) => (
                    <li key={c.t} className={`flex items-center gap-3 rounded-2xl border border-border bg-background p-4 ${c.r}`}>
                      <MessageCircle className="h-5 w-5 shrink-0 text-muted-foreground" />
                      <div className="min-w-0"><p className="truncate font-medium">{c.t}</p><p className="text-xs text-destructive">{c.s}</p></div>
                    </li>
                  ))}
                </ul>
                <p className="absolute bottom-6 left-6 flex items-center gap-2 text-sm text-muted-foreground"><Moon className="h-4 w-4" /> Customers leave when nobody answers.</p>
              </div>
              {/* handle */}
              <div aria-hidden className="absolute inset-y-0 w-0.5 bg-background" style={{ left: `${split}%` }}>
                <span className="absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-background font-mono text-xs font-bold text-foreground shadow-float">⟷</span>
              </div>
              <label className="sr-only" htmlFor="hero-compare">Compare before and after Flowzen</label>
              <input id="hero-compare" type="range" min={4} max={96} value={Math.round(split)} onChange={(e) => setSplit(Number(e.target.value))} className="peer absolute bottom-0 left-0 h-1 w-full opacity-0 focus:opacity-100" />
            </div>
            <p className="mt-4 text-center text-xs text-muted-foreground">Drag to compare · illustrative example</p>
          </div>
        </div>
      </div>
    </section>
  );
}
