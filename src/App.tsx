import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WorkSection } from "@/components/WorkSection";
import { WhySection } from "@/components/WhySection";
import { PricingSection } from "@/components/PricingSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export function App() {
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );
  const [preselectedPackage, setPreselectedPackage] = useState<string | undefined>(
    undefined
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#fbfaf7] text-[#121212]">
        <Navbar />
        <main>
          <OrbitHero />
          <AboutSection />
          <ServicesSection onSelectService={setPreselectedService} />
          <WorkSection onInquireSimilar={setPreselectedService} />
          <WhySection />
          <PricingSection onSelectPackage={setPreselectedPackage} />
          <ProcessSection />
          <ContactSection
            preselectedService={preselectedService}
            preselectedPackage={preselectedPackage}
            onSelectPackage={setPreselectedPackage}
            onClearPackage={() => setPreselectedPackage(undefined)}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
