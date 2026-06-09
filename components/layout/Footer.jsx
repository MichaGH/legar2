import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer style={{ background: "var(--color-ink-soft)", borderTop: "1px solid rgba(201,168,106,0.15)" }}>
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
          <div className="md:col-span-1">
            <Logo />
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.85rem", lineHeight: 1.7, marginTop: "1.2rem", maxWidth: "240px" }}>
              Výrobca celokožených sedacích súprav z Nitry. Ručná práca,
              viac ako 24 modelov a 200 farebných odtieňov.
            </p>
          </div>

          <FooterCol
            title="Kolekcia"
            links={[
              ["Kožené sedačky", "/kategoria/kozene-sedacie-supravy"],
              ["Kreslá", "/kategoria/kresla"],
              ["Postele a válendy", "/kategoria/postele-a-valendy"],
              ["Atypické súpravy", "/kategoria/atypicke-supravy"],
              ["Outlet", "/kategoria/kozene-sedacie-supravy"],
            ]}
          />
          <FooterCol
            title="Informácie"
            links={[
              ["O nás", "/o-nas"],
              ["Koža a látky", "/koza-a-latky"],
              ["Čistenie a údržba", "/koza-a-latky"],
              ["Kontakt", "/kontakt"],
            ]}
          />

          <div>
            <h4 style={{ color: "var(--color-brass)", fontSize: "0.72rem", letterSpacing: "0.24em", textTransform: "uppercase", marginBottom: "1.4rem" }}>
              Kontakt
            </h4>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", lineHeight: 2 }}>
              LEGAR, s. r. o.<br />
              Nitra, Slovensko<br />
              info@legar.sk<br />
              +421 900 000 000
            </p>
          </div>
        </div>

        <div className="rule-brass mb-7" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p style={{ color: "var(--color-text-dark-muted)", fontSize: "0.75rem" }}>
            © {new Date().getFullYear()} LEGAR, s. r. o. Všetky práva vyhradené.
          </p>
          <p style={{ color: "var(--color-text-dark-muted)", fontSize: "0.75rem", letterSpacing: "0.1em" }}>
            Ručne vyrábané na Slovensku
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 style={{ color: "var(--color-brass)", fontSize: "0.72rem", letterSpacing: "0.24em", textTransform: "uppercase", marginBottom: "1.4rem" }}>
        {title}
      </h4>
      <ul className="flex flex-col gap-3">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }} className="transition-colors hover:text-[var(--color-brass-light)]">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
