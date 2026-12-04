import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { EXPERIENCE, PORT_EXPERTISE, RAIL_EXPERTISE } from "@/data/about";

export const metadata: Metadata = {
  title: "Outside Logistics | About",
  description:
    "Experience from running the line at record scale, now working for your tonnage. Our mission is a seamless, efficient, cost-effective route to market.",
};

const eyebrow = { margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "#8CC63F" } as const;
const itemStyle = { padding: "14px 0", borderBottom: "1px solid #1C231E" } as const;
const listStyle = { listStyle: "none", margin: "24px 0 0", padding: 0, borderTop: "1px solid #1C231E" } as const;

export default function AboutPage() {
  return (
    <div id="top" className="page">
      <Header active="about" />
      <main id="main">
        <section style={{ borderBottom: "1px solid #1C231E" }}>
          <div className="wrap" style={{ paddingTop: "var(--pt)", paddingBottom: "var(--sec-m)" }}>
            <p className="mono" style={eyebrow}>ABOUT OUTSIDE LOGISTICS</p>
            <h1
              style={{
                fontFamily: "'Archivo Variable', sans-serif",
                fontStretch: "112%",
                fontWeight: 800,
                fontSize: "clamp(2.5rem, 5.2vw, 4.6rem)",
                lineHeight: 1,
                letterSpacing: "-0.02em",
                margin: "24px 0 0",
                maxWidth: 1100,
              }}
            >
              Experience from running the line at record scale,{" "}
              <span style={{ color: "#8CC63F" }}>now working for your tonnage.</span>
            </h1>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
                gap: 24,
                marginTop: 72,
              }}
            >
              <div style={{ border: "1px solid #1C231E", padding: "var(--card)", background: "#0D110E" }}>
                <p className="mono" style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "#8C958E" }}>
                  OUR MISSION
                </p>
                <h2
                  style={{
                    fontFamily: "'Archivo Variable', sans-serif",
                    fontStretch: "112%",
                    fontWeight: 700,
                    fontSize: 26,
                    lineHeight: 1.2,
                    margin: "16px 0",
                  }}
                >
                  A seamless, efficient, cost-effective route to market.
                </h2>
                <p style={{ margin: 0, color: "#C7CCC8" }}>
                  We design and run rail and port solutions with the best tools and methods available,
                  so logistics across South Africa, SADC and the continent is transparent and efficient.
                </p>
              </div>
              <div style={{ padding: "var(--card)", background: "#8CC63F", color: "#0A0D0B" }}>
                <p className="mono" style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em" }}>OUR GOAL</p>
                <h2
                  style={{
                    fontFamily: "'Archivo Variable', sans-serif",
                    fontStretch: "112%",
                    fontWeight: 800,
                    fontSize: 32,
                    lineHeight: 1.15,
                    margin: "16px 0 0",
                  }}
                >
                  The most efficient and reliable route to market for every commodity we move.
                </h2>
              </div>
            </div>
          </div>
        </section>

        <section style={{ padding: "var(--sec) 0", borderBottom: "1px solid #1C231E" }}>
          <div className="wrap">
            <p className="mono" style={eyebrow}>EXPERIENCE</p>
            <h2 className="h2a">Not theorists. Trailblazers.</h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
                gap: 1,
                background: "#1C231E",
                border: "1px solid #1C231E",
                marginTop: 56,
              }}
            >
              {EXPERIENCE.map((e) => (
                <article key={e.n} style={{ background: "#0A0D0B", padding: "36px 28px 40px" }}>
                  <p
                    className="mono"
                    style={{
                      margin: 0,
                      fontSize: 64,
                      lineHeight: 1,
                      color: "transparent",
                      WebkitTextStroke: "1px #8CC63F",
                    }}
                  >
                    {e.n}
                  </p>
                  <h3
                    style={{
                      fontFamily: "'Archivo Variable', sans-serif",
                      fontStretch: "112%",
                      fontWeight: 700,
                      fontSize: 22,
                      margin: "24px 0 10px",
                    }}
                  >
                    {e.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 15, color: "#8C958E" }}>{e.body}</p>
                </article>
              ))}
            </div>
            <p style={{ margin: "40px 0 0", maxWidth: 720, color: "#C7CCC8" }}>
              You deal with one accountable contact from the first call to the final vessel.
            </p>
          </div>
        </section>

        <section style={{ padding: "var(--sec) 0", borderBottom: "1px solid #1C231E" }}>
          <div
            className="wrap"
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 56 }}
          >
            <div>
              <p className="mono" style={eyebrow}>EXPERTISE · RAIL</p>
              <ul style={listStyle}>
                {RAIL_EXPERTISE.map((t) => (
                  <li key={t} style={itemStyle}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono" style={eyebrow}>EXPERTISE · PORT AND MARITIME</p>
              <ul style={listStyle}>
                {PORT_EXPERTISE.map((t) => (
                  <li key={t} style={itemStyle}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section style={{ padding: "var(--sec-m) 0" }}>
          <div
            className="wrap"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 40,
              justifyContent: "space-between",
              alignItems: "start",
            }}
          >
            <dl
              className="mono"
              style={{
                margin: 0,
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: "12px 32px",
                fontSize: 14,
              }}
            >
              <dt style={{ color: "#8C958E" }}>COMPANY</dt>
              <dd style={{ margin: 0 }}>Outside Logistics (Pty) Ltd</dd>
              <dt style={{ color: "#8C958E" }}>REG. NO.</dt>
              <dd style={{ margin: 0 }}>2025/291309/07</dd>
              <dt style={{ color: "#8C958E" }}>HEAD OFFICE</dt>
              <dd style={{ margin: 0 }}>63 Main Road, Claremont, Cape Town, 7708</dd>
              <dt style={{ color: "#8C958E" }}>INFO OFFICER</dt>
              <dd style={{ margin: 0 }}>[Name, per POPIA]</dd>
            </dl>
          </div>
        </section>
      </main>
      <Footer active="about" />
    </div>
  );
}
