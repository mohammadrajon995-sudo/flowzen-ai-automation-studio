<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Flowzen rules
- All brand colors are tokens in src/styles.css (--brand-1..4, --ink*); components never hard-code colors. Why: owner picks the final palette later.
- Effects live in src/components/flowzen/effects.tsx, are canvas/SVG/CSS only (no WebGL) and must respect prefers-reduced-motion. Why: performance and accessibility.
- Contact form POSTs to the /api/contact server route (src/routes/api/contact.ts), which forwards to N8N_CONTACT_WEBHOOK_URL with N8N_CONTACT_WEBHOOK_SECRET in a header; success only on a 2xx from n8n. Why: secret stays server-side.
- Demo logic (src/lib/demo-bot.ts, demos.tsx) is local and illustrative only; never present it as a live integration.
