import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact";

/**
 * Contact form submit. Integration point: set the N8N_CONTACT_WEBHOOK_URL secret
 * and every validated submission is POSTed there as JSON. Until it is set the
 * submission is validated but not delivered anywhere (reported honestly to the UI).
 */
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const url = process.env["N8N_CONTACT_WEBHOOK_URL"];
    if (!url) return { ok: true as const, delivered: false };
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, source: "flowzen-website", submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) {
        console.error("contact webhook failed", res.status);
        return { ok: false as const, delivered: false };
      }
      return { ok: true as const, delivered: true };
    } catch (e) {
      console.error("contact webhook error", e);
      return { ok: false as const, delivered: false };
    }
  });
