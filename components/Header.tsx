import Link from "next/link";

export type ActivePage = "home" | "services" | "industries" | "about" | "contact";

const defs: [string, string, string][] = [
  ["services", "Services", "/services"],
  ["approach", "Approach", "/#channel"],
  ["industries", "Industries", "/industries"],
  ["about", "About", "/about"],
  ["contact", "Contact", "/contact"],
];

export default function Header({ active }: { active: ActivePage }) {
  return (
    <header
      style={{
        background: "#0A0D0B",
        borderBottom: "1px solid #1C231E",
        fontFamily: "'IBM Plex Sans', sans-serif",
        color: "#F2F1EC",
      }}
    >
      <div
        className="hd-in"
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          flexWrap: "wrap",
        }}
      >
        {active === "home" ? (
          <span className="hd-logo" aria-label="Outside Logistics" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "#F2F1EC" }}>
          <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <rect x="0" y="0" width="24" height="36" fill="#8CC63F" />
            <path d="M2 0 A10 10 0 0 0 22 0 Z" fill="#0A0D0B" />
            <rect x="26" y="0" width="10" height="36" fill="#8C958E" />
          </svg>
          <span style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span
              className="hd-t"
              style={{
                fontFamily: "'Archivo Variable', sans-serif",
                fontStretch: "112%",
                fontWeight: 800,
                fontSize: 17,
                letterSpacing: "0.01em",
              }}
            >
              OUTSIDE LOGISTICS
            </span>
            <span
              className="hd-s"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.22em",
                color: "#8C958E",
                marginTop: 5,
              }}
            >
              BUILDING AFRICA
            </span>
          </span>
          </span>
        ) : (
          <Link href="/" className="hd-logo hd-logo-l" aria-label="Outside Logistics home" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "#F2F1EC" }}>
          <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <rect x="0" y="0" width="24" height="36" fill="#8CC63F" />
            <path d="M2 0 A10 10 0 0 0 22 0 Z" fill="#0A0D0B" />
            <rect x="26" y="0" width="10" height="36" fill="#8C958E" />
          </svg>
          <span style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span
              className="hd-t"
              style={{
                fontFamily: "'Archivo Variable', sans-serif",
                fontStretch: "112%",
                fontWeight: 800,
                fontSize: 17,
                letterSpacing: "0.01em",
              }}
            >
              OUTSIDE LOGISTICS
            </span>
            <span
              className="hd-s"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.22em",
                color: "#8C958E",
                marginTop: 5,
              }}
            >
              BUILDING AFRICA
            </span>
          </span>
          </Link>
        )}
        <nav
          aria-label="Main"
          className="hd-nav"
          style={{ display: "flex", gap: 28, marginLeft: "auto", flexWrap: "wrap" }}
        >
          {defs.map(([k, label, href]) =>
            active === k ? (
              <span
                key={k}
                aria-current="page"
                style={{ color: "#8CC63F", fontSize: 14, fontWeight: 500, padding: "12px 0" }}
              >
                {label}
              </span>
            ) : (
              <Link
                key={k}
                href={href}
                className="hd-l"
                style={{ color: "#C7CCC8", textDecoration: "none", fontSize: 14, fontWeight: 500, padding: "12px 0" }}
              >
                {label}
              </Link>
            )
          )}
        </nav>
        {active !== "contact" && (
        <Link
          href="/contact"
          className="hd-cta btn-g"
          style={{
            background: "#8CC63F",
            color: "#0A0D0B",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: 14,
            padding: "13px 20px",
            borderRadius: 2,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          Start a project <span aria-hidden="true">→</span>
        </Link>
        )}
      </div>
    </header>
  );
}
