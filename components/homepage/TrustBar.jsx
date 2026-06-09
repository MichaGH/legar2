const items = [
  { title: "Ručná výroba", text: "Každý kus vzniká na objednávku v Nitre" },
  { title: "Pravá koža", text: "Anilín, semianilín a koriga z Nemecka" },
  { title: "Na mieru", text: "Atypy a prototypy podľa vášho priestoru" },
  { title: "2–6 týždňov", text: "Dodacia lehota ručnej práce" },
];

export default function TrustBar() {
  return (
    <section style={{ background: "var(--color-bark)", borderBottom: "1px solid rgba(201,168,106,0.12)" }}>
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0" style={{ borderColor: "rgba(201,168,106,0.12)" }}>
          {items.map((it) => (
            <div key={it.title} className="py-8 px-6 text-center lg:text-left">
              <h3 style={{ color: "var(--color-brass-light)", fontSize: "1.15rem", marginBottom: "0.35rem" }}>
                {it.title}
              </h3>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.82rem", lineHeight: 1.5 }}>
                {it.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
