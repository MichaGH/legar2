import Link from "next/link";
import { categories } from "@/lib/data";

export default function CategoryGrid() {
  return (
    <section style={{ background: "var(--color-ink)" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <p className="eyebrow">Kategórie</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "var(--color-cream)", marginTop: "0.8rem", lineHeight: 1.05 }}>
              Vyberte si svoj kus
            </h2>
          </div>
          <p style={{ color: "var(--color-text-muted)", maxWidth: "360px", fontSize: "0.92rem", lineHeight: 1.7 }}>
            Od kompletných sedacích súprav po solitérne kreslá — všetko vyrobené
            na mieru a podľa vašich predstáv.
          </p>
        </div>

        {/* Mriežka – prvé dve veľké, ostatné menšie */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 lg:gap-5">
          {categories.map((cat, i) => {
            const big = i < 2;
            return (
              <Link
                key={cat.slug}
                href={`/kategoria/${cat.slug}`}
                className={`product-card group relative overflow-hidden ${big ? "md:col-span-3" : "md:col-span-2"}`}
                style={{ borderRadius: "var(--radius-soft)", aspectRatio: big ? "16/10" : "3/4" }}
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(0deg, rgba(22,17,13,0.9) 0%, rgba(22,17,13,0.1) 60%)" }}
                />
                <div className="absolute bottom-0 left-0 p-7">
                  <p style={{ color: "var(--color-brass-light)", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                    {cat.tagline}
                  </p>
                  <h3 className="flex items-center gap-3" style={{ color: "var(--color-cream)", fontSize: big ? "2rem" : "1.5rem" }}>
                    {cat.name}
                    <span className="transition-transform duration-300 group-hover:translate-x-2" style={{ color: "var(--color-brass)" }}>→</span>
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
