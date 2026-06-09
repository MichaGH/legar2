import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative grain overflow-hidden" style={{ minHeight: "92vh" }}>
      {/* Pozadie – fotka */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=2000&q=80"
          alt="Kožená sedačka LEGAR"
          className="w-full h-full object-cover kenburns"
        />
        {/* Tmavé prelnutie pre čitateľnosť */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(22,17,13,0.92) 0%, rgba(22,17,13,0.7) 38%, rgba(22,17,13,0.25) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(22,17,13,0.85) 0%, transparent 45%)",
          }}
        />
      </div>

      {/* Obsah */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 lg:px-8 flex items-center" style={{ minHeight: "92vh" }}>
        <div className="max-w-[640px] pt-16">
          <p className="eyebrow animate-fade-up">Výrobca sedačiek · Nitra, Slovensko</p>

          <h1
            className="animate-fade-up delay-1"
            style={{
              fontSize: "clamp(2.8rem, 6.5vw, 5.6rem)",
              lineHeight: 1.02,
              color: "var(--color-cream)",
              margin: "1.4rem 0",
            }}
          >
            Koža, ktorá
            <br />
            <span style={{ fontStyle: "italic", color: "var(--color-brass-light)" }}>
              prežije generácie
            </span>
          </h1>

          <p
            className="animate-fade-up delay-2"
            style={{
              color: "var(--color-text-muted)",
              fontSize: "1.05rem",
              lineHeight: 1.75,
              maxWidth: "460px",
              marginBottom: "2.4rem",
            }}
          >
            Celokožené sedacie súpravy vyrábané ručne na objednávku. Anilín,
            semianilín a koriga vo viac než 200 odtieňoch — ušité presne pre
            váš domov.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-up delay-3">
            <Link href="/kategoria/kozene-sedacie-supravy" className="btn btn-primary">
              Preskúmať kolekciu
            </Link>
            <Link href="/o-nas" className="btn btn-ghost">
              Náš príbeh
            </Link>
          </div>

          {/* Mini štatistiky */}
          <div className="flex gap-10 mt-16 animate-fade-up delay-4">
            <Stat number="24+" label="modelov" />
            <Stat number="200+" label="odtieňov kože" />
            <Stat number="100%" label="ručná práca" />
          </div>
        </div>
      </div>

      {/* Scroll indikátor */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 animate-fade-in delay-5 flex flex-col items-center gap-2">
        <span style={{ color: "var(--color-text-muted)", fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>
          Scroll
        </span>
        <span style={{ width: "1px", height: "40px", background: "linear-gradient(var(--color-brass), transparent)" }} />
      </div>
    </section>
  );
}

function Stat({ number, label }) {
  return (
    <div>
      <div className="font-display" style={{ color: "var(--color-cream)", fontSize: "2rem", lineHeight: 1 }}>
        {number}
      </div>
      <div style={{ color: "var(--color-text-muted)", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", marginTop: "0.4rem" }}>
        {label}
      </div>
    </div>
  );
}
