import Link from "next/link";

export default function ProductCard({ product, light = false }) {
  const textColor = light ? "var(--color-ink)" : "var(--color-cream)";
  const mutedColor = light ? "var(--color-text-dark-muted)" : "var(--color-text-muted)";

  return (
    <Link href={`/produkt/${product.slug}`} className="product-card group block">
      <div
        className="relative overflow-hidden mb-4"
        style={{ borderRadius: "var(--radius-soft)", aspectRatio: "4/5", background: "var(--color-cream-soft)" }}
      >
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        {product.badge && (
          <span
            className="absolute top-3 left-3"
            style={{
              background: product.badge === "Outlet" ? "var(--color-cognac)" : "var(--color-ink)",
              color: "var(--color-cream)",
              fontSize: "0.62rem",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              padding: "0.35rem 0.7rem",
              borderRadius: "var(--radius-soft)",
            }}
          >
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p style={{ color: "var(--color-brass)", fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.2rem" }}>
            {product.line}
          </p>
          <h3 className="font-display" style={{ color: textColor, fontSize: "1.35rem", lineHeight: 1.1 }}>
            {product.name}
          </h3>
          <p style={{ color: mutedColor, fontSize: "0.78rem", marginTop: "0.15rem" }}>{product.color}</p>
        </div>
        <span className="font-body" style={{ color: textColor, fontSize: "0.85rem", fontWeight: 500, whiteSpace: "nowrap" }}>
          {product.price}
        </span>
      </div>
    </Link>
  );
}
