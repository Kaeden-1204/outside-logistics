import Link from "next/link";
import { STATS } from "@/data/home";

const logStyle = { margin: 0, fontSize: 11, letterSpacing: "0.14em", color: "#8C958E" } as const;
const linkStyle = { fontSize: 11, letterSpacing: "0.1em" } as const;

export default function StatsStrip() {
  return (
    <section aria-label="Track record" style={{ borderBottom: "1px solid #1C231E" }}>
      <div
        className="wrap"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))" }}
      >
        {STATS.map((s, i) => (
          <div
            key={s.log}
            className="stat"
            style={{
              padding: i === 0 ? "40px 24px 40px 0" : i === STATS.length - 1 ? "40px 0 40px 24px" : "40px 24px",
              borderRight: i === STATS.length - 1 ? undefined : "1px solid #1C231E",
            }}
          >
            <p className="mono" style={logStyle}>{s.log}</p>
            <p
              className="st"
              style={{ fontSize: 56, lineHeight: 1, margin: "12px 0 0", color: i === 0 ? "#8CC63F" : undefined }}
            >
              {s.value}
              {s.unit ? <span style={{ fontSize: 26 }}>{s.unit}</span> : null}
            </p>
            <p style={{ fontSize: 14, color: "#C7CCC8", margin: "14px 0 10px" }}>{s.text}</p>
            {s.note ? (
              <p className="mono" style={{ margin: 0, fontSize: 11, letterSpacing: "0.1em", color: "#8C958E" }}>
                {s.note}
              </p>
            ) : s.link && s.href ? (
              <Link href={s.href} className="mono" style={linkStyle}>{s.link}</Link>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
