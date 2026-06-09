"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/lib/data";
import ProductCard from "@/components/ui/ProductCard";

const swatches = [
  { name: "Koňak", color: "#9a5b2e" },
  { name: "Karamel", color: "#c8975a" },
  { name: "Čokoláda", color: "#4a2f1d" },
  { name: "Pieskovo béžová", color: "#cdb393" },
  { name: "Antracit", color: "#2f2c29" },
  { name: "Bordó", color: "#6e2230" },
];

const accordion = [
  {
    q: "Rozmery a konštrukcia",
    a: "Konštrukcia z preglejok, vlnité oceľové pružiny v základnom ráme, sedák a operadlo z kvalitného polyuretánu s matracom z oceľových pružín. Rozmery upravíme podľa vášho priestoru.",
  },
  {
    q: "Materiál a údržba",
    a: "Pravá lícna koža zošívaná značkovými jadrovými niťami, podšitá kvalitným rúnom. Odporúčame ošetrenie 1–2× ročne kvalitnými prípravkami určenými pre daný typ kože.",
  },
  {
    q: "Dodanie a výroba",
    a: "Súpravy vyrábame ručne na objednávku. Dodacia lehota je spravidla 2 až 6 týždňov podľa modelu a zvolených úprav.",
  },
];

export default function ProductDetail({ product }) {
  const [active, setActive] = useState(0);
  const [swatch, setSwatch] = useState(0);
  const [open, setOpen] = useState(0);

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div style={{ background: "var(--color-cream)" }}>
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8 pt-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 mb-6" style={{ color: "var(--color-text-dark-muted)", fontSize: "0.75rem" }}>
          <Link href="/" className="hover:text-[var(--color-cognac)]">Domov</Link>
          <span>/</span>
          <Link href={`/kategoria/${product.category}`} className="hover:text-[var(--color-cognac)]">Sedačky</Link>
          <span>/</span>
          <span style={{ color: "var(--color-ink)" }}>{product.name}</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Galéria */}
          <div>
            <div className="overflow-hidden mb-3" style={{ borderRadius: "var(--radius-soft)", aspectRatio: "1/1", background: "var(--color-cream-soft)" }}>
              <img src={gallery[active]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className="overflow-hidden"
                    style={{
                      width: "84px",
                      height: "84px",
                      borderRadius: "var(--radius-soft)",
                      border: i === active ? "2px solid var(--color-cognac)" : "2px solid transparent",
                      opacity: i === active ? 1 : 0.6,
                    }}
                  >
                    <img src={g} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:pt-4">
            <p style={{ color: "var(--color-cognac)", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.6rem" }}>
              {product.line} · kožená súprava
            </p>
            <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", color: "var(--color-ink)", lineHeight: 1, marginBottom: "1rem" }}>
              {product.name}
            </h1>
            <p style={{ color: "var(--color-ink)", fontSize: "1.4rem", fontWeight: 500, marginBottom: "1.6rem" }}>
              {product.price}
            </p>
            <p style={{ color: "var(--color-text-dark-muted)", lineHeight: 1.8, marginBottom: "2rem", maxWidth: "460px" }}>
              Ručne vyrábaná celokožená súprava z {product.line.toLowerCase()}ovej kože.
              Mimoriadne pružná, jemná a s prirodzenou vôňou kože — kus, ktorý vydrží
              generácie.
            </p>

            {/* Výber odtieňa */}
            <div className="mb-7">
              <p style={{ color: "var(--color-ink)", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.9rem" }}>
                Odtieň kože — <span style={{ color: "var(--color-cognac)" }}>{swatches[swatch].name}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                {swatches.map((s, i) => (
                  <button
                    key={s.name}
                    onClick={() => setSwatch(i)}
                    title={s.name}
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "50%",
                      background: s.color,
                      border: i === swatch ? "2px solid var(--color-ink)" : "2px solid rgba(0,0,0,0.1)",
                      outline: i === swatch ? "2px solid var(--color-ink)" : "none",
                      outlineOffset: "2px",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
              <p style={{ color: "var(--color-text-dark-muted)", fontSize: "0.78rem", marginTop: "0.7rem" }}>
                + viac než 200 odtieňov dostupných na objednávku
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 mb-4">
              <button className="btn btn-dark flex-1" style={{ minWidth: "200px", justifyContent: "center" }}>
                Pridať do košíka
              </button>
              <Link href="/kontakt" className="btn" style={{ border: "1px solid var(--color-ink)", color: "var(--color-ink)" }}>
                Dopyt na mieru
              </Link>
            </div>
            <p style={{ color: "var(--color-text-dark-muted)", fontSize: "0.78rem", marginBottom: "2.4rem" }}>
              Dodanie 2–6 týždňov · Ručná výroba v Nitre
            </p>

            {/* Akordeón */}
            <div style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }}>
              {accordion.map((item, i) => (
                <div key={i} style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
                  <button
                    onClick={() => setOpen(open === i ? -1 : i)}
                    className="w-full flex items-center justify-between py-4 text-left"
                    style={{ color: "var(--color-ink)" }}
                  >
                    <span style={{ fontSize: "0.95rem", fontWeight: 500 }}>{item.q}</span>
                    <span style={{ color: "var(--color-cognac)", fontSize: "1.3rem", lineHeight: 1 }}>
                      {open === i ? "−" : "+"}
                    </span>
                  </button>
                  {open === i && (
                    <p style={{ color: "var(--color-text-dark-muted)", fontSize: "0.88rem", lineHeight: 1.7, paddingBottom: "1.2rem" }}>
                      {item.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Súvisiace */}
        <div className="mt-24">
          <h2 style={{ color: "var(--color-ink)", fontSize: "2rem", marginBottom: "2rem" }}>Mohlo by sa vám páčiť</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} light />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
