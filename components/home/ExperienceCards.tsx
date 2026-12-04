import Link from "next/link";
import { EXPERIENCE } from "@/data/home";

export default function ExperienceCards() {
  return (
    <section style={{ padding: "var(--sec) 0" }}>
    <div className="wrap">
    <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", justifyContent: "space-between", alignItems: "end", marginBottom: "56px" }}>
    <div><p className="eb">Experience · core log</p><h2 className="h2" style={{ marginTop: "20px" }}>Not theorists. Trailblazers.</h2></div>
    <Link href="/about" style={{ fontWeight: "600" }}>About Outside Logistics →</Link>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "24px" }}>
    {EXPERIENCE.map((e) => (
    <article key={e.n} className="rise" style={{ background: "#0D110E", border: "1px solid #1C231E", display: "grid", gridTemplateColumns: "18px 1fr", gap: "22px", padding: "28px 26px" }}>
    <span aria-hidden="true" style={{ borderRadius: "9px", background: e.c, boxShadow: "inset 4px 0 6px rgba(255,255,255,0.15), inset -4px 0 6px rgba(0,0,0,0.4)" }}></span>
    <div>
    <p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "#8CC63F" }}>CORE {e.n}</p>
    <h3 style={{ fontFamily: "'Archivo Variable', sans-serif", fontStretch: "112%", fontWeight: "700", fontSize: "24px", lineHeight: "1.15", margin: "12px 0 10px" }}>{e.title}</h3>
    <p style={{ margin: "0", fontSize: "15px", color: "#8C958E" }}>{e.body}</p>
    </div>
    </article>
    ))}
    </div>
    </div>
    </section>
  );
}
