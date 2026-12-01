
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowDown } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import SpecialtiesSection from "@/components/landing/SpecialtiesSection";
import AdvantagesSection from "@/components/landing/AdvantagesSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import BenefitsSection from "@/components/landing/BenefitsSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";
import CookieConsent from "@/components/common/CookieConsent";
import WhatsAppFloatingButton from "@/components/common/WhatsAppFloatingButton";
import { TaxSimulatorProvider } from "@/hooks/useTaxSimulator";
import TaxSimulatorModal from "@/components/forms/TaxSimulatorModal";
import { useTaxSimulator } from "@/hooks/useTaxSimulator";
import { Toaster } from "@/components/ui/toaster";

const IndexContent: React.FC = () => {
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
    <div className="w-full bg-white">
      <header 
        className="site-light relative min-h-[100vh] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/img/hero/hero-bg-ouro.png')" }}
      >
        <Navbar />
        <HeroSection />
      </header>
      
      <main>
        <div className="relative isolate overflow-hidden bg-[#0e1c2c] px-6 py-8 sm:py-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.1),transparent_70%)]" />
          <div className="relative mx-auto flex max-w-[1200px] items-center justify-center gap-4 sm:gap-8">
            <span aria-hidden="true" className="h-px min-w-0 flex-1 bg-gradient-to-r from-transparent to-amber-400/60" />
            <a
              href="#vantagens"
              onClick={(event) => {
                event.preventDefault();
                const section = document.getElementById("vantagens");
                section?.scrollIntoView({
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                });
                section?.focus({ preventScroll: true });
              }}
              className="group flex shrink-0 flex-col items-center gap-3 rounded-xl px-2 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200 sm:text-sm">Conheça as vantagens</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/60 bg-gradient-to-br from-amber-200/15 to-amber-500/5 text-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.12)] transition-colors group-hover:bg-amber-300/20">
                <ArrowDown size={20} aria-hidden="true" />
              </span>
            </a>
            <span aria-hidden="true" className="h-px min-w-0 flex-1 bg-gradient-to-l from-transparent to-amber-400/60" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent" />
        </div>
        <AdvantagesSection />
        <TestimonialsSection />
        <div className="bg-[#0e1c2c] px-6" aria-hidden="true">
          <div className="mx-auto h-px w-full max-w-[1200px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_10px_rgba(251,191,36,0.3)]" />
        </div>
        <SpecialtiesSection />
        <BenefitsSection />
        
        <CTASection />
      </main>
      
      <Footer />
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
