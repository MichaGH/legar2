import Link from "next/link";
import { products } from "@/lib/data";
import ProductCard from "@/components/ui/ProductCard";

export default function FeaturedProducts() {
  const featured = products.slice(0, 4);
  return (
    <section style={{ background: "var(--color-cream)" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <p className="eyebrow">Najobľúbenejšie</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "var(--color-ink)", marginTop: "0.8rem", lineHeight: 1.05 }}>
              Modely, ktoré milujete
            </h2>
          </div>
          <Link href="/kategoria/kozene-sedacie-supravy" className="btn btn-dark self-start lg:self-auto">
            Zobraziť všetko
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} light />
          ))}
        </div>
      </div>
    </section>
  );
}
