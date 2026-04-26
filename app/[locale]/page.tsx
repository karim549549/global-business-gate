import LandingHero from "@/components/home/LandingHero";
import IntroSection from "@/components/home/IntroSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhoWeAreSection from "@/components/home/WhoWeAreSection";
import OurValuesSection from "@/components/home/OurValuesSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import TrustedPartnersSection from "@/components/home/TrustedPartnersSection";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-white">
      <LandingHero />
      <IntroSection />
      <ServicesSection />
      <WhoWeAreSection />
      <OurValuesSection />
      <WhyUsSection />
      <TestimonialsSection />
      <TrustedPartnersSection />
    </div>
  );
}
