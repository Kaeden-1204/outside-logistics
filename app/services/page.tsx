import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Outside Logistics | Services",
  description:
    "Eight services, one channel. Take one stage or the whole line: every service plugs into the same control tower, so nothing falls between siding, rail, port and ship.",
};

export default function ServicesPage() {
  return (
    <div id="top" className="page">
      <Header active="services" />
      <main id="main">
        <section style={{ borderBottom: "1px solid #1C231E" }}>
          <div
            className="wrap"
            style={{
              paddingTop: "var(--pt)",
              paddingBottom: 72,
              display: "flex",
              flexWrap: "wrap",
              gap: "32px 64px",
              alignItems: "end",
            }}
          >
            <div style={{ flex: "2 1 560px" }}>
              <p className="mono" style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "#8CC63F" }}>
                SERVICES · 08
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
                }}
              >
                Eight services. <span style={{ color: "#8CC63F" }}>One channel.</span>
              </h1>
            </div>
            <p style={{ flex: "1 1 320px", margin: 0, color: "#C7CCC8" }}>
              Take one stage or the whole line. Every service plugs into the same control tower, so
              nothing falls between siding, rail, port and ship.
            </p>
          </div>
        </section>

        <section aria-label="All services" style={{ padding: "24px 0 120px" }}>
          <div className="wrap">
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {SERVICES.map((s) => (
                <li key={s.n} className="svc-li">
                  <div className="svc">
                    <span className="mono sn">{s.n}</span>
                    <span
                      style={{
                        flex: "1 1 380px",
                        fontFamily: "'Archivo Variable', sans-serif",
                        fontStretch: "112%",
                        fontWeight: 700,
                        fontSize: "clamp(1.4rem, 2.4vw, 2rem)",
                        lineHeight: 1.15,
                      }}
                    >
                      {s.title}
                    </span>
                    <span className="sl">{s.line}</span>
                  </div>
                  <div aria-hidden="true" className="svc-img">
                    <span className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "#8C958E" }}>
                      HOVER IMAGE · SHIPLOADER AT BERTH
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section style={{ background: "#0D110E", borderTop: "1px solid #1C231E", padding: "var(--sec-m) 0" }}>
          <div
            className="wrap"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 32,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ flex: "1 1 520px" }}>
              <p className="mono" style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "#8CC63F" }}>
                NOT SURE WHERE TO START?
              </p>
              <h2 className="h2a" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
                Tell us the cargo. We&apos;ll map the channel.
              </h2>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link
                href="/contact"
                className="btn-g"
                style={{
                  background: "#8CC63F",
                  color: "#0A0D0B",
                  textDecoration: "none",
                  fontWeight: 600,
                  padding: "16px 24px",
                  borderRadius: 2,
                }}
              >
                Start a project →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer active="services" />
    </div>
  );
}
