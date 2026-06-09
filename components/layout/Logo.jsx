import Link from "next/link";

export default function Logo({ light = true }) {
  const color = light ? "var(--color-cream)" : "var(--color-ink)";
  return (
    <Link href="/" className="flex flex-col leading-none select-none">
      <span
        className="font-display"
        style={{
          color,
          fontSize: "1.9rem",
          fontWeight: 600,
          letterSpacing: "0.22em",
          paddingLeft: "0.22em",
        }}
      >
        LEGAR
      </span>
      <span
        className="font-body"
        style={{
          color: "var(--color-brass)",
          fontSize: "0.56rem",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          marginTop: "2px",
        }}
      >
        ako fakt dobré sedačky
      </span>
    </Link>
  );
}
