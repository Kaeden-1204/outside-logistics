import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnquiryForm from "@/components/contact/EnquiryForm";

export const metadata: Metadata = {
  title: "Outside Logistics | Contact",
  description:
    "Tell us your tonnage, origin and destination. We come back with a first pit-to-port view within one business day.",
};

const label = {
  margin: "0 0 10px",
  fontSize: 12,
  letterSpacing: "0.14em",
  color: "#8C958E",
} as const;

export default function ContactPage() {
  return (
    <div id="top" className="page">
      <Header active="contact" />
      <main id="main">
        <section style={{ borderBottom: "1px solid #1C231E" }}>
          <div className="wrap" style={{ paddingTop: "var(--pt)", paddingBottom: 56 }}>
            <p className="mono" style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "#8CC63F" }}>
              CONTACT
            </p>
            <h1
              style={{
                fontFamily: "'Archivo Variable', sans-serif",
                fontStretch: "112%",
                fontWeight: 800,
                fontSize: "clamp(2.75rem, 6vw, 5rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                margin: "20px 0",
              }}
            >
              Let&apos;s build your <span style={{ color: "#8CC63F" }}>channel.</span>
            </h1>
            <p style={{ margin: 0, color: "#C7CCC8", maxWidth: 560 }}>
              Tell us your tonnage, origin and destination. We come back with a first pit-to-port view
              within one business day.
            </p>
          </div>
        </section>

        <section style={{ padding: "var(--sec-m) 0 var(--sec)" }}>
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 48, alignItems: "start" }}>
            <EnquiryForm />
            <aside
              style={{
                flex: "1 1 340px",
                display: "flex",
                flexDirection: "column",
                gap: 1,
                background: "#1C231E",
                border: "1px solid #1C231E",
              }}
            >
              <div style={{ background: "#0A0D0B", padding: "var(--card-s)" }}>
                <p className="mono" style={label}>ENQUIRIES</p>
                <a href="mailto:enquiries@outsidelogistics.co.za" style={{ fontSize: 17 }}>
                  enquiries@outsidelogistics.co.za
                </a>
                <br />
                <a href="tel:+27832813548" style={{ color: "#F2F1EC", textDecoration: "none" }}>
                  +27 83 281 3548
                </a>
              </div>
              <div style={{ background: "#0A0D0B", padding: "var(--card-s)" }}>
                <p className="mono" style={label}>HEAD OFFICE</p>
                <p style={{ margin: 0 }}>
                  63 Main Road, Claremont
                  <br />
                  Cape Town, 7708, South Africa
                </p>
              </div>
              <div style={{ background: "#0A0D0B", padding: "var(--card-s)" }}>
                <p className="mono" style={label}>HOURS</p>
                <p style={{ margin: 0 }}>[Office hours], SAST</p>
              </div>
              <div
                style={{
                  background: "#121714",
                  aspectRatio: "4 / 3",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 14,
                  padding: 24,
                  textAlign: "center",
                }}
              >
                <button
                  type="button"
                  className="btn-o"
                  style={{
                    background: "none",
                    border: "1px solid #8CC63F",
                    color: "#8CC63F",
                    font: "inherit",
                    fontSize: 14,
                    padding: "12px 20px",
                    borderRadius: 2,
                    cursor: "pointer",
                  }}
                >
                  Load map
                </button>
                <p style={{ margin: 0, fontSize: 13, color: "#8C958E", maxWidth: 260 }}>
                  Loads Google Maps and its cookies. <a href="#">Open address in maps ↗</a>
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer active="contact" />
    </div>
  );
}
