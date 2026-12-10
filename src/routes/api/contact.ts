import { createFileRoute } from "@tanstack/react-router";
import { contactSchema } from "@/lib/contact";

const SERVICE_LABELS: Record<string, string> = {
  support: "24/7 AI customer support",
  orders: "Lead & order collection",
  email: "AI email assistant & summaries",
  "not-sure": "Not sure yet",
};

// Name of the header your n8n Header Auth credential expects.
const AUTH_HEADER = "X-Flowzen-Secret";

const json = (body: unknown, status: number) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const url = process.env["N8N_CONTACT_WEBHOOK_URL"];
        const secret = process.env["N8N_CONTACT_WEBHOOK_SECRET"];
        if (!url || !secret) {
          console.error("contact: N8N_CONTACT_WEBHOOK_URL or N8N_CONTACT_WEBHOOK_SECRET missing");
          return json({ ok: false, error: "Contact form is not configured." }, 503);
        }
        let raw: unknown;
        try { raw = await request.json(); } catch { return json({ ok: false, error: "Invalid request." }, 400); }
        const p = contactSchema.safeParse(raw);
        if (!p.success) {
          const fields: Record<string, string> = {};
          for (const i of p.error.issues) { const k = String(i.path[0]); fields[k] ??= i.message; }
          return json({ ok: false, error: "Please check the form.", fields }, 400);
        }
        const d = p.data;
        try {
          const res = await fetch(url, {
            method: "POST",
            headers: { "content-type": "application/json", [AUTH_HEADER]: secret },
            body: JSON.stringify({
              name: d.name,
              email: d.email,
              phone: d.phone ?? "",
              businessName: d.business ?? "",
              interestedIn: SERVICE_LABELS[d.service] ?? d.service,
              message: d.message,
              source: "flowzen-website",
              submittedAt: new Date().toISOString(),
            }),
            signal: AbortSignal.timeout(15000),
          });
          if (!res.ok) {
            console.error("contact: n8n responded", res.status, (await res.text()).slice(0, 500));
            return json({ ok: false, error: "We couldn't deliver your request. Please try again or email us." }, 502);
          }
          return json({ ok: true }, 200);
        } catch (e) {
          console.error("contact: n8n request failed", e);
          return json({ ok: false, error: "We couldn't reach our server. Please try again or email us." }, 502);
        }
      },
    },
  },
});
