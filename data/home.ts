export type Station = {
  n: string;
  name: string;
  body: string;
  m: string;
  v: string;
  x: string;
  ll: [number, number];
};

export type Overview = {
  n: string;
  name: string;
  body: string;
  m: string;
  v: string;
  x: string;
};

export const OVERVIEW: Overview = {
  n: "ROUTE OVERVIEW",
  name: "Pit to port, live",
  body: "Pick a station to fly the camera along the channel, or let the tour run.",
  m: "Mine to vessel",
  v: "One accountable channel",
  x: "01 · Siding design",
};

export const STATIONS: Station[] = [
  { n: "STATION 01 / 06", name: "Siding design", body: "End-to-end design starts at the siding, so the whole channel is planned before the first wagon is loaded.", m: "Siding loading design", v: "A channel built around your tonnage", x: "02 · Train loading", ll: [27.7, -12.6] },
  { n: "STATION 02 / 06", name: "Train loading", body: "Train booking and slot management, so loading, departure and path line up.", m: "Train booking, slots", v: "Loading and departure status", x: "03 · Rail channel", ll: [28.1, -15.2] },
  { n: "STATION 03 / 06", name: "Rail channel", body: "Siding-to-port channel modelling, train booking, slot management and loaded turnaround, planned around maintenance windows and neighbouring railways.", m: "Train booking, slots, turnaround", v: "Live KPIs per role player", x: "04 · Port off-load", ll: [28.9, -22.0] },
  { n: "STATION 04 / 06", name: "Port off-load", body: "Off-load at the port is planned against stockpile space and the vessel window.", m: "Off-load and stockpile space", v: "Off-load progress, train by train", x: "05 · Stockpile and vessel", ll: [30.9, -27.2] },
  { n: "STATION 05 / 06", name: "Stockpile and vessel", body: "Stockpile management, stevedoring, vessel chartering and laycan synchronisation.", m: "Stockpile, stevedoring, chartering", v: "Laycan against stock position", x: "06 · Customs and land-side", ll: [32.1, -28.85] },
  { n: "STATION 06 / 06", name: "Customs and land-side", body: "Customs and overseas land-side arrangements, so the cargo clears on the far side as well.", m: "Customs and land-side", v: "Hand-over status to the end of the chain", x: "Back to the overview", ll: [37.2, -29.9] },
];

export const FAMILIES: [string, string[]][] = [
  ["Mining and minerals", ["Iron ore", "Coal", "Manganese", "Chrome", "Magnetite", "Copper", "Cobalt", "Lithium"]],
  ["Bulk and industrial", ["Cement and lime", "Steel", "Automotive", "Containers"]],
  ["Energy and chemicals", ["Fuel", "Chemicals"]],
  ["Agriculture and FMCG", ["Timber", "Maize and wheat", "Barley", "Malt", "Hops", "Fruit", "FMCG", "Paper"]],
];

export const TILES = [
  { n: "01", title: "Rail channel design", body: "Siding-to-port modelling, train booking, slot management and loaded turnaround.", icon: "M7 3h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM5 10h14M9 13h.01M15 13h.01M8 19l-2 2M16 19l2 2" },
  { n: "02", title: "Port and vessel", body: "Stockpile management, stevedoring, vessel chartering and laycan synchronisation.", icon: "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7v14M5 12a7 7 0 0 0 14 0M8 10h8" },
  { n: "03", title: "24/7 control tower", body: "KPI tracking across mine, rail, port and vessel, with deviation management.", icon: "M3 12h4l3-7 4 14 3-7h4" },
  { n: "04", title: "Customer-Led Solutions", body: "Ringfenced wagons, trains and slots: long-term security for your supply chain.", icon: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zM9 12l2 2 4-4" },
  { n: "05", title: "Pit-to-port integration", body: "End-to-end design, from siding loading to overseas land-side arrangements.", icon: "M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM18 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM8 6h5a3.5 3.5 0 0 1 0 7h-2a3.5 3.5 0 0 0 0 7h5" },
  { n: "06", title: "Cross-border reach", body: "Rail and port integration across SADC and the wider continent.", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" },
];

export const STRATA = [
  { n: "01", name: "Siding design" },
  { n: "02", name: "Train loading" },
  { n: "03", name: "Rail channel" },
  { n: "04", name: "Port off-load" },
  { n: "05", name: "Stockpile and vessel" },
  { n: "06", name: "Customs and land-side" },
];

export const EXPERIENCE = [
  { n: "01", title: "National rail", body: "Executive experience inside the national freight rail operator, through a record-tonnage year.", c: "#8CC63F" },
  { n: "02", title: "Ports and terminals", body: "First-hand knowledge of bulk terminals, stockpiles, stevedoring and vessel loading.", c: "#F2F1EC" },
  { n: "03", title: "Across borders", body: "Working knowledge of SADC rail and port interchange, from the Copperbelt to the coast.", c: "#5A6A5E" },
];

export const CLS_POINTS = [
  { n: "01", text: "Clear visibility of every rail and port account" },
  { n: "02", text: "Re-engineered revenues and savings, shared with you" },
  { n: "03", text: "Algorithmic models for the best to-be channel" },
  { n: "04", text: "Built to work alongside the national rail and port operators" },
];

export const STATS = [
  { log: "LOG 01 · RECORD", value: "226.3", unit: " Mt", text: "A national rail record in 2017/18, set by a team our leadership ran.", note: "SOURCE: [TO CONFIRM]" },
  { log: "LOG 02 · HAND-OVERS", value: "06", unit: "", text: "Stations in one accountable channel, siding to vessel." },
  { log: "LOG 03 · WATCH", value: "24/7", unit: "", text: "Control tower watching fleet, train and channel performance.", link: "HOW IT WORKS ↗", href: "/services" },
  { log: "LOG 04 · RANGE", value: "20+", unit: "", text: "Commodities across four families, from iron ore to hops." },
];
