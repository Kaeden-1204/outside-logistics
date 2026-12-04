export default function CustomerLed() {
  return (
    <section style={{ background: "#0D110E", borderTop: "1px solid #1C231E", borderBottom: "1px solid #1C231E", padding: "var(--sec) 0" }}>
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
    <figure style={{ flex: "1 1 480px", margin: "0", aspectRatio: "4 / 3", background: "#121714", border: "1px solid #1C231E", display: "flex", alignItems: "flex-end", padding: "20px", boxSizing: "border-box" }}>
    <figcaption className="mono" style={{ fontSize: "11px", letterSpacing: "0.12em", color: "#8C958E" }}>PHOTO · 24/7 CONTROL ROOM, OWN OR LICENSED IMAGE</figcaption>
    </figure>
    <div style={{ flex: "1 1 440px" }}>
    <p className="eb">Customer-Led Solutions</p>
    <h2 className="h2" style={{ marginTop: "20px" }}>Own your wagons. Own your slots. <span style={{ color: "#8CC63F" }}>Own your channel.</span></h2>
    <p style={{ color: "#C7CCC8", margin: "28px 0 32px" }}>Our CLS model ringfences wagons, trains and slots for the long term. The control tower tracks fleet, train and channel performance, so a deviation is caught before it costs you a vessel.</p>
    <ul style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #1C231E" }}>
    <li style={{ padding: "16px 0", borderBottom: "1px solid #1C231E", display: "flex", gap: "16px" }}><span className="mono" style={{ color: "#8CC63F", fontSize: "13px" }}>01</span>Clear visibility of every rail and port account</li>
    <li style={{ padding: "16px 0", borderBottom: "1px solid #1C231E", display: "flex", gap: "16px" }}><span className="mono" style={{ color: "#8CC63F", fontSize: "13px" }}>02</span>Re-engineered revenues and savings, shared with you</li>
    <li style={{ padding: "16px 0", borderBottom: "1px solid #1C231E", display: "flex", gap: "16px" }}><span className="mono" style={{ color: "#8CC63F", fontSize: "13px" }}>03</span>Algorithmic models for the best to-be channel</li>
    <li style={{ padding: "16px 0", borderBottom: "1px solid #1C231E", display: "flex", gap: "16px" }}><span className="mono" style={{ color: "#8CC63F", fontSize: "13px" }}>04</span>Built to work alongside the national rail and port operators</li>
    </ul>
    </div>
    </div>
    </section>
  );
}
