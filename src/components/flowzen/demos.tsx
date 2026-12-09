import { useEffect, useRef, useState } from "react";
import { Bot, Check, Pencil, RotateCcw, Send, Sparkles } from "lucide-react";
import { botReply } from "@/lib/demo-bot";
import { cn } from "@/lib/utils";
import { SectionHead } from "./sections";

const Badge = () => <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Demo · illustrative data</span>;

type Msg = { from: "user" | "bot"; text: string; meta?: string };

function ChatDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi! I'm the demo shop assistant. Ask in English, বাংলা or Banglish 👋" }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement | null>(null);
  useEffect(() => { end.current?.parentElement?.scrollTo({ top: 99999, behavior: "smooth" }); }, [msgs, typing]);
  const send = (text: string) => {
    const t = text.trim().slice(0, 300);
    if (!t || typing) return;
    setMsgs((m) => [...m, { from: "user", text: t }]);
    setInput("");
    setTyping(true);
    const r = botReply(t);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: r.text, meta: `${r.lang === "bn" ? "Bangla" : r.lang === "banglish" ? "Banglish" : "English"} · ${r.intent}` }]);
      setTyping(false);
    }, 700);
  };
  return (
    <div className="flex h-[520px] flex-col rounded-[2rem] border border-border bg-background">
      <div className="flex items-center justify-between border-b border-border p-5">
        <p className="flex items-center gap-2 font-display font-bold"><Bot className="h-5 w-5" /> Support chat</p><Badge />
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-5" aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={cn("max-w-[85%]", m.from === "user" ? "ml-auto" : "")}>
            <p className={cn("rounded-2xl px-4 py-2.5 text-sm", m.from === "user" ? "rounded-br-sm bg-foreground text-background" : "rounded-bl-sm bg-muted")}>{m.text}</p>
            {m.meta && <p className="mt-1 font-mono text-[10px] text-muted-foreground">detected: {m.meta}</p>}
          </div>
        ))}
        {typing && <p className="w-16 rounded-2xl bg-muted px-4 py-2.5 text-sm"><span className="animate-pulse">•••</span></p>}
        <div ref={end} />
      </div>
      <div className="flex flex-wrap gap-2 px-5 pb-3">
        {["Dam koto?", "ডেলিভারি কবে?", "How do I order?"].map((q) => (
          <button type="button" key={q} onClick={() => send(q)} className="rounded-full border border-border px-3 py-1 text-xs hover:bg-muted">{q}</button>
        ))}
      </div>
      <form className="flex gap-2 border-t border-border p-4" onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <label htmlFor="chat-in" className="sr-only">Message</label>
        <input id="chat-in" value={input} maxLength={300} onChange={(e) => setInput(e.target.value)} placeholder="Type a message…" className="min-w-0 flex-1 rounded-full border border-input bg-background px-4 text-sm" />
        <button type="submit" aria-label="Send" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-foreground text-background"><Send className="h-4 w-4" /></button>
      </form>
    </div>
  );
}

const PRODUCTS = ["Cotton Panjabi — ৳1,450", "Silk Saree — ৳3,200", "Leather Wallet — ৳890"];
type Order = { name: string; phone: string; address: string; product: string; qty: string };
const FIELDS: { key: keyof Order; q: string; validate: (v: string) => string | null }[] = [
  { key: "product", q: "Which product would you like?", validate: (v) => (v.length < 2 ? "Pick or type a product" : null) },
  { key: "qty", q: "How many?", validate: (v) => (/^\d{1,2}$/.test(v) && Number(v) > 0 ? null : "Enter a number 1–99") },
  { key: "name", q: "Your name, please?", validate: (v) => (v.length < 2 ? "Name looks too short" : null) },
  { key: "phone", q: "Phone number? (e.g. 01712345678)", validate: (v) => (/^(\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, "")) || /^\+\d{8,15}$/.test(v.replace(/[\s-]/g, "")) ? null : "Enter a valid BD (01XXXXXXXXX) or international number") },
  { key: "address", q: "Delivery address?", validate: (v) => (v.length < 6 ? "Please add a fuller address" : null) },
];

function OrderDemo() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Partial<Order>>({});
  const [val, setVal] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [rows, setRows] = useState<(Order & { id: number })[]>([{ id: 1041, name: "Rahim U.", phone: "01711-000000", address: "Mirpur 10, Dhaka", product: "Silk Saree", qty: "1" }]);
  const field = FIELDS[step];
  const submit = (raw: string) => {
    if (!field) return;
    const v = raw.trim().slice(0, 120);
    const e = field.validate(v);
    if (e) return setErr(e);
    setErr(null);
    const next = { ...draft, [field.key]: v };
    setVal("");
    if (step === FIELDS.length - 1) {
      const o = next as Order;
      setRows((r) => [...r, { ...o, product: o.product.split(" — ")[0] ?? o.product, id: (r[r.length - 1]?.id ?? 1040) + 1 }]);
      setDraft({});
      setStep(FIELDS.length);
    } else { setDraft(next); setStep(step + 1); }
  };
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr]">
      <div className="flex flex-col rounded-[2rem] border border-border bg-background p-5">
        <div className="mb-4 flex items-center justify-between"><p className="font-display font-bold">Order assistant</p><Badge /></div>
        <ol className="mb-4 flex gap-1" aria-label="Progress">{FIELDS.map((f, i) => <li key={f.key} className={cn("h-1.5 flex-1 rounded-full", i < step ? "bg-foreground" : "bg-muted")} />)}</ol>
        {field ? (
          <form className="flex flex-1 flex-col" onSubmit={(e) => { e.preventDefault(); submit(val); }}>
            <label htmlFor="order-in" className="rounded-2xl rounded-bl-sm bg-muted px-4 py-3 text-sm">{field.q}</label>
            {field.key === "product" && (
              <div className="mt-3 flex flex-wrap gap-2">{PRODUCTS.map((p) => <button type="button" key={p} onClick={() => submit(p)} className="rounded-full border border-border px-3 py-1.5 text-xs hover:bg-muted">{p}</button>)}</div>
            )}
            <div className="mt-auto pt-6">
              <div className="flex gap-2">
                <input id="order-in" value={val} onChange={(e) => setVal(e.target.value)} aria-invalid={!!err} aria-describedby="order-err" className="min-w-0 flex-1 rounded-full border border-input bg-background px-4 py-2.5 text-sm" placeholder="Type your answer…" />
                <button type="submit" className="rounded-full bg-foreground px-5 text-sm font-semibold text-background">Next</button>
              </div>
              <p id="order-err" className="mt-2 min-h-5 text-xs text-destructive">{err}</p>
            </div>
          </form>
        ) : (
          <div className="flex flex-1 flex-col items-start justify-center gap-4">
            <p className="flex items-center gap-2 font-display text-xl font-bold"><Check className="h-5 w-5" /> Order captured!</p>
            <p className="text-sm text-muted-foreground">In a live setup this row would be appended to your Google Sheet for the team to confirm.</p>
            <button type="button" onClick={() => setStep(0)} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm"><RotateCcw className="h-4 w-4" /> Take another order</button>
          </div>
        )}
      </div>
      <div className="overflow-hidden rounded-[2rem] border border-border bg-background">
        <p className="border-b border-border px-5 py-4 font-mono text-xs text-muted-foreground">orders_sheet (preview) · {rows.length} rows</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted font-mono text-xs uppercase text-muted-foreground"><tr>{["#", "Name", "Phone", "Address", "Product", "Qty", "Status"].map((h) => <th key={h} className="px-4 py-3 font-medium whitespace-nowrap">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id} className={cn("border-t border-border", i === rows.length - 1 && rows.length > 1 && "bg-brand-4/60")}>
                  <td className="px-4 py-3 font-mono">{r.id}</td><td className="px-4 py-3 whitespace-nowrap">{r.name}</td><td className="px-4 py-3 font-mono whitespace-nowrap">{r.phone}</td>
                  <td className="max-w-40 truncate px-4 py-3">{r.address}</td><td className="px-4 py-3 whitespace-nowrap">{r.product}</td><td className="px-4 py-3">{r.qty}</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-muted px-2 py-0.5 text-xs whitespace-nowrap">To confirm</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const EMAILS = [
  { from: "Nadia (demo)", subject: "Wholesale price for 50 pieces?", body: "Hello, I run a boutique in Chattogram. Could you share wholesale pricing for 50 cotton panjabis and the delivery time?", draft: "Hi Nadia,\n\nThank you for reaching out! For 50 cotton panjabis we can offer a wholesale rate — I'll confirm the exact price per piece after checking current stock. Delivery to Chattogram usually takes 3–5 working days.\n\nCould you share your preferred sizes and colours?\n\nBest regards,\n[Your name]" },
  { from: "James (demo)", subject: "Order arrived damaged", body: "My order #1032 arrived with a torn package and the wallet is scratched. What can you do?", draft: "Hi James,\n\nI'm really sorry your order #1032 arrived damaged. We'd like to make this right — could you reply with a photo of the item? Once received, we'll arrange a free replacement or a full refund, whichever you prefer.\n\nApologies again,\n[Your name]" },
];

function EmailDemo() {
  const [sel, setSel] = useState(0);
  const [shown, setShown] = useState("");
  const [state, setState] = useState<"idle" | "writing" | "review" | "approved">("idle");
  const [edit, setEdit] = useState(false);
  const email = EMAILS[sel] ?? EMAILS[0]!;
  useEffect(() => { setShown(""); setState("idle"); setEdit(false); }, [sel]);
  useEffect(() => {
    if (state !== "writing") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setShown(email.draft); setState("review"); return; }
    let i = 0;
    const id = window.setInterval(() => {
      i += 4; setShown(email.draft.slice(0, i));
      if (i >= email.draft.length) { window.clearInterval(id); setState("review"); }
    }, 16);
    return () => window.clearInterval(id);
  }, [state, email.draft]);
  return (
    <div className="grid gap-4 lg:grid-cols-[0.8fr_1.4fr]">
      <ul className="flex flex-col gap-2 rounded-[2rem] border border-border bg-background p-3">
        <li className="flex items-center justify-between px-3 pt-2 pb-1"><span className="font-display font-bold">Inbox</span><Badge /></li>
        {EMAILS.map((e, i) => (
          <li key={e.subject}>
            <button type="button" onClick={() => setSel(i)} aria-pressed={sel === i} className={cn("w-full rounded-2xl p-4 text-left transition-colors", sel === i ? "bg-muted" : "hover:bg-muted/60")}>
              <p className="text-sm font-semibold">{e.from}</p><p className="truncate text-sm text-muted-foreground">{e.subject}</p>
            </button>
          </li>
        ))}
      </ul>
      <div className="rounded-[2rem] border border-border bg-background p-6">
        <p className="font-display text-lg font-bold">{email.subject}</p>
        <p className="mt-2 text-sm text-muted-foreground">{email.body}</p>
        <div className="mt-6 rounded-2xl border border-dashed border-foreground/25 p-4">
          <p className="mb-2 flex items-center gap-2 font-mono text-xs text-muted-foreground"><Sparkles className="h-3.5 w-3.5" /> AI DRAFT · requires your approval · never auto-sent</p>
          {state === "idle" ? (
            <button type="button" onClick={() => setState("writing")} className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background">Generate draft</button>
          ) : edit ? (
            <><label htmlFor="draft-edit" className="sr-only">Edit draft</label><textarea id="draft-edit" value={shown} onChange={(e) => setShown(e.target.value)} rows={9} className="w-full rounded-xl border border-input bg-background p-3 text-sm" /></>
          ) : (
            <p className="min-h-40 text-sm whitespace-pre-wrap">{shown}{state === "writing" && <span className="animate-[blink_1s_infinite]">▍</span>}</p>
          )}
        </div>
        {(state === "review" || state === "approved") && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {state === "review" ? (
              <>
                <button type="button" onClick={() => { setState("approved"); setEdit(false); }} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background"><Check className="h-4 w-4" /> Approve</button>
                <button type="button" onClick={() => setEdit((x) => !x)} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm"><Pencil className="h-4 w-4" /> {edit ? "Done editing" : "Edit"}</button>
                <button type="button" onClick={() => setState("writing")} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm"><RotateCcw className="h-4 w-4" /> Regenerate</button>
              </>
            ) : (
              <p role="status" className="text-sm font-medium">✓ Approved by you. In a live setup, it's sent only after this click — this demo sends nothing.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const TABS = [
  { id: "chat", label: "AI support chat", C: ChatDemo },
  { id: "order", label: "Order collection", C: OrderDemo },
  { id: "email", label: "Email drafts", C: EmailDemo },
] as const;

export function Demos() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("chat");
  const Active = TABS.find((t) => t.id === tab)?.C ?? ChatDemo;
  return (
    <section id="demos" className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead kicker="Live demos" title={<>Don't take our word.<br /><span className="font-serif font-normal italic">Poke it.</span></>} sub="These sandboxes run entirely in your browser with sample data. They show how the real assistants behave — no message leaves this page." />
        <div role="tablist" aria-label="Demos" className="mb-6 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button key={t.id} role="tab" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls="demo-panel" onClick={() => setTab(t.id)} className={cn("rounded-full px-5 py-2.5 text-sm font-semibold transition-colors", tab === t.id ? "bg-foreground text-background" : "border border-border hover:bg-muted")}>
              {t.label}
            </button>
          ))}
        </div>
        <div id="demo-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}><Active /></div>
      </div>
    </section>
  );
}
