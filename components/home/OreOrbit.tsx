"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { OreScene } from "./oreScene";
import { FAMILIES } from "@/data/home";

export default function OreOrbit() {
  const cvRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = cvRef.current;
    if (!cv) return;
    const scene = new OreScene(cv);
    try {
      scene.start();
    } catch {
      scene.dispose();
    }
    return () => scene.dispose();
  }, []);

  return (
    <section id="tray" style={{ borderBottom: "1px solid #1C231E" }}>
      <div className="orbit-stage">
        <canvas
          ref={cvRef}
          role="img"
          aria-label="Twenty-two commodities, each shown as its own object, such as iron ore, coal, a steel coil, a container and a barrel, floating in an endless figure-of-eight loop. Hover one to read its name."
          style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", display: "block" }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse 40% 36% at 50% 48%, rgba(10,13,11,0.92) 0%, rgba(10,13,11,0.6) 60%, rgba(10,13,11,0) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 24px",
            pointerEvents: "none",
          }}
        >
          <div style={{ maxWidth: 720 }}>
            <p className="eb">What we move</p>
            <h2 className="h2" style={{ marginTop: 20 }}>
              Every commodity, <span style={{ color: "#8CC63F" }}>handled like it&apos;s ours.</span>
            </h2>
            <p style={{ margin: "24px auto 0", color: "#C7CCC8", maxWidth: 540 }}>
              Twenty-two commodities in four families. Each one has its own grade, handling and port
              rules, and we plan the channel around them.
            </p>
          </div>
        </div>
        <p
          className="mono"
          data-cap="1"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 20,
            textAlign: "center",
            margin: 0,
            fontSize: 12,
            letterSpacing: "0.14em",
            color: "#8C958E",
            pointerEvents: "none",
          }}
        >
          HOVER A COMMODITY TO READ ITS NAME
        </p>
      </div>
      <div className="wrap" style={{ paddingTop: "var(--sec-m)", paddingBottom: "var(--sec)" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
            gap: 32,
          }}
        >
          {FAMILIES.map(([name, items]) => (
            <div key={name} style={{ borderTop: "2px solid #8CC63F", paddingTop: 18 }}>
              <h3
                style={{
                  fontFamily: "'Archivo Variable', sans-serif",
                  fontStretch: "112%",
                  fontWeight: 700,
                  fontSize: 18,
                  margin: "0 0 16px",
                }}
              >
                {name}
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {items.map((c) => (
                  <Link key={c} href="/industries" className="pill">
                    <i />
                    {c}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p style={{ margin: "40px 0 0" }}>
          <Link href="/industries" style={{ fontWeight: 600 }}>
            All industries →
          </Link>
        </p>
      </div>
    </section>
  );
}
