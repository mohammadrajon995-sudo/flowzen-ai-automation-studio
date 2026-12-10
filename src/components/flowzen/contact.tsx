import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Loader2, Mail } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { DitherBurst, GooeyButton } from "./effects";
import { Logo, NAV } from "./navbar";
import { SectionHead } from "./sections";
import { cn } from "@/lib/utils";

const empty: ContactInput = { name: "", email: "", phone: "", business: "", service: "support", message: "" };
type Errors = Partial<Record<keyof ContactInput, string>>;

export function Contact() {
  const [form, setForm] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [burst, setBurst] = useState(0);
  const [sent, setSent] = useState(false);
  const m = useMutation({
    mutationFn: async (data: ContactInput) => {
      const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; fields?: Errors } | null;
      if (!res.ok || !body?.ok) {
        if (body?.fields) setErrors(body.fields);
        throw new Error(body?.error ?? "Something went wrong. Please try again.");
      }
      return body;
    },
  });
  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = contactSchema.safeParse(form);
    if (!p.success) {
      const errs: Errors = {};
      for (const i of p.error.issues) { const k = i.path[0] as keyof ContactInput; errs[k] ??= i.message; }
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(false);
    m.mutate(p.data, {
      onSuccess: () => { setSent(true); setForm(empty); setBurst((b) => b + 1); },
    });
  };
  const field = "w-full rounded-2xl border border-ink-foreground/20 bg-ink-foreground/5 px-4 py-3 text-ink-foreground placeholder:text-ink-muted";
  const Err = ({ k }: { k: keyof ContactInput }) => (errors[k] ? <p id={`err-${k}`} className="mt-1.5 text-xs text-destructive">{errors[k]}</p> : null);
  const aria = (k: keyof ContactInput) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `err-${k}` : undefined });
  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-24 text-ink-foreground">
      <DitherBurst trigger={burst} className="absolute inset-0 text-brand-3" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHead invert kicker="Let's talk" title={<>Get a free <span className="font-serif font-normal italic">automation audit</span>.</>} sub="Tell us how customers reach you today. We'll map what can be automated and what should stay human — no obligation." />
          <ul className="space-y-2 text-sm text-ink-muted"><li>→ Reply within 1 business day</li><li>→ English or বাংলা, your choice</li><li>→ Bangladesh & international clients</li></ul>
          <div className="mt-7">
            <p className="text-xs uppercase tracking-widest text-ink-muted">Prefer email?</p>
            <a href="mailto:rajonfrelancer@gmail.com" className="mt-2 inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 px-4 py-2.5 text-sm text-ink-foreground transition-colors hover:bg-ink-foreground/10">
              <Mail className="h-4 w-4" aria-hidden="true" /> rajonfrelancer@gmail.com
            </a>
          </div>
        </div>
        <form noValidate onSubmit={onSubmit} className="grid gap-4 rounded-[2rem] border border-ink-foreground/15 bg-ink/70 p-6 backdrop-blur md:grid-cols-2 md:p-8">
          <div><label htmlFor="c-name" className="mb-1.5 block text-sm">Name *</label><input id="c-name" maxLength={100} value={form.name} onChange={set("name")} className={field} {...aria("name")} /><Err k="name" /></div>
          <div><label htmlFor="c-email" className="mb-1.5 block text-sm">Email *</label><input id="c-email" type="email" maxLength={255} value={form.email} onChange={set("email")} className={field} {...aria("email")} /><Err k="email" /></div>
          <div><label htmlFor="c-phone" className="mb-1.5 block text-sm">Phone / WhatsApp</label><input id="c-phone" maxLength={20} value={form.phone} onChange={set("phone")} className={field} {...aria("phone")} /><Err k="phone" /></div>
          <div><label htmlFor="c-biz" className="mb-1.5 block text-sm">Business name</label><input id="c-biz" maxLength={120} value={form.business} onChange={set("business")} className={field} /></div>
          <div className="md:col-span-2"><label htmlFor="c-svc" className="mb-1.5 block text-sm">Interested in</label>
            <select id="c-svc" value={form.service} onChange={set("service")} className={cn(field, "appearance-none [color-scheme:dark]")}>
              <option value="support" className="bg-ink text-ink-foreground">24/7 AI customer support</option><option value="orders" className="bg-ink text-ink-foreground">Lead & order collection</option><option value="email" className="bg-ink text-ink-foreground">AI email assistant & summaries</option><option value="not-sure" className="bg-ink text-ink-foreground">Not sure yet</option>
            </select></div>
          <div className="md:col-span-2"><label htmlFor="c-msg" className="mb-1.5 block text-sm">What do you want to automate? *</label><textarea id="c-msg" rows={4} maxLength={1500} value={form.message} onChange={set("message")} className={field} {...aria("message")} /><Err k="message" /></div>
          <div className="flex flex-wrap items-center gap-4 md:col-span-2">
            <button type="submit" disabled={m.isPending} className="inline-flex h-13 items-center gap-2 rounded-full bg-ink-foreground px-7 py-3.5 font-semibold text-ink disabled:opacity-60">
              {m.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />} Request my audit
            </button>
            <div role="status" aria-live="polite" className="text-sm">
              {sent && "Thanks! We received your request."}
              {m.isError && <span className="text-destructive">{m.error.message}</span>}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">AI automation for businesses in Bangladesh and worldwide. Demos on this site use illustrative data; integrations are configured per client.</p>
          <div className="mt-6"><GooeyButton href="#contact" variant="ink">Start a project</GooeyButton></div>
        </div>
        <nav aria-label="Footer"><p className="mb-3 font-display font-bold">Explore</p><ul className="space-y-2 text-sm text-muted-foreground">{NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-foreground">{n.label}</a></li>)}</ul></nav>
        <div><p className="mb-3 font-display font-bold">Contact</p><ul className="space-y-2 text-sm text-muted-foreground"><li>rajonfrelancer@gmail.com</li><li>Dhaka, Bangladesh</li></ul></div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-5 text-xs text-muted-foreground">© {new Date().getFullYear()} Flowzen. All rights reserved.</p>
    </footer>
  );
}
