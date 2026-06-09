import Link from "next/link";

export default function ClosingCTA() {
  return (
    <section style={{ background: "var(--color-bark)" }} className="relative grain overflow-hidden py-24 lg:py-28">
      <div className="relative z-10 mx-auto max-w-[760px] px-5 lg:px-8 text-center">
        <div className="rule-brass mb-10 mx-auto" style={{ maxWidth: "120px" }} />
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "var(--color-cream)", lineHeight: 1.1, marginBottom: "1.2rem" }}>
          Pripravení priniesť koži domov?
        </h2>
        <p style={{ color: "var(--color-text-muted)", fontSize: "1.02rem", lineHeight: 1.7, marginBottom: "2.4rem" }}>
          Napíšte nám svoje predstavy. Poradíme s výberom kože, modelu aj odtieňa —
          nezáväzne a bez tlaku.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/kontakt" className="btn btn-primary">
            Kontaktujte nás
          </Link>
          <Link href="/kategoria/kozene-sedacie-supravy" className="btn btn-ghost">
            Prehliadnuť kolekciu
          </Link>
        </div>
      </div>
    </section>
  );
}
