"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { HeroScene } from "./heroScene";
import { OVERVIEW, STATIONS } from "@/data/home";

const dockLabels = [
  "Station 1, Siding design",
  "Station 2, Train loading",
  "Station 3, Rail channel",
  "Station 4, Port off-load",
  "Station 5, Stockpile and vessel",
  "Station 6, Customs and land-side",
];

export default function HeroMap() {
  const cvRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<HeroScene | null>(null);

  useEffect(() => {
    const cv = cvRef.current;
    if (!cv) return;
    const scene = new HeroScene(cv);
    sceneRef.current = scene;
    try {
      scene.start();
    } catch {
      scene.dispose();
    }
    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  function go(i: number) {
    sceneRef.current?.goTo(i, true);
  }

  return (
    <section aria-label="Pit-to-port route map" className="hero">
      <canvas
        ref={cvRef}
        role="img"
        aria-label="Illustrative live 3D map of southern Africa. A glowing rail route runs from an inland mine through six stations to a port and out to a vessel."
        style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", display: "block" }}
      />
      <div
        aria-hidden="true"
        className="hero-shade"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "linear-gradient(90deg, #0A0D0B 0%, rgba(10,13,11,0.86) 26%, rgba(10,13,11,0) 54%), linear-gradient(0deg, #0A0D0B 0%, rgba(10,13,11,0) 26%)",
        }}
      />

      {STATIONS.map((s, i) => (
        <span key={s.n} className="chip" data-chip={i} aria-hidden="true">
          <b>{String(i + 1).padStart(2, "0")}</b>
          {s.name}
        </span>
      ))}

      <div className="wrap hero-wrap">
        <div className="hero-copy">
          <p className="eb" style={{ display: "inline-flex", gap: 10, alignItems: "center" }}>
            <span style={{ width: 8, height: 8, background: "#8CC63F", display: "inline-block" }} />
            South Africa · SADC · Africa
          </p>
          <h1
            style={{
              fontFamily: "'Archivo Variable', sans-serif",
              fontStretch: "112%",
              fontWeight: 800,
              fontSize: "clamp(2.6rem, 5.6vw, 5.2rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              margin: "26px 0 24px",
            }}
          >
            Your <span style={{ color: "#8CC63F" }}>pit-to-port</span> route to market.
          </h1>
          <p style={{ maxWidth: 500, color: "#C7CCC8", margin: "0 0 36px" }}>
            We design and run the whole rail and port channel, from siding to stockpile to vessel,
            for the mines, smelters and farms that move Africa.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, pointerEvents: "auto" }}>
            <Link
              href="/services"
              className="btn-g"
              style={{
                background: "#8CC63F",
                color: "#0A0D0B",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 15,
                padding: "16px 24px",
                borderRadius: 2,
              }}
            >
              Explore services →
            </Link>
            <Link
              href="/contact"
              className="btn-o"
              style={{
                border: "1px solid #3A443C",
                background: "rgba(10,13,11,0.6)",
                color: "#F2F1EC",
                textDecoration: "none",
                fontWeight: 500,
                fontSize: 15,
                padding: "16px 24px",
                borderRadius: 2,
              }}
            >
              Talk to us
            </Link>
          </div>
        </div>

        <div className="mono hero-legend">
          <span>ILLUSTRATIVE · NOT TO SCALE · LIVE 3D</span>
          <br />
          <span style={{ color: "#F2F1EC" }}>■</span> MINE &nbsp; <span style={{ color: "#8CC63F" }}>○</span> PORT &nbsp;{" "}
          <span style={{ color: "#8CC63F" }}>━</span> CORRIDOR &nbsp; <span style={{ color: "#F2F1EC" }}>┅</span> CROSS-BORDER
          <br />
          <span>MOVE YOUR CURSOR OVER THE MAP</span>
        </div>

        <div className="hero-dock">
          <div style={{ flex: "1 1 460px", minWidth: 0 }}>
            <p
              className="mono"
              data-i="n"
              style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "#8CC63F" }}
            >
              {OVERVIEW.n}
            </p>
            <h2
              data-i="t"
              style={{
                fontFamily: "'Archivo Variable', sans-serif",
                fontStretch: "112%",
                fontWeight: 700,
                fontSize: 26,
                lineHeight: 1.15,
                margin: "8px 0",
              }}
            >
              {OVERVIEW.name}
            </h2>
            <p data-i="b" style={{ margin: 0, fontSize: 15, color: "#C7CCC8", maxWidth: 560 }}>
              {OVERVIEW.body}
            </p>
          </div>
          <dl
            className="mono"
            style={{
              flex: "1 1 240px",
              margin: 0,
              display: "grid",
              gridTemplateColumns: "auto 1fr",
              gap: "8px 20px",
              fontSize: 12,
              alignContent: "start",
            }}
          >
            <dt style={{ color: "#8C958E" }}>WE MANAGE</dt>
            <dd data-i="m" style={{ margin: 0 }}>{OVERVIEW.m}</dd>
            <dt style={{ color: "#8C958E" }}>YOU SEE</dt>
            <dd data-i="v" style={{ margin: 0 }}>{OVERVIEW.v}</dd>
            <dt style={{ color: "#8C958E" }}>NEXT</dt>
            <dd data-i="x" style={{ margin: 0 }}>{OVERVIEW.x}</dd>
          </dl>
          <div role="group" aria-label="Choose a station" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button type="button" className="dk ov" data-dk="-1" data-on="1" aria-label="Route overview" onClick={() => go(-1)}>
              Overview
            </button>
            {dockLabels.map((label, i) => (
              <button
                key={label}
                type="button"
                className="dk"
                data-dk={i}
                data-on="0"
                aria-label={label}
                onClick={() => go(i)}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
