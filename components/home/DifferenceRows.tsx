import Link from "next/link";
import { TILES } from "@/data/home";

export default function DifferenceRows() {
  return (
    <section style={{ padding: "var(--sec) 0" }}>
      <div
        className="wrap"
        style={{ display: "flex", flexWrap: "wrap", gap: "56px 80px", alignItems: "flex-start" }}
      >
        <div className="sticky-col" style={{ flex: "1 1 340px" }}>
          <p className="eb">What makes us different</p>
          <h2 className="h2" style={{ marginTop: 20 }}>
            You take care of mining. We take care of the entire chain.
          </h2>
          <p style={{ color: "#8C958E", margin: "28px 0 0", maxWidth: 420 }}>
            Built on executive experience at South Africa&apos;s national rail and port operators, and
            focused on one thing: your tonnage.
          </p>
          <Link href="/services" style={{ display: "inline-block", marginTop: 32, fontWeight: 600 }}>
            All services →
          </Link>
        </div>
        <div style={{ flex: "2 1 640px", minWidth: 0, borderBottom: "1px solid #1C231E" }}>
          {TILES.map((t) => (
            <Link key={t.n} href="/services" className="row">
              <span className="rn">{t.n}</span>
              <span style={{ display: "block", minWidth: 0 }}>
                <span className="rt">{t.title}</span>
                <span className="rd">{t.body}</span>
              </span>
              <svg
                className="ri"
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={t.icon} />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
