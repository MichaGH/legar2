import Link from "next/link";

export default function CraftSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=2000&q=80"
          alt="Remeselná výroba"
          className="w-full h-full object-cover"
          style={{ backgroundAttachment: "fixed" }}
        />
        <div className="absolute inset-0" style={{ background: "rgba(22,17,13,0.78)" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 lg:px-8 w-full">
        <div className="max-w-[620px] text-center mx-auto">
          <p className="eyebrow">Remeslo z Nitry</p>
          <h2 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)", color: "var(--color-cream)", margin: "1rem 0 1.6rem", lineHeight: 1.08 }}>
            Konštrukcia z preglejok, oceľové pružiny,{" "}
            <span style={{ fontStyle: "italic", color: "var(--color-brass-light)" }}>jadrové nite</span>
          </h2>
          <p style={{ color: "var(--color-text-muted)", fontSize: "1.02rem", lineHeight: 1.8, marginBottom: "2.4rem" }}>
            Kvalitný polyuretán s matracom z oceľových pružín, poťah podšitý
            značkovým rúnom a kožený poťah zošívaný jadrovými niťami. Každá súprava
            vzniká rukami, nie strojom.
          </p>
          <Link href="/o-nas" className="btn btn-primary">
            Spoznajte našu prácu
          </Link>
        </div>
      </div>
    </section>
  );
}
