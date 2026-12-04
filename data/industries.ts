export type IndustryFamily = {
  id: string;
  name: string;
  lower: string;
  photo: string;
  items: string[];
  n: string;
  dir: "row" | "row-reverse";
};

export const FAMILIES: IndustryFamily[] = [
  { id: "mining-minerals", name: "Mining and minerals", lower: "ore and minerals", photo: "PHOTO · ORE TRAIN AT A NORTHERN CAPE SIDING", items: ["Iron ore", "Coal", "Manganese", "Chrome", "Magnetite", "Copper", "Cobalt", "Lithium"] },
  { id: "bulk-industrial", name: "Bulk and industrial", lower: "bulk and industrial cargo", photo: "PHOTO · STEEL COIL ON FLAT WAGONS", items: ["Cement and lime", "Steel", "Automotive", "Containers"] },
  { id: "energy-chemicals", name: "Energy and chemicals", lower: "fuel and chemicals", photo: "PHOTO · TANK WAGONS AT A FUEL DEPOT", items: ["Fuel, domestic and cross-border", "Chemicals"] },
  { id: "agri-fmcg", name: "Agriculture and FMCG", lower: "agri and FMCG cargo", photo: "PHOTO · GRAIN LOADING AT A SILO", items: ["Timber", "Maize and wheat", "Barley", "Malt", "Hops", "Fruit", "FMCG", "Paper"] },
].map((f, i) => ({ ...f, n: "0" + (i + 1), dir: i % 2 ? ("row-reverse" as const) : ("row" as const) }));
