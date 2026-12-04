export const SERVICES: { n: string; title: string; line: string }[] = [
  ["Integrated channel design", "Algorithmic models take the as-is and design the best to-be for the whole mine-to-vessel chain."],
  ["Siding design, stockpile and train loading", "Siding layout and operations shaped around maintenance windows, neighbouring lines and rolling-stock cycles."],
  ["Cross-border rail and port integration", "Seamless hand-over from cross-border railways and ports, with several customers’ loads consolidated on one train."],
  ["Train off-loading and port stockpile", "Tippler and off-load planning, stockpile sequencing and blending at the terminal."],
  ["Vessel chartering and stevedoring", "Chartering, stevedoring and loading timed to your laycan, so the ship meets the stockpile."],
  ["Clearing, forwarding and SARS customs", "Documents, duties and clearances handled before the cargo reaches the quay."],
  ["AI-driven railway technology", "Models and tools that predict delays and keep every role player on the same KPIs."],
  ["Commodity trading and financing", "Trade and finance arrangements that move with the cargo, structured with approved partners."],
].map(([title, line], i) => ({ n: "0" + (i + 1), title, line }));
