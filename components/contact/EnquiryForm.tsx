"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Status = "idle" | "sending" | "done" | "error";

const STEP_NAMES = ["ABOUT YOU", "YOUR CARGO", "CHECK AND SEND"];
const BANDS = ["Under 10 kt", "10–50 kt", "50–200 kt", "200 kt–1 Mt", "Over 1 Mt"];

type EnquiryBody = {
  name: string;
  email: string;
  company: string;
  title: string;
  phone: string;
  commodity: string;
  origin: string;
  destination: string;
  tonnage: string;
  message: string;
  consent: boolean;
  marketing: boolean;
  website: string;
};

function buildBody(form: HTMLFormElement): EnquiryBody {
  const fd = new FormData(form);
  const v = (k: string) => String(fd.get(k) || "").trim();
  return {
    name: v("name"),
    email: v("email"),
    company: v("company"),
    title: v("title"),
    phone: v("phone"),
    commodity: v("commodity"),
    origin: v("origin"),
    destination: v("destination"),
    tonnage: v("tonnage"),
    message: v("message"),
    consent: fd.get("consent") === "on",
    marketing: fd.get("marketing") === "on",
    website: v("website"),
  };
}

const ghostBtn = {
  background: "none",
  border: 0,
  color: "#8CC63F",
  font: "inherit",
  cursor: "pointer",
} as const;

export default function EnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const valid = (n: number) => {
    const form = formRef.current;
    if (!form) return false;
    const els = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        `[data-step="${n}"] input, [data-step="${n}"] select, [data-step="${n}"] textarea`
      )
    );
    for (let i = 0; i < els.length; i++) {
      if (!els[i].checkValidity()) {
        els[i].reportValidity();
        return false;
      }
    }
    if (n === 3) {
      const c = form.querySelector<HTMLInputElement>('input[name="consent"]');
      if (c && !c.checked) {
        c.setCustomValidity("Please tick the box to agree to the privacy notice.");
        c.reportValidity();
        c.addEventListener("change", () => c.setCustomValidity(""), { once: true });
        return false;
      }
    }
    return true;
  };

  const send = () => {
    const form = formRef.current;
    if (!form) return;
    buildBody(form);
    setStatus("sending");
    setError("");
    timer.current = setTimeout(() => {
      setReference("OL-2026-0001");
      setStatus("done");
    }, 900);
  };

  const next = () => {
    if (!valid(step)) return;
    if (step === 3) send();
    else {
      setStep(step + 1);
      setStatus("idle");
    }
  };

  const back = () => {
    setStep(Math.max(1, step - 1));
    setStatus("idle");
  };

  const restart = () => {
    formRef.current?.reset();
    setStep(1);
    setStatus("idle");
    setReference("");
    setError("");
  };

  const done = status === "done";
  const busy = status === "sending";

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => e.preventDefault()}
      aria-label="Enquiry form"
      style={{
        flex: "999 1 560px",
        minWidth: 0,
        border: "1px solid #1C231E",
        background: "#0D110E",
        padding: "var(--card)",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      {done && (
        <div style={{ padding: "24px 0" }}>
          <p className="mono" style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "#8C958E" }}>
            YOUR REFERENCE
          </p>
          <p className="mono" style={{ margin: "12px 0 24px", fontSize: "clamp(28px, 9vw, 44px)", color: "#8CC63F", lineHeight: 1 }}>
            {reference}
          </p>
          <h2
            style={{
              fontFamily: "'Archivo Variable', sans-serif",
              fontStretch: "112%",
              fontWeight: 700,
              fontSize: 28,
              margin: "0 0 12px",
            }}
          >
            Thank you. Your enquiry is in.
          </h2>
          <p style={{ margin: "0 0 28px", color: "#C7CCC8" }}>
            We&apos;ve emailed you a copy. Expect a reply within one business day; quote your reference
            if you call.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link
              href="/#channel"
              className="btn-o"
              style={{
                border: "1px solid #3A443C",
                color: "#F2F1EC",
                textDecoration: "none",
                padding: "14px 20px",
                borderRadius: 2,
              }}
            >
              See how we work
            </Link>
            <button type="button" onClick={restart} style={{ ...ghostBtn, padding: "14px 8px" }}>
              Back to the form
            </button>
          </div>
        </div>
      )}
      {!done && (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <p className="mono" style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "#8CC63F" }}>
              STEP {step} / 3 · {STEP_NAMES[step - 1]}
            </p>
            <p className="mono" style={{ margin: 0, fontSize: 12, color: "#8C958E" }}>
              * required
            </p>
          </div>
          <div style={{ display: "flex", gap: 6, margin: "16px 0 36px" }} aria-hidden="true">
            <span style={{ flex: 1, height: 4, background: "#8CC63F" }} />
            <span style={{ flex: 1, height: 4, background: step >= 2 ? "#8CC63F" : "#2E3830" }} />
            <span style={{ flex: 1, height: 4, background: step >= 3 ? "#8CC63F" : "#2E3830" }} />
          </div>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }}
          />
          <div
            data-step="1"
            style={{
              display: step === 1 ? "grid" : "none",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
              gap: 20,
            }}
          >
            <label className="lb">
              Full name *
              <input className="in" name="name" type="text" autoComplete="name" required minLength={2} maxLength={120} />
            </label>
            <label className="lb">
              Work email *
              <input className="in" name="email" type="email" autoComplete="email" required maxLength={200} />
            </label>
            <label className="lb">
              Company *
              <input className="in" name="company" type="text" autoComplete="organization" required minLength={2} maxLength={160} />
            </label>
            <label className="lb">
              Job title
              <input className="in" name="title" type="text" autoComplete="organization-title" maxLength={120} />
            </label>
            <label className="lb">
              Phone
              <input className="in" name="phone" type="tel" autoComplete="tel" maxLength={40} />
            </label>
          </div>
          <div
            data-step="2"
            style={{ display: step === 2 ? "flex" : "none", flexDirection: "column", gap: 24 }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
                gap: 20,
              }}
            >
              <label className="lb">
                Commodity *
                <select className="in" name="commodity" required>
                  <option>Manganese</option>
                  <option>Iron ore</option>
                  <option>Coal</option>
                  <option>Chrome</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="lb">
                Origin (mine, siding or town) *
                <input className="in" name="origin" type="text" placeholder="e.g. Hotazel" required maxLength={160} />
              </label>
              <label className="lb">
                Destination (port or market) *
                <input className="in" name="destination" type="text" placeholder="e.g. Port of Ngqura" required maxLength={160} />
              </label>
            </div>
            <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
              <legend style={{ fontSize: 14, fontWeight: 500, marginBottom: 10 }}>Monthly tonnage *</legend>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {BANDS.map((b) => (
                  <label
                    key={b}
                    className="mono"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      border: "1px solid #3A443C",
                      padding: "10px 14px",
                      fontSize: 13,
                      borderRadius: 2,
                      cursor: "pointer",
                      minHeight: 44,
                      boxSizing: "border-box",
                    }}
                  >
                    <input type="radio" name="tonnage" value={b} required style={{ accentColor: "#8CC63F" }} />
                    {b}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="lb">
              Message (optional, up to 1,500 characters)
              <textarea className="in" name="message" rows={4} maxLength={1500} style={{ resize: "vertical" }} />
            </label>
          </div>
          <div
            data-step="3"
            style={{ display: step === 3 ? "flex" : "none", flexDirection: "column", gap: 20 }}
          >
            <dl
              className="mono"
              style={{
                margin: 0,
                display: "grid",
                gridTemplateColumns: "auto 1fr auto",
                gap: "12px 24px",
                fontSize: 14,
                borderTop: "1px solid #1C231E",
                paddingTop: 20,
              }}
            >
              <dt style={{ color: "#8C958E" }}>ABOUT YOU</dt>
              <dd style={{ margin: 0 }}>Your name, company and email</dd>
              <dd style={{ margin: 0 }}>
                <button type="button" onClick={() => setStep(1)} style={{ ...ghostBtn, padding: 4 }}>
                  Edit
                </button>
              </dd>
              <dt style={{ color: "#8C958E" }}>YOUR CARGO</dt>
              <dd style={{ margin: 0 }}>Commodity, route and tonnage band</dd>
              <dd style={{ margin: 0 }}>
                <button type="button" onClick={() => setStep(2)} style={{ ...ghostBtn, padding: 4 }}>
                  Edit
                </button>
              </dd>
            </dl>
            <label style={{ display: "flex", gap: 12, fontSize: 15, alignItems: "start" }}>
              <input
                type="checkbox"
                name="consent"
                style={{ accentColor: "#8CC63F", width: 20, height: 20, marginTop: 3 }}
              />
              <span>
                I agree to the <a href="#">privacy notice</a>. Outside Logistics uses these details only to
                answer this enquiry. *
              </span>
            </label>
            <label style={{ display: "flex", gap: 12, fontSize: 15, alignItems: "start", color: "#C7CCC8" }}>
              <input
                type="checkbox"
                name="marketing"
                style={{ accentColor: "#8CC63F", width: 20, height: 20, marginTop: 3 }}
              />
              <span>Send me occasional updates. You can unsubscribe at any time.</span>
            </label>
            <p className="mono" style={{ margin: 0, fontSize: 12, color: "#8C958E" }}>
              Protected by Cloudflare Turnstile.
            </p>
          </div>
          <p
            role="alert"
            style={{
              display: status === "error" ? "block" : "none",
              margin: "28px 0 0",
              padding: "14px 16px",
              border: "1px solid #8CC63F",
              color: "#F2F1EC",
              fontSize: 15,
            }}
          >
            {error}
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              marginTop: 36,
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              className="btn-o"
              onClick={back}
              disabled={busy}
              style={{
                background: "none",
                border: "1px solid #3A443C",
                color: "#F2F1EC",
                font: "inherit",
                fontSize: 15,
                padding: "14px 22px",
                borderRadius: 2,
                cursor: "pointer",
                visibility: step > 1 ? "visible" : "hidden",
              }}
            >
              ← Back
            </button>
            <button
              type="button"
              className="btn-g"
              onClick={next}
              disabled={busy}
              style={{
                background: "#8CC63F",
                border: 0,
                color: "#0A0D0B",
                font: "inherit",
                fontWeight: 600,
                fontSize: 15,
                padding: "14px 24px",
                borderRadius: 2,
                cursor: "pointer",
              }}
            >
              {busy ? "Sending…" : step === 3 ? "Send enquiry" : "Next step →"}
            </button>
          </div>
        </>
      )}
    </form>
  );
}
