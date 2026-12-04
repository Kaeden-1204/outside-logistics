import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
  turbopack: { root },
};

export default nextConfig;
