import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

/** Shared SVG filters: gooey merge + liquid displacement. Rendered once. */
export function SvgFilters() {
  return (
    <svg aria-hidden className="pointer-events-none absolute h-0 w-0">
      <defs>
        <filter id="fz-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b" />
          <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="g" />
          <feComposite in="SourceGraphic" in2="g" operator="atop" />
        </filter>
        <filter id="fz-liquid">
          <feTurbulence id="fz-liquid-turb" type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="3" />
          <feDisplacementMap id="fz-liquid-disp" in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

/** Liquid distortion text: ripples on hover/focus via an animated displacement filter. */
export function LiquidText({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const raf = useRef(0);
  const ripple = () => {
    if (reduced) return;
    const disp = document.getElementById("fz-liquid-disp");
    const turb = document.getElementById("fz-liquid-turb");
    if (!disp || !turb) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1100);
      const s = Math.sin(p * Math.PI) * 28;
      disp.setAttribute("scale", s.toFixed(1));
      turb.setAttribute("baseFrequency", `${(0.012 + p * 0.01).toFixed(4)} ${(0.03 - p * 0.01).toFixed(4)}`);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  return (
    <span className={cn("inline-block cursor-default", className)} style={{ filter: "url(#fz-liquid)" }} onPointerEnter={ripple} onFocus={ripple}>
      {children}
    </span>
  );
}

/** Venom / gooey button: blobs melt into the pill and chase the pointer. */
export function GooeyButton({ href, children, variant = "solid", onClick }: { href?: string; children: ReactNode; variant?: "solid" | "ink"; onClick?: () => void }) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, on: false });
  const fill = variant === "ink" ? "bg-ink" : "bg-brand-1";
  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, on: true });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, on: false }))}
      className="group relative inline-flex h-14 items-center px-8 font-display text-base font-semibold text-primary-foreground"
    >
      <span aria-hidden className="absolute inset-0" style={{ filter: "url(#fz-goo)" }}>
        <span className={cn("absolute inset-0 rounded-full", fill)} />
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={cn("absolute h-10 w-10 rounded-full transition-all ease-out", fill)}
            style={{
              left: `calc(${pos.on ? pos.x : 50 + (i - 1) * 25}% - 20px)`,
              top: pos.on ? `calc(${pos.y}% - 20px + ${(i - 1) * 22}px)` : "calc(50% - 20px)",
              transitionDuration: `${300 + i * 180}ms`,
              transform: pos.on ? `scale(${1.1 - i * 0.15})` : "scale(0.6)",
            }}
          />
        ))}
      </span>
      <span className="relative flex items-center gap-2">{children}</span>
    </a>
  );
}

/** ASCII animation: a flowing character field rendered into a <pre>, paused off-screen. */
export function AsciiField({ className, rows = 14, cols = 72 }: { className?: string; rows?: number; cols?: number }) {
  const ref = useRef<HTMLPreElement | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chars = " .·:-=+*#%@";
    let t = 0, raf = 0, last = 0, visible = false;
    const draw = () => {
      let out = "";
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const v = Math.sin(x * 0.18 + t) + Math.sin(y * 0.35 - t * 0.7) + Math.sin((x + y) * 0.09 + t * 0.5);
          const i = Math.max(0, Math.min(chars.length - 1, Math.floor(((v + 3) / 6) * chars.length)));
          out += chars[i];
        }
        out += "\n";
      }
      el.textContent = out;
    };
    draw();
    if (reduced) return;
    const loop = (now: number) => {
      if (visible && now - last > 60) { t += 0.12; draw(); last = now; }
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => (visible = e?.isIntersecting ?? false));
    io.observe(el);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [reduced, rows, cols]);
  return <pre ref={ref} aria-hidden className={cn("select-none font-mono leading-[1.1] whitespace-pre", className)} />;
}

/** Particle portrait: particles assemble a glyph and scatter away from the pointer. */
export function ParticlePortrait({ glyph = "FZ", className }: { glyph?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = c.clientWidth, H = c.clientHeight;
    c.width = W * dpr; c.height = H * dpr; ctx.scale(dpr, dpr);
    const color = getComputedStyle(c).color;
    const off = document.createElement("canvas");
    off.width = W; off.height = H;
    const o = off.getContext("2d");
    if (!o) return;
    o.fillStyle = "#000";
    o.font = `800 ${Math.floor(H * 0.78)}px "Bricolage Grotesque", sans-serif`;
    o.textAlign = "center"; o.textBaseline = "middle";
    o.fillText(glyph, W / 2, H / 2 + H * 0.04);
    const data = o.getImageData(0, 0, W, H).data;
    const gap = W < 400 ? 6 : 7;
    const pts: { x: number; y: number; hx: number; hy: number; vx: number; vy: number }[] = [];
    for (let y = 0; y < H; y += gap) for (let x = 0; x < W; x += gap) {
      if ((data[(y * W + x) * 4 + 3] ?? 0) > 128) pts.push({ x: Math.random() * W, y: Math.random() * H, hx: x, hy: y, vx: 0, vy: 0 });
    }
    if (reduced) pts.forEach((p) => { p.x = p.hx; p.y = p.hy; });
    const m = { x: -999, y: -999 };
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; };
    const leave = () => { m.x = -999; m.y = -999; };
    c.addEventListener("pointermove", move); c.addEventListener("pointerleave", leave);
    let raf = 0;
    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = color;
      for (const p of pts) {
        const dx = p.x - m.x, dy = p.y - m.y, d2 = dx * dx + dy * dy;
        if (d2 < 6400) { const f = (6400 - d2) / 6400; p.vx += (dx / Math.sqrt(d2 + 1)) * f * 3; p.vy += (dy / Math.sqrt(d2 + 1)) * f * 3; }
        p.vx += (p.hx - p.x) * 0.04; p.vy += (p.hy - p.y) * 0.04;
        p.vx *= 0.82; p.vy *= 0.82; p.x += p.vx; p.y += p.vy;
        ctx.fillRect(p.x, p.y, gap * 0.55, gap * 0.55);
      }
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    frame();
    return () => { cancelAnimationFrame(raf); c.removeEventListener("pointermove", move); c.removeEventListener("pointerleave", leave); };
  }, [glyph, reduced]);
  return <canvas ref={ref} aria-hidden className={cn("h-full w-full touch-pan-y", className)} />;
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
/** Dither explosion: an ordered-dither (Bayer) shockwave burst. Plays when `trigger` changes. */
export function DitherBurst({ trigger, className }: { trigger: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!trigger || reduced) return;
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const px = 6;
    const W = Math.ceil(c.clientWidth / px), H = Math.ceil(c.clientHeight / px);
    c.width = W; c.height = H;
    const color = getComputedStyle(c).color;
    const start = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = color;
      const cx = W / 2, cy = H / 2, R = Math.hypot(W, H) * 0.6 * p;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const d = Math.hypot(x - cx, y - cy);
        const ring = Math.max(0, 1 - Math.abs(d - R) / (10 + 30 * p));
        const v = ring * (1 - p) + (d < R ? 0.15 * (1 - p) : 0);
        if (v * 16 > (BAYER[(y % 4) * 4 + (x % 4)] ?? 0)) ctx.fillRect(x, y, 1, 1);
      }
      if (p < 1) raf = requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, W, H);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [trigger, reduced]);
  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none h-full w-full [image-rendering:pixelated]", className)} />;
}
