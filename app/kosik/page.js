import Link from "next/link";

export default function KosikPage() {
  return (
    <section style={{ background: "var(--color-cream)", minHeight: "70vh" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-[900px] px-5 lg:px-8">
        <p className="eyebrow" style={{ color: "var(--color-cognac)" }}>Košík</p>
        <h1 style={{ color: "var(--color-ink)", fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", margin: "0.8rem 0 2.4rem" }}>
          Váš výber
        </h1>

        {/* Demo položky */}
        <div className="flex flex-col gap-4 mb-10">
          {[
            { name: "Sabina", line: "Anilín · Koňak", price: "3 890 €" },
            { name: "Avon", line: "Semianilín · Koňak", price: "2 950 €" },
          ].map((it) => (
            <div key={it.name} className="flex items-center justify-between gap-4 py-5" style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
              <div>
                <h3 style={{ color: "var(--color-ink)", fontSize: "1.3rem" }}>{it.name}</h3>
                <p style={{ color: "var(--color-text-dark-muted)", fontSize: "0.82rem" }}>{it.line}</p>
              </div>
              <span style={{ color: "var(--color-ink)", fontWeight: 500 }}>{it.price}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-8">
          <span style={{ color: "var(--color-ink)", fontSize: "1.1rem" }}>Spolu</span>
          <span className="font-display" style={{ color: "var(--color-ink)", fontSize: "2rem" }}>6 840 €</span>
        </div>

        <div className="flex flex-wrap gap-4">
          <button className="btn btn-dark">Pokračovať k objednávke</button>
          <Link href="/kategoria/kozene-sedacie-supravy" className="btn" style={{ border: "1px solid var(--color-ink)", color: "var(--color-ink)" }}>
            Pokračovať v nákupe
          </Link>
        </div>
      </div>
    </section>
  );
}
