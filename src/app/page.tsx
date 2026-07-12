import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Replay } from "@/components/sections/Replay";
import { PhotoBand } from "@/components/sections/PhotoBand";
import { TrustSecurity } from "@/components/sections/TrustSecurity";
import { Pricing } from "@/components/sections/Pricing";
import { SocialProof } from "@/components/sections/SocialProof";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <div id="top">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Replay />
        <TrustSecurity />
        <PhotoBand />
        <Pricing />
        <SocialProof />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
