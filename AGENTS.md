<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Catalogue lives in `src/lib/products.ts` and business facts in `src/lib/site.ts`; edit those, not components — single source for pages, SEO and structured data.
- Cart is client-side (localStorage) via `CartProvider`; checkout inserts an order request into `order_requests` (insert-only RLS) — no online payment is wired, so never show payment UI.
- Every content route sets head via `pageHead()` in `src/lib/seo.ts` for consistent title/description/canonical.
