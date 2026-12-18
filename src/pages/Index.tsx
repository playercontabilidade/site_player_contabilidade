
import React, { useEffect } from "react";
import AOS from "aos";
import { useSeo } from "@/hooks/useSeo";
import { routeSeo } from "@/config/seo";
import "aos/dist/aos.css";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import SpecialtiesSection from "@/components/landing/SpecialtiesSection";
import AdvantagesSection from "@/components/landing/AdvantagesSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import BenefitsSection from "@/components/landing/BenefitsSection";
import StructureSection from "@/components/aboutus/StructureSection";
import { HomeAbout, HomeNumbers, HomeSimulator, HomeSolutions } from "@/components/landing/HomeEditorialSections";
import "@/styles/home-editorial.css";
import Footer from "@/components/landing/Footer";
import CookieConsent from "@/components/common/CookieConsent";
import WhatsAppFloatingButton from "@/components/common/WhatsAppFloatingButton";
import { TaxSimulatorProvider } from "@/hooks/useTaxSimulator";
import TaxSimulatorModal from "@/components/forms/TaxSimulatorModal";
import { useTaxSimulator } from "@/hooks/useTaxSimulator";
import { Toaster } from "@/components/ui/toaster";

const IndexContent: React.FC = () => {
  useSeo(routeSeo["/"]);
  const { isModalOpen, closeModal } = useTaxSimulator();
  
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out",
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <div className="player-home w-full bg-white">
      <header className="site-light relative">
        <Navbar />
        <HeroSection />
      </header>
      
      <main>
        <HomeNumbers />
        <SpecialtiesSection />
        <StructureSection editorial />
        <HomeAbout />
        <HomeSolutions />
        <AdvantagesSection />
        <HomeSimulator />
        <TestimonialsSection />
        <BenefitsSection />
        
      </main>
      
      <Footer tone="navy" editorial />
      <CookieConsent />
      <WhatsAppFloatingButton />
      <TaxSimulatorModal isOpen={isModalOpen} onClose={closeModal} />
      <Toaster />
    </div>
  );
};

const Index: React.FC = () => {
  return (
    <TaxSimulatorProvider>
      <IndexContent />
    </TaxSimulatorProvider>
  );
};

export default Index;
