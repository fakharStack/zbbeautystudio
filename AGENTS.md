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

## Project rules

- Editable content lives in `src/data/` (business details, services, products, gallery); components read from it and never hard-code those values. Why: the client must be able to update details in one place.
- Homepage sections live in `src/components/home/`; header, footer and floating WhatsApp button wrap `<Outlet />` in `src/routes/__root.tsx`. Why: every page shares the same shell.
- Pages not yet built use the shared `PlaceholderPage` and `placeholderHead` (noindex). Why: one message and one look for all unbuilt pages.
- WhatsApp links and messages are built only through `src/lib/whatsapp.ts`; opening-hours logic only in `src/lib/hours.ts`; both are covered by `src/test/studio-rules.test.ts`.
- Absolute-URL SEO tags (canonical, og:url, og:image, schema url) are driven by `business.siteUrl` and omitted while it is empty. Why: the final domain is not known yet.
- Photos are real `.jpg` files in `src/assets/`, imported by the code; icons and `og-image.png` are real files in `public/`. Why: the site must also run on hosts outside Lovable, such as Vercel.
- Hosting config stays untouched: the build picks the target from the host (Vercel is detected automatically), so no `vercel.json` or preset is set. Why: one codebase must deploy on both Lovable and Vercel.
