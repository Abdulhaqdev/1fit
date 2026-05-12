import { ChatFab } from "@/components/ChatFab";
import { Navbar } from "@/components/Navbar";
import { BlueFeatureCards } from "@/components/sections/BlueFeatureCards";
import { DownloadCta, SiteFooter } from "@/components/sections/DownloadFooter";
import { HeroIntro } from "@/components/sections/HeroIntro";
import { HeroSubscription } from "@/components/sections/HeroSubscription";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LeisureSection } from "@/components/sections/LeisureSection";
import { Pricing } from "@/components/sections/Pricing";
import { Reviews } from "@/components/sections/Reviews";
import { ShowcaseTriple } from "@/components/sections/ShowcaseTriple";
import { SpaSection } from "@/components/sections/SpaSection";
import { SportsGrid } from "@/components/sections/SportsGrid";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSubscription />
        <HeroIntro />
        <BlueFeatureCards />
        <ShowcaseTriple />
        <SportsGrid />
        <LeisureSection />
        <SpaSection />
        <HowItWorks />
        <Pricing />
        <Reviews />
        <DownloadCta />
        <SiteFooter />
      </main>
      <ChatFab />
    </>
  );
}
