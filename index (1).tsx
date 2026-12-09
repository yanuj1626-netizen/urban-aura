import { createFileRoute, Link } from "@tanstack/react-router";
import { Headphones, Ruler, ShoppingBag, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { Newsletter } from "@/components/site/Newsletter";
import { SampleNotice } from "@/components/site/SampleNotice";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";
import { pageHead } from "@/lib/seo";
import heroAsset from "@/assets/urban-aura-hero.webp.asset.json";
import bannerImg from "@/assets/new-collection-banner.webp";
import shirtsImg from "@/assets/products/cotton-shirt-1.webp";
import teesImg from "@/assets/products/crew-tee-1.webp";
import jeansImg from "@/assets/products/slim-jeans-1.webp";
import trousersImg from "@/assets/products/pleated-trousers-1.webp";
import newImg from "@/assets/products/linen-shirt-1.webp";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Urban Aura | Shop Modern Clothing & Everyday Essentials",
      "Discover modern clothing at Urban Aura. Explore stylish shirts, T-shirts, jeans and everyday essentials with a clean, contemporary look.",
      "/",
    ),
  component: Index,
});

const CATEGORIES = [
  { label: "Shirts", img: shirtsImg, alt: "White cotton shirt", link: { to: "/shop", search: { category: "shirts" } } },
  { label: "T-Shirts", img: teesImg, alt: "Folded aubergine crew neck T-shirt", link: { to: "/shop", search: { category: "t-shirts" } } },
  { label: "Jeans", img: jeansImg, alt: "Dark indigo slim fit jeans", link: { to: "/shop", search: { category: "jeans" } } },
  { label: "Trousers", img: trousersImg, alt: "Taupe pleated trousers", link: { to: "/shop", search: { category: "trousers" } } },
  { label: "New Arrivals", img: newImg, alt: "Beige linen camp collar shirt", link: { to: "/new-arrivals" } },
] as const;

const WHY = [
  { icon: Sparkles, title: "Quality Fabrics", text: "Pieces chosen for how they feel and how they wear, with materials listed on every product." },
  { icon: Ruler, title: "Modern Fits", text: "Regular, slim and relaxed cuts with the fit clearly described so you can choose with confidence." },
  { icon: ShoppingBag, title: "Easy Shopping", text: "Browse by category, pick your size and send an order request in a few simple steps." },
  { icon: Headphones, title: "Customer Support", text: `Questions about sizes or orders? Visit us in store, open ${SITE.hours}.` },
];

function Index() {
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-page grid items-center gap-10 py-12 md:grid-cols-[1.1fr_1fr] md:py-0">
          <div className="order-2 md:order-1 md:py-24">
            <p className="eyebrow text-marigold">Modern Clothing · Your Signature Style</p>
            <h1 className="mt-5 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">DEFINE YOUR STYLE.</h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-primary-foreground/80">
              Discover timeless essentials and modern fits designed for everyday confidene.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="marigold">
                <Link to="/new-arrivals">Shop New Arrivals</Link>
              </Button>
              <Button asChild size="lg" variant="heroOutline">
                <Link to="/shop">Explore Collection</Link>
              </Button>
            </div>
          </div>
          <div className="order-1 md:order-2 md:self-stretch md:py-10">
            <img
              src={heroAsset.url}
              alt="Urban Aura proprietor wearing a light pink cotton shirt and dark trousers"
              width={438}
              height={768}
              fetchPriority="high"
              className="mx-auto aspect-[4/5] w-full max-w-md object-cover object-top md:h-full md:max-w-none md:aspect-auto"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="categories-heading" className="container-page mt-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-muted-foreground">Shop by category</p>
            <h2 id="categories-heading" className="mt-2 text-3xl sm:text-4xl">Featured Categories</h2>
          </div>
          <Link to="/shop" className="hidden text-xs tracking-[0.15em] uppercase underline underline-offset-4 sm:block">
            View all
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
          {CATEGORIES.map((c) => (
            <li key={c.label}>
              <Link {...c.link} className="group block">
                <div className="overflow-hidden bg-surface">
                  <img src={c.img} alt={c.alt} width={400} height={500} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <h3 className="mt-3 font-sans text-sm font-medium tracking-[0.12em] uppercase">{c.label}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Best sellers */}
      <section aria-labelledby="best-heading" className="container-page mt-24">
        <p className="eyebrow text-muted-foreground">Customer favourites</p>
        <h2 id="best-heading" className="mt-2 text-3xl sm:text-4xl">Best Sellers</h2>
        <div className="mt-6"><SampleNotice /></div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4">
          {bestSellers.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* Banner */}
      <section aria-labelledby="collection-heading" className="relative mt-24 overflow-hidden">
        <img src={bannerImg} alt="Rail of shirts in white, beige, plum and marigold tones in a bright boutique" width={1600} height={800} loading="lazy" className="h-[420px] w-full object-cover sm:h-[520px]" />
        <div className="absolute inset-0 hero-veil" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-page text-primary-foreground">
            <p className="eyebrow text-marigold">The New Collection</p>
            <h2 id="collection-heading" className="mt-3 max-w-md text-4xl sm:text-5xl">Fresh tones for every day</h2>
            <p className="mt-4 max-w-sm text-sm text-primary-foreground/85">Shirts, tees and denim in soft neutrals and rich colour.</p>
            <Button asChild size="lg" variant="marigold" className="mt-8">
              <Link to="/new-arrivals">Shop the collection</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section aria-labelledby="brands-heading" className="container-page mt-24 text-center">
        <p className="eyebrow text-muted-foreground">Also in store</p>
        <h2 id="brands-heading" className="mt-2 text-3xl sm:text-4xl">Brands We Carry</h2>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-4">
          {SITE.brands.map((b) => (
            <li key={b} className="font-display text-2xl tracking-[0.12em] uppercase text-foreground/80 sm:text-3xl">{b}</li>
          ))}
        </ul>
      </section>

      {/* Why */}
      <section aria-labelledby="why-heading" className="mt-24 bg-surface py-20">
        <div className="container-page">
          <h2 id="why-heading" className="text-center text-3xl sm:text-4xl">Why Choose Urban Aura</h2>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(({ icon: Icon, title, text }) => (
              <li key={title} className="text-center">
                <Icon className="mx-auto h-6 w-6 text-marigold" aria-hidden="true" />
                <h3 className="mt-4 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews */}
      <section aria-labelledby="reviews-heading" className="container-page mt-24 text-center">
        <p className="eyebrow text-muted-foreground">{"\n"}</p>
        <h2 id="reviews-heading" className="mt-2 text-3xl sm:text-4xl">{"\n"}</h2>
        <p className="mx-auto mt-6 max-w-md text-sm text-muted-foreground">{"\n"}</p>
      </section>

      <Newsletter />
    </>
  );
}
