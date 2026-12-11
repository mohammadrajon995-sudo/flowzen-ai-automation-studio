import { useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SiteRoute = "/" | "/services" | "/solutions" | "/about" | "/contact";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/** Word-by-word typography reveal. */
export function RevealText({ text, className, as: Tag = "span", delay = 0 }: { text: string; className?: string; as?: "span" | "h1" | "h2"; delay?: number }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span className="inline-block" initial={reduce ? false : { y: "105%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}>
            {w}{i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Parallax({ children, offset = 40, className }: { children: ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [offset, -offset]);
  return <motion.div ref={ref} style={{ y }} className={className}>{children}</motion.div>;
}

/** CTA with a gooey blob that swells on hover (shared #fz-goo filter lives in SiteFilters). */
export function GooeyLink({ to, children, variant = "orange", className }: { to: SiteRoute; children: ReactNode; variant?: "orange" | "dark" | "outline"; className?: string }) {
  const base = variant === "orange" ? "bg-orange text-foreground" : variant === "dark" ? "bg-foreground text-background" : "border border-foreground text-foreground";
  const blob = variant === "orange" ? "bg-orange-hover" : variant === "dark" ? "bg-orange" : "bg-foreground";
  return (
    <Link to={to as "/"} className={cn("group relative isolate inline-flex h-12 items-center gap-2 overflow-hidden rounded-full px-6 text-sm font-semibold transition-colors", base, variant === "outline" && "hover:text-background", variant === "dark" && "hover:text-foreground", className)}>
      <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 [filter:url(#fz-goo)]">
        <span className={cn("absolute -bottom-6 left-1/4 h-8 w-8 rounded-full transition-transform duration-500 group-hover:scale-[7]", blob)} />
        <span className={cn("absolute -bottom-6 right-1/4 h-8 w-8 rounded-full transition-transform delay-75 duration-500 group-hover:scale-[7]", blob)} />
      </span>
      {children}
    </Link>
  );
}

export function SiteFilters() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <filter id="fz-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" /><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" /></filter>
    </svg>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground", className)}><span className="h-px w-8 bg-orange" />{children}</p>;
}

export function AccordionItem({ title, children, defaultOpen = false, index }: { title: ReactNode; children: ReactNode; defaultOpen?: boolean; index?: string }) {
  const [open, setOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();
  return (
    <div className="border-b border-border">
      <h3 className="font-sans">
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="group flex w-full items-center gap-5 py-6 text-left">
          {index && <span className="font-display text-sm text-orange">{index}</span>}
          <span className="flex-1 font-display text-lg font-semibold tracking-tight md:text-xl">{title}</span>
          <ChevronDown className={cn("h-5 w-5 shrink-0 transition-transform", open && "rotate-180 text-orange")} aria-hidden />
        </button>
      </h3>
      <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.35 }} className="overflow-hidden" hidden={!open && reduce ? true : undefined}>
        <div className="pb-6 text-muted-foreground">{children}</div>
      </motion.div>
    </div>
  );
}
