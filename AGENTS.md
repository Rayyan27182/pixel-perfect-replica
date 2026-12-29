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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Catalogue rules
- Keep dated UK price comparisons and clearly labelled fallback estimates in `src/lib/market-prices.ts`; do not apply a blanket MSRP multiplier because markets differ by part category.
- Resolve checkout cooling eligibility from the basket's base PC ID and charge per unit; components and standard custom-loop builds cannot receive the upgrade twice.
- Map product images by tier and cooling configuration rather than rotating images; shared catalogue cards and detail pages must use the same product image.
- Serve PC photography through imported asset pointers; use the shared wide air-cooled photo on home and about so old showcase imagery cannot diverge between pages.
- Keep an actual image file beside every photography asset pointer in `src/assets` and commit both; the user requires complete photo copies in GitHub while CDN serving stays unchanged.
- Component photos come from `partImage(category)` in `src/lib/part-images.ts`; catalogue cards and detail pages both use it so they can't diverge.
