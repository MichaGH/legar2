import Link from "next/link";

const types = [
  {
    name: "Anilín",
    models: "Sabina · Suvage · Carmen",
    text: "Prírodná lícna koža morená po celej hrúbke, s matným vzhľadom a otvorenými pórmi. Mimoriadne pružná, jemná, s prirodzenou vôňou. Drobné odlišnosti, jazvy a záhyby sú prirodzeným znakom tohto druhu kože.",
    img: "https://images.unsplash.com/photo-1620812097331-bb0fdb413f9b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Semianilín",
    models: "Sanora · Avon · Ghibli",
    text: "Prírodná lícna koža, povrchom totožná s anilínom, no pigmentovaná pestrejšími odtieňmi. Príjemná vôňa aj pocit pri dotyku.",
    img: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Nubuk",
    models: "",
    text: "Morená koža s nespevneným, zamatovým povrchom z jemných mikrovlákien. Elegantná vo všetkých odtieňoch, no náročnejšia na údržbu a obstaranie.",
    img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Koriga",
    models: "Dallas · Panda · Delta",
    text: "Lícna prírodná koža s elegantnou razbou, rovnomerným povrchom a jemnou vôňou. Bežný spotrebný druh, obľúbený pre dostupnejšiu cenu.",
    img: "https://images.unsplash.com/photo-1567016526105-22da7c13161a?auto=format&fit=crop&w=900&q=80",
  },
];

const careTips = [
  "Zistite, z akej kože je vaša sedačka, a používajte len prípravky určené pre daný typ.",
  "Ošetrujte 1–2× ročne — ideálne jar/leto a jeseň/zima.",
  "Novú sedačku ošetrite až po 8–10 mesiacoch, aby koža mohla vyzrieť.",
  "Rozliatu vodu či alkohol rýchlo vysušte jemnou tkaninou.",
  "Každý prípravok najprv vyskúšajte na skrytej bočnej alebo zadnej časti.",
  "Chráňte kožu pred ostrým slnkom, teplom, vlhkom aj pazúrikmi domácich miláčikov.",
];

export default function KozaPage() {
  return (
    <>
      <section className="relative grain overflow-hidden" style={{ minHeight: "48vh", display: "flex", alignItems: "flex-end" }}>
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1550342070-c5e9b6b7a8b3?auto=format&fit=crop&w=2000&q=80" alt="Koža" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(22,17,13,0.95) 5%, rgba(22,17,13,0.4) 100%)" }} />
        </div>
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 lg:px-8 w-full pb-12">
          <p className="eyebrow animate-fade-up">Materiály</p>
          <h1 className="animate-fade-up delay-1" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", color: "var(--color-cream)", marginTop: "0.6rem" }}>
            Koža a látky
          </h1>
        </div>
      </section>

      {/* Druhy kože */}
      <section style={{ background: "var(--color-ink)" }} className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {types.map((t) => (
              <div key={t.name} className="flex flex-col" style={{ background: "var(--color-ink-soft)", borderRadius: "var(--radius-soft)", overflow: "hidden", border: "1px solid rgba(201,168,106,0.12)" }}>
                <img src={t.img} alt={t.name} className="w-full object-cover" style={{ aspectRatio: "16/9" }} />
                <div className="p-7">
                  <div className="flex items-baseline justify-between mb-2 gap-3">
                    <h3 style={{ color: "var(--color-cream)", fontSize: "1.6rem" }}>{t.name}</h3>
                    {t.models && <span style={{ color: "var(--color-brass)", fontSize: "0.72rem", letterSpacing: "0.1em" }}>{t.models}</span>}
                  </div>
                  <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Údržba */}
      <section style={{ background: "var(--color-cream)" }} className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1000px] px-5 lg:px-8">
          <div className="text-center mb-14">
            <p className="eyebrow" style={{ color: "var(--color-cognac)" }}>Údržba</p>
            <h2 style={{ color: "var(--color-ink)", fontSize: "clamp(1.9rem, 4vw, 3rem)", marginTop: "0.8rem" }}>
              Ako sa o kožu starať
            </h2>
            <p style={{ color: "var(--color-text-dark-muted)", maxWidth: "620px", margin: "1rem auto 0", lineHeight: 1.7 }}>
              Tak ako pokožka, aj kožená sedačka potrebuje z času na čas očistiť a ošetriť.
              Pravidelná starostlivosť zabráni tomu, aby koža stvrdla a začala praskať.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {careTips.map((tip, i) => (
              <div key={i} className="flex gap-4 items-start">
                <span className="font-display" style={{ color: "var(--color-cognac)", fontSize: "1.4rem", minWidth: "32px" }}>0{i + 1}</span>
                <p style={{ color: "var(--color-text-dark)", lineHeight: 1.6, fontSize: "0.95rem", paddingTop: "0.3rem" }}>{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--color-bark)" }} className="py-16 text-center relative grain overflow-hidden">
        <div className="relative z-10 px-5">
          <p style={{ color: "var(--color-text-muted)", marginBottom: "1.4rem" }}>Neviete si poradiť s výberom kože?</p>
          <Link href="/kontakt" className="btn btn-primary">Poradíme vám</Link>
        </div>
      </section>
    </>
  );
}
