import Link from "next/link";

export default function ONasPage() {
  return (
    <>
      <section className="relative grain overflow-hidden" style={{ minHeight: "52vh", display: "flex", alignItems: "flex-end" }}>
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=2000&q=80" alt="O nás" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(22,17,13,0.95) 5%, rgba(22,17,13,0.4) 100%)" }} />
        </div>
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 lg:px-8 w-full pb-14">
          <p className="eyebrow animate-fade-up">Výrobca sedačiek</p>
          <h1 className="animate-fade-up delay-1" style={{ fontSize: "clamp(2.6rem, 5.5vw, 4.6rem)", color: "var(--color-cream)", marginTop: "0.6rem", lineHeight: 1 }}>
            Firma LEGAR
          </h1>
        </div>
      </section>

      {/* Úvodný text */}
      <section style={{ background: "var(--color-ink)" }} className="py-20 lg:py-28">
        <div className="mx-auto max-w-[800px] px-5 lg:px-8">
          <p style={{ color: "var(--color-cream)", fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)", lineHeight: 1.5, fontFamily: "var(--font-display)" }}>
            Vyrábame viac ako 24 modelov a ich variácií celokožených sedacích súprav.
            Tie najzaujímavejšie nájdete na týchto stránkach.
          </p>
          <div className="rule-brass my-12" style={{ maxWidth: "120px" }} />
          <p style={{ color: "var(--color-text-muted)", fontSize: "1rem", lineHeight: 1.85, marginBottom: "1.6rem" }}>
            Súpravy vyrábame výhradne na objednávku, s dodacou lehotou 2–4–6 týždňov,
            pretože ide o ručnú prácu. V ponuke máme kože anilín, semianilín a koriga
            vo viac než 200 farebných odtieňoch. Ponúkame aj výrobu atypov a prototypov
            z kože a látky, v rôznych zostavách aj s úpravou na spanie, a sériové modely
            s úpravou na mieru.
          </p>
        </div>
      </section>

      {/* Konštrukcia – split */}
      <section style={{ background: "var(--color-cream)" }} className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <img src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80" alt="Konštrukcia" className="w-full object-cover" style={{ aspectRatio: "4/3", borderRadius: "var(--radius-soft)" }} />
          <div>
            <p className="eyebrow" style={{ color: "var(--color-cognac)" }}>Konštrukcia</p>
            <h2 style={{ color: "var(--color-ink)", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", margin: "0.8rem 0 1.4rem", lineHeight: 1.1 }}>
              Postavené, aby vydržalo
            </h2>
            <p style={{ color: "var(--color-text-dark-muted)", lineHeight: 1.85 }}>
              Konštrukcia je z preglejok. Na základnom ráme sú vlnité oceľové pružiny,
              operadlo a sedadlo z kvalitného polyuretánu s vstavaným matracom z oceľových
              pružín. Poťah je podšitý kvalitným značkovým rúnom — duté syntetické
              mikrovlákna. Kožený poťah je vždy zošívaný značkovými jadrovými niťami.
              Všetky modely vieme vyrobiť aj z látok s teflónovou nešpinavou úpravou.
            </p>
          </div>
        </div>
      </section>

      {/* Prečo koža */}
      <section style={{ background: "var(--color-bark)" }} className="py-20 lg:py-28 relative grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[800px] px-5 lg:px-8 text-center">
          <p className="eyebrow">Prečo koža?</p>
          <h2 style={{ color: "var(--color-cream)", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", margin: "0.8rem 0 1.4rem" }}>
            Prírodný materiál, neopakovateľný vzhľad
          </h2>
          <p style={{ color: "var(--color-text-muted)", lineHeight: 1.85, marginBottom: "2.4rem" }}>
            Koža prináša čaro prírody priamo do stredu vášho domova a navodzuje luxusnejší
            charakter interiéru. Dlhšia životnosť, jednoduchšia údržba a menšie riziko
            znečistenia od prachu. Viac vyhovuje aj alergikom než látka — žiadne roztoče
            ani mikróby.
          </p>
          <Link href="/koza-a-latky" className="btn btn-primary">Spoznať druhy kože</Link>
        </div>
      </section>
    </>
  );
}
