# Urban Aura — website code

TanStack Start v1 (React 19) + Vite 7 + Tailwind CSS v4. Backend: Lovable Cloud (Supabase).

## Run it
```bash
bun install
bun run dev      # http://localhost:8080
bun run build    # production build
bun run test     # vitest
```

## Where things live
- `src/lib/site.ts` — shop name, proprietor, address, opening hours, brands
- `src/lib/products.ts` — the product catalogue (names, prices, sizes, photos)
- `src/lib/cart.tsx` — shopping cart (saved in the browser)
- `src/routes/` — one file per page (`/`, `/shop`, `/men`, `/women`, `/new-arrivals`,
  `/products/$slug`, `/cart`, `/checkout`, `/about`, `/contact`, policy pages)
- `src/components/site/` — header, footer, product card, newsletter, listings
- `src/styles.css` — colours and fonts (ice silver / deep aubergine / marigold)
- `drizzle/migrations/` — database tables (newsletter sign-ups, order requests)

## Notes
- `.env` is not included. Lovable Cloud generates it (backend URL + public key).
  On another host, create `.env` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
- `src/assets/urban-aura-hero.webp` is the proprietor's photo; the `.asset.json`
  beside it is Lovable's pointer to the same image.
- Products, prices and photos are editable samples until real inventory is supplied.
