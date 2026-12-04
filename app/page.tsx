import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroMap from "@/components/home/HeroMap";
import StatsStrip from "@/components/home/StatsStrip";
import DifferenceRows from "@/components/home/DifferenceRows";
import ChannelDiorama from "@/components/home/ChannelDiorama";
import OreOrbit from "@/components/home/OreOrbit";
import CustomerLed from "@/components/home/CustomerLed";
import ExperienceCards from "@/components/home/ExperienceCards";
import Partners from "@/components/home/Partners";
import ClosingCta from "@/components/home/ClosingCta";

export const metadata: Metadata = {
  title: "Outside Logistics | Home",
  description:
    "Your pit-to-port route to market. We design and run the whole rail and port channel, from siding to stockpile to vessel, for the mines, smelters and farms that move Africa.",
};

export default function Home() {
  return (
    <div id="top" className="page">
      <Header active="home" />
      <main id="main">
        <HeroMap />
        <StatsStrip />
        <DifferenceRows />
        <ChannelDiorama />
        <OreOrbit />
        <CustomerLed />
        <ExperienceCards />
        <Partners />
        <ClosingCta />
      </main>
      <Footer active="home" />
    </div>
  );
}
