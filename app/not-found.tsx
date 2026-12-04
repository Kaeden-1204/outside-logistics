import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Outside Logistics | Page not found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="page"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 24,
        boxSizing: "border-box",
      }}
    >
      <div>
        <p className="eb">Error 404</p>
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
          Off the <span style={{ color: "#8CC63F" }}>line.</span>
        </h1>
        <p style={{ margin: "0 auto 32px", color: "#C7CCC8", maxWidth: 440 }}>
          This page is not on our channel. Head back to the start of the route.
        </p>
        <Link
          href="/"
          className="btn-g"
          style={{
            background: "#8CC63F",
            color: "#0A0D0B",
            textDecoration: "none",
            fontWeight: 600,
            padding: "16px 24px",
            borderRadius: 2,
            display: "inline-block",
          }}
        >
          Back to home →
        </Link>
      </div>
    </main>
  );
}
