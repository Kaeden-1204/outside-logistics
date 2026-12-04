import Link from "next/link";
import type { ActivePage } from "./Header";

const mono11 = {
  fontFamily: "'IBM Plex Mono', monospace",
  fontSize: 11,
  letterSpacing: "0.14em",
  color: "#8C958E",
  margin: "0 0 6px",
} as const;

const linkStyle = { color: "#F2F1EC", textDecoration: "none" } as const;

const items: [ActivePage | "approach", string, string][] = [
  ["services", "Services", "/services"],
  ["approach", "Approach", "/#channel"],
  ["industries", "Industries", "/industries"],
  ["about", "About", "/about"],
  ["contact", "Contact", "/contact"],
];

export default function Footer({ active }: { active?: ActivePage }) {
  return (
    <footer
      style={{
        background: "#0A0D0B",
        color: "#C7CCC8",
        fontFamily: "'IBM Plex Sans', sans-serif",
        fontSize: 14,
        borderTop: "1px solid #1C231E",
      }}
    >
      <div className="ft-in" style={{ maxWidth: 1320, margin: "0 auto", padding: "72px 24px 0" }}>
        <div style={{ height: 2, background: "#8CC63F", width: 96, marginBottom: 48 }} />
        <div
          className="ft-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))",
            gap: 40,
          }}
        >
          <div className="ft-brand" style={{ gridColumn: "span 2", minWidth: 0, maxWidth: 380 }}>
            <p
              style={{
                fontFamily: "'Archivo Variable', sans-serif",
                fontStretch: "112%",
                fontWeight: 800,
                fontSize: 22,
                color: "#F2F1EC",
                margin: 0,
              }}
            >
              OUTSIDE LOGISTICS
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 11,
                letterSpacing: "0.18em",
                color: "#8CC63F",
                margin: "8px 0 20px",
              }}
            >
              PIT TO PORT. END TO END.
            </p>
            <p style={{ margin: 0, lineHeight: 1.6, color: "#8C958E" }}>
              An integrated rail and port logistics company designing transparent mine-to-port
              supply chains across South Africa, SADC and the wider continent.
            </p>
          </div>
          <nav aria-label="Explore" className="ft-nav" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p style={mono11}>EXPLORE</p>
            {items.map(([k, label, href]) =>
              active === k ? (
                <span key={k} aria-current="page" style={{ color: "#8CC63F" }}>
                  {label}
                </span>
              ) : (
                <Link key={k} href={href} className="ft-l" style={linkStyle}>
                  {label}
                </Link>
              )
            )}
          </nav>
          <nav aria-label="Legal" className="ft-nav" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p style={mono11}>LEGAL</p>
            <a href="#" className="ft-l" style={linkStyle}>Privacy policy</a>
            <a href="#" className="ft-l" style={linkStyle}>Terms of use</a>
            <a href="#" className="ft-l" style={linkStyle}>Cookie policy</a>
            <a href="#" className="ft-l" style={linkStyle}>PAIA manual</a>
            <a href="#" className="ft-l" style={linkStyle}>Accessibility</a>
          </nav>
          <address
            className="ft-addr"
            style={{
              fontStyle: "normal",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              lineHeight: 1.5,
            }}
          >
            <p style={mono11}>HEAD OFFICE</p>
            <span style={{ color: "#F2F1EC" }}>
              63 Main Road, Claremont
              <br />
              Cape Town, 7708
              <br />
              South Africa
            </span>
            <a href="mailto:enquiries@outsidelogistics.co.za" style={{ color: "#8CC63F" }}>
              enquiries@outsidelogistics.co.za
            </a>
            <a href="tel:+27832813548" className="ft-l" style={linkStyle}>+27 83 281 3548</a>
          </address>
        </div>
        <div
          style={{
            marginTop: 64,
            padding: "24px 0 32px",
            borderTop: "1px solid #1C231E",
            display: "flex",
            flexWrap: "wrap",
            gap: "16px 32px",
            alignItems: "center",
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 12,
            color: "#8C958E",
          }}
        >
          <span>© 2026 Outside Logistics (Pty) Ltd</span>
          <span>Reg. 2025/291309/07</span>
          <button
            type="button"
            style={{
              background: "none",
              border: 0,
              padding: "12px 0",
              color: "#C7CCC8",
              font: "inherit",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
            Cookie settings
          </button>
          <a href="#top" style={{ marginLeft: "auto", color: "#C7CCC8", textDecoration: "none" }}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
