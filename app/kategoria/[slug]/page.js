import Link from "next/link";
import { getCategory, productsByCategory, categories, products } from "@/lib/data";
import ProductCard from "@/components/ui/ProductCard";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  let items = productsByCategory(slug);
  // pre demo: ak je kategória prázdna, ukáž všetky produkty
  if (items.length === 0) items = products;

  const title = category ? category.name : "Kolekcia";
  const tagline = category ? category.tagline : "Naša ponuka";
  const hero =
    category?.image ||
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=2000&q=80";

  return (
    <>
      {/* Hlavička kategórie */}
      <section className="relative grain overflow-hidden" style={{ minHeight: "46vh", display: "flex", alignItems: "flex-end" }}>
        <div className="absolute inset-0">
          <img src={hero} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(22,17,13,0.95) 5%, rgba(22,17,13,0.45) 100%)" }} />
        </div>
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 lg:px-8 w-full pb-12">
          <Breadcrumbs title={title} />
          <p className="eyebrow animate-fade-up">{tagline}</p>
          <h1 className="animate-fade-up delay-1" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", color: "var(--color-cream)", marginTop: "0.6rem" }}>
            {title}
          </h1>
        </div>
      </section>

      {/* Filtračná lišta */}
      <div style={{ background: "var(--color-ink-soft)", borderBottom: "1px solid rgba(201,168,106,0.12)" }}>
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8 py-4 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-3">
            <FilterChip label="Všetko" active />
            <FilterChip label="Anilín" />
            <FilterChip label="Semianilín" />
            <FilterChip label="Koriga" />
            <FilterChip label="Outlet" />
          </div>
          <span style={{ color: "var(--color-text-muted)", fontSize: "0.8rem", whiteSpace: "nowrap" }}>
            {items.length} produktov
          </span>
        </div>
      </div>

      {/* Mriežka produktov */}
      <section style={{ background: "var(--color-cream)" }} className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8">
            {items.map((p) => (
              <ProductCard key={p.slug} product={p} light />
            ))}
          </div>
        </div>
      </section>

      {/* Spodný info blok */}
      <section style={{ background: "var(--color-ink)" }} className="py-16">
        <div className="mx-auto max-w-[760px] px-5 lg:px-8 text-center">
          <h3 style={{ color: "var(--color-cream)", fontSize: "1.8rem", marginBottom: "1rem" }}>
            Každý kus vyrobíme na mieru
          </h3>
          <p style={{ color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "1.8rem" }}>
            Modely môžeme upraviť rozmerovo aj materiálovo. Vyberte si z viac než
            200 odtieňov kože alebo poťahovej látky s nešpinavou úpravou.
          </p>
          <Link href="/kontakt" className="btn btn-primary">Poradíme s výberom</Link>
        </div>
      </section>
    </>
  );
}

function Breadcrumbs({ title }) {
  return (
    <div className="flex items-center gap-2 mb-5" style={{ color: "var(--color-text-muted)", fontSize: "0.75rem", letterSpacing: "0.08em" }}>
      <Link href="/" className="hover:text-[var(--color-brass-light)]">Domov</Link>
      <span>/</span>
      <span style={{ color: "var(--color-brass-light)" }}>{title}</span>
    </div>
  );
}

function FilterChip({ label, active }) {
  return (
    <button
      style={{
        whiteSpace: "nowrap",
        fontSize: "0.78rem",
        letterSpacing: "0.08em",
        padding: "0.5rem 1.1rem",
        borderRadius: "var(--radius-soft)",
        border: active ? "1px solid var(--color-brass)" : "1px solid rgba(201,168,106,0.2)",
        background: active ? "var(--color-brass)" : "transparent",
        color: active ? "var(--color-ink)" : "var(--color-text-muted)",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}
