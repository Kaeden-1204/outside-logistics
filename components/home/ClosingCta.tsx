import Link from "next/link";

export default function ClosingCta() {
  return (
    <section style={{ background: "#8CC63F", color: "#0A0D0B", padding: "var(--sec) 0", position: "relative", overflow: "hidden" }}>
    <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}><g fill="none" stroke="#7DB534" strokeWidth="1.4"><path d="M900 200 C 900 120, 1040 80, 1140 110 S 1300 220, 1200 280 S 900 300, 900 200 Z"></path><path d="M840 200 C 840 80, 1040 20, 1170 70 S 1380 230, 1240 320 S 840 340, 840 200 Z"></path><path d="M770 200 C 770 30, 1040 -30, 1200 30 S 1450 240, 1280 370 S 770 380, 770 200 Z"></path></g></svg>
    <div className="wrap" style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "end", justifyContent: "space-between" }}>
    <div style={{ flex: "1 1 640px" }}>
    <p className="mono" style={{ margin: "0 0 20px", fontSize: "12px", letterSpacing: "0.14em" }}>STATION 06 / 06 · END OF LINE</p>
    <h2 style={{ fontFamily: "'Archivo Variable', sans-serif", fontStretch: "112%", fontWeight: "800", fontSize: "clamp(2.5rem, 5.5vw, 5rem)", lineHeight: "0.98", letterSpacing: "-0.02em", margin: "0" }}>Ready to move your tonnage?</h2>
    <p style={{ margin: "24px 0 0", maxWidth: "520px" }}>Tell us your commodity, origin and destination. We reply within one business day.</p>
    </div>
    <Link href="/contact" className="btn-d" style={{ background: "#0A0D0B", color: "#F2F1EC", textDecoration: "none", fontWeight: "600", padding: "18px 28px", borderRadius: "2px", display: "inline-block" }}>Start a conversation →</Link>
    </div>
    </section>
  );
}
