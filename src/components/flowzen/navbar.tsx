import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const NAV = [
  { href: "#founder", label: "About Rajon" },
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#demos", label: "Live demos" },
  { href: "#why", label: "Why Flowzen" },
];

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight">
      <span aria-hidden className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-brand text-sm text-primary-foreground">F</span>
      Flowzen
    </a>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all", scrolled || open ? "border-b border-border bg-background/80 backdrop-blur-xl" : "bg-transparent")}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Logo />
        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          {NAV.map((n) => (
            <li key={n.href}><a className="text-muted-foreground transition-colors hover:text-foreground" href={n.href}>{n.label}</a></li>
          ))}
        </ul>
        <a href="#contact" className="hidden rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 md:inline-flex">
          Book a free audit
        </a>
        <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background px-5 pb-6 md:hidden">
          <ul className="flex flex-col py-2">
            {NAV.map((n) => (
              <li key={n.href}><a onClick={() => setOpen(false)} className="block py-3 font-display text-2xl font-bold" href={n.href}>{n.label}</a></li>
            ))}
          </ul>
          <a onClick={() => setOpen(false)} href="#contact" className="block rounded-full bg-foreground py-3 text-center font-semibold text-background">Book a free audit</a>
        </div>
      )}
    </header>
  );
}
