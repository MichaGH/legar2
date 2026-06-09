import Link from "next/link";

const leathers = [
  { name: "Anilín", desc: "Prírodná lícna koža s otvorenými pórmi, jemná, s prirodzenou vôňou." },
  { name: "Semianilín", desc: "Pigmentovaný povrch v pestrejších odtieňoch, príjemný na dotyk." },
  { name: "Koriga", desc: "Elegantná razba, rovnomerný povrch a dostupnejšia cena." },
];

export default function LeatherSection() {
  return (
    <section style={{ background: "var(--color-ink)" }} className="relative grain overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Obrázok */}
          <div className="relative">
            <div className="overflow-hidden" style={{ borderRadius: "var(--radius-soft)", aspectRatio: "4/5" }}>
              <img
                src="https://images.unsplash.com/photo-1620812097331-bb0fdb413f9b?auto=format&fit=crop&w=1200&q=80"
                alt="Detail kože"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Prekrytá malá karta */}
            <div
              className="absolute -bottom-6 -right-2 lg:-right-8 p-6 max-w-[230px] hidden sm:block"
              style={{ background: "var(--color-brass)", borderRadius: "var(--radius-soft)", boxShadow: "var(--shadow-lift)" }}
            >
              <p className="font-display" style={{ color: "var(--color-ink)", fontSize: "2.4rem", lineHeight: 1 }}>200+</p>
              <p style={{ color: "var(--color-ink)", fontSize: "0.8rem", marginTop: "0.3rem", lineHeight: 1.4 }}>
                farebných odtieňov kože na výber
              </p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="eyebrow">Materiály</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.4rem)", color: "var(--color-cream)", margin: "0.8rem 0 1.4rem", lineHeight: 1.05 }}>
              Prečo práve koža?
            </h2>
            <p style={{ color: "var(--color-text-muted)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2.4rem", maxWidth: "480px" }}>
              Koža je prírodný materiál — neopakovateľná vo svojom vzhľade, s vôňou,
              ktorá prináša čaro prírody priamo do vášho domova. Dlhšia životnosť,
              jednoduchá údržba a vhodnosť pre alergikov.
            </p>

            <div className="flex flex-col gap-5 mb-9">
              {leathers.map((l, i) => (
                <div key={l.name} className="flex gap-5 items-start">
                  <span className="font-display" style={{ color: "var(--color-brass)", fontSize: "1.1rem", minWidth: "28px" }}>
                    0{i + 1}
                  </span>
                  <div>
                    <h3 style={{ color: "var(--color-cream)", fontSize: "1.25rem", marginBottom: "0.2rem" }}>{l.name}</h3>
                    <p style={{ color: "var(--color-text-muted)", fontSize: "0.88rem", lineHeight: 1.6 }}>{l.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/koza-a-latky" className="btn btn-ghost">
              Viac o kožiach a údržbe
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
