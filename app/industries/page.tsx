import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FAMILIES } from "@/data/industries";

export const metadata: Metadata = {
  title: "Outside Logistics | Industries",
  description:
    "If it moves by rail and ship, we route it. Four families and twenty-two commodities, from mining and minerals to agriculture and FMCG.",
};

export default function IndustriesPage() {
  return (
    <div id="top" className="page">
      <Header active="industries" />
      <main id="main">
        <section style={{ borderBottom: "1px solid #1C231E" }}>
          <div className="wrap" style={{ paddingTop: "var(--pt)", paddingBottom: 64 }}>
            <p className="mono" style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "#8CC63F" }}>
              INDUSTRIES · 04 FAMILIES · 22 COMMODITIES
            </p>
            <h1
              style={{
                fontFamily: "'Archivo Variable', sans-serif",
                fontStretch: "112%",
                fontWeight: 800,
                fontSize: "clamp(2.75rem, 6vw, 5.2rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                margin: "24px 0 0",
                maxWidth: 1000,
              }}
            >
              If it moves by rail and ship, <span style={{ color: "#8CC63F" }}>we route it.</span>
            </h1>
            <nav aria-label="Jump to family" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 48 }}>
              {FAMILIES.map((f) => (
                <a
                  key={f.id}
                  href={`#${f.id}`}
                  className="mono"
                  style={{
                    border: "1px solid #2E3830",
                    color: "#F2F1EC",
                    textDecoration: "none",
                    fontSize: 13,
                    padding: "12px 16px",
                    borderRadius: 2,
                  }}
                >
                  {f.n} &nbsp;{f.name}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {FAMILIES.map((f) => (
          <section key={f.id} id={f.id} style={{ borderBottom: "1px solid #1C231E", padding: "var(--sec-m) 0" }}>
            <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 56, flexDirection: f.dir }}>
              <figure
                style={{
                  flex: "1 1 460px",
                  margin: 0,
                  aspectRatio: "3 / 2",
                  background: "#121714",
                  border: "1px solid #1C231E",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: 18,
                  boxSizing: "border-box",
                }}
              >
                <figcaption className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "#8C958E" }}>
                  {f.photo}
                </figcaption>
              </figure>
              <div style={{ flex: "1 1 460px", minWidth: 0 }}>
                <p className="mono" style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "#8CC63F" }}>
                  FAMILY {f.n}
                </p>
                <h2
                  style={{
                    fontFamily: "'Archivo Variable', sans-serif",
                    fontStretch: "112%",
                    fontWeight: 700,
                    fontSize: "clamp(2rem, 3.4vw, 3rem)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.02em",
                    margin: "16px 0 24px",
                  }}
                >
                  {f.name}
                </h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
                  {f.items.map((c) => (
                    <span
                      key={c}
                      style={{ border: "1px solid #2E3830", fontSize: 14, padding: "6px 14px", borderRadius: 999 }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <p className="mono" style={{ margin: "0 0 12px", fontSize: 12, letterSpacing: "0.14em", color: "#8C958E" }}>
                  WHAT MATTERS WHEN WE MOVE IT
                </p>
                <ul style={{ margin: "0 0 32px", padding: 0, listStyle: "none", borderTop: "1px solid #1C231E" }}>
                  <li style={{ padding: "12px 0", borderBottom: "1px solid #1C231E", color: "#C7CCC8" }}>
                    [Handling point confirmed with the client]
                  </li>
                  <li style={{ padding: "12px 0", borderBottom: "1px solid #1C231E", color: "#C7CCC8" }}>
                    [Handling point confirmed with the client]
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="btn-g"
                  style={{
                    background: "#8CC63F",
                    color: "#0A0D0B",
                    textDecoration: "none",
                    fontWeight: 600,
                    fontSize: 15,
                    padding: "15px 22px",
                    borderRadius: 2,
                    display: "inline-block",
                  }}
                >
                  Move your {f.lower} with us →
                </Link>
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer active="industries" />
    </div>
  );
}
