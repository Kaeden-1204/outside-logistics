import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/saira-stencil-one/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Outside Logistics",
  description:
    "An integrated rail and port logistics company designing transparent mine-to-port supply chains across South Africa, SADC and the wider continent.",
};

export const viewport: Viewport = {
  themeColor: "#0A0D0B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>
        <a href="#main" className="skip">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
