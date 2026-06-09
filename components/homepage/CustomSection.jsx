import Link from "next/link";

export default function CustomSection() {
  return (
    <section style={{ background: "var(--color-cream)" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="eyebrow">Na mieru</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.4rem)", color: "var(--color-ink)", margin: "0.8rem 0 1.4rem", lineHeight: 1.06 }}>
              Nenašli ste presne to,
              <br />čo hľadáte?
            </h2>
            <p style={{ color: "var(--color-text-dark-muted)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2rem", maxWidth: "460px" }}>
              Vyrobíme atypy a prototypy z kože aj látky, v rôznych zostavách —
              vrátane úpravy na spanie. Pre zákazníkov, ktorí sa neuspokoja so
              sériovou ponukou a chcú realizovať vlastné nápady za rozumnú cenu.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/kontakt" className="btn btn-dark">
                Nezáväzný dopyt
              </Link>
              <Link href="/kategoria/atypicke-supravy" className="btn" style={{ border: "1px solid var(--color-ink)", color: "var(--color-ink)" }}>
                Atypické súpravy
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80"
              alt="Atyp 1"
              className="w-full object-cover"
              style={{ aspectRatio: "3/4", borderRadius: "var(--radius-soft)", marginTop: "2rem" }}
            />
            <img
              src="https://images.unsplash.com/photo-1567016526105-22da7c13161a?auto=format&fit=crop&w=800&q=80"
              alt="Atyp 2"
              className="w-full object-cover"
              style={{ aspectRatio: "3/4", borderRadius: "var(--radius-soft)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
