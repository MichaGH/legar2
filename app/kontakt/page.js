export default function KontaktPage() {
  return (
    <section style={{ background: "var(--color-ink)", minHeight: "70vh" }} className="py-24 lg:py-32">
      <div className="mx-auto max-w-[900px] px-5 lg:px-8">
        <p className="eyebrow">Kontakt</p>
        <h1 style={{ color: "var(--color-cream)", fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", margin: "0.8rem 0 2rem" }}>
          Ozvite sa nám
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p style={{ color: "var(--color-text-muted)", lineHeight: 1.8, marginBottom: "2rem" }}>
              Poradíme s výberom modelu, kože aj odtieňa. Pre atypy a prototypy nám
              napíšte svoje predstavy — pripravíme nezáväznú ponuku.
            </p>
            <div style={{ color: "var(--color-cream)", lineHeight: 2.2 }}>
              <p style={{ color: "var(--color-brass)" }}>LEGAR, s. r. o.</p>
              <p>Nitra, Slovensko</p>
              <p>info@legar.sk</p>
              <p>+421 900 000 000</p>
            </div>
          </div>

          {/* Demo formulár – v Shopify sa nahradí natívnym */}
          <div className="flex flex-col gap-4">
            {["Meno", "E-mail", "Telefón"].map((f) => (
              <input
                key={f}
                placeholder={f}
                style={{
                  background: "var(--color-ink-soft)",
                  border: "1px solid rgba(201,168,106,0.2)",
                  color: "var(--color-cream)",
                  padding: "0.9rem 1.1rem",
                  borderRadius: "var(--radius-soft)",
                  outline: "none",
                }}
              />
            ))}
            <textarea
              placeholder="Vaša správa"
              rows={4}
              style={{
                background: "var(--color-ink-soft)",
                border: "1px solid rgba(201,168,106,0.2)",
                color: "var(--color-cream)",
                padding: "0.9rem 1.1rem",
                borderRadius: "var(--radius-soft)",
                outline: "none",
                resize: "vertical",
              }}
            />
            <button className="btn btn-primary justify-center">Odoslať dopyt</button>
            <p style={{ color: "var(--color-text-dark-muted)", fontSize: "0.75rem" }}>
              Placeholder formulár — funkčnosť doplníme neskôr.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
