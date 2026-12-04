import React, { useEffect, useState } from "react";
import { User, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
  DrawerClose,
} from "@/components/ui/drawer";
import { useTaxSimulator } from "@/hooks/useTaxSimulator";
import LoginModal from "@/components/common/LoginModal";

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { openModal } = useTaxSimulator();

  useEffect(() => {
    const updateScrollState = () => setHasScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    // Wait for the destination page and the mobile menu's scroll restoration.
    let frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(() => {
        const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
        if (location.hash) {
          document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior });
        } else {
          window.scrollTo({ top: 0, behavior });
        }
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, location.key]);

  const closeMenu = () => {
    setIsOpen(false);
  };
  
  const getActiveItem = () => {
    switch (location.pathname) {
      case "/":
        if (location.hash === "#especialidades") return "Especialidades";
        if (location.hash === "#contato") return "Contato";
        if (location.hash === "#quem-somos") return "Sobre Nós";
        if (location.hash === "#solucoes") return "Soluções";
        return "Início";
      case "/sobre-nos":
        return "Sobre Nós";
      case "/solucoes":
        return "Soluções";
      default:
        return "";
    }
  };

  const activeItem = getActiveItem();
  const aboutDestination = location.pathname === "/" ? "/#quem-somos" : "/sobre-nos";
  const solutionsDestination = location.pathname === "/" ? "/#solucoes" : "/solucoes";

  return (
    <>
      <nav className={`site-navbar fixed top-0 left-0 right-0 z-50 border-b border-white/15 ${hasScrolled ? "site-navbar--scrolled" : ""}`}>
        <div className="header-layout w-full max-w-[1440px] mx-auto px-5 py-4 h-[80px] flex gap-2 lg:gap-4 justify-between items-center max-sm:px-2.5">
          <Link to="/" onClick={closeMenu} className="header-brand" aria-label="Player Contabilidade — início">
            <span className="header-brand__float">
              <img
                src="/img/logo/logo-natal.svg"
                className="header-brand__image w-40 sm:w-48 h-16 object-contain"
                alt="Logo Player Contabilidade"
              />
            </span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="header-desktop hidden md:flex items-center whitespace-nowrap">
            <Link
              to="/"
              onClick={closeMenu}
              className={`cursor-pointer font-inter ${activeItem === "Início" ? "text-amber-500 text-lg font-bold" : "text-slate-100 text-lg font-medium"} leading-loose`}
            >
              Início
            </Link>
            <Link
              to={aboutDestination}
              className={`cursor-pointer font-inter ${activeItem === "Sobre Nós" ? "text-amber-500 text-lg font-bold" : "text-slate-100 text-lg font-medium"} leading-loose`}
            >
              Sobre Nós
            </Link>
            <Link
              to={solutionsDestination}
              className={`cursor-pointer font-inter ${activeItem === "Soluções" ? "text-amber-500 text-lg font-bold" : "text-slate-100 text-lg font-medium"} leading-loose`}
            >
              Soluções
            </Link>
            <Link
              to="/#especialidades"
              className={`cursor-pointer font-inter text-lg leading-loose ${activeItem === "Especialidades" ? "text-amber-500 font-bold" : "text-slate-100 font-medium"}`}
              onClick={closeMenu}
            >
              Especialidades
            </Link>
            <Link
              to="/#contato"
              className={`cursor-pointer font-inter text-lg leading-loose ${activeItem === "Contato" ? "text-amber-500 font-bold" : "text-slate-100 font-medium"}`}
              onClick={closeMenu}
            >
              Contato
            </Link>
            <a
              href="https://vagas.playercontabilidade.com/vagas"
              target="_blank"
              rel="noopener noreferrer"
              className="font-inter text-slate-100 text-lg font-medium leading-loose"
            >
              Vagas
            </a>
            
            <button className="btn-simulador" onClick={openModal}>
              <span className="glow"></span>
              <span className="glow"></span>
              <span className="glow"></span>
              <span className="glow"></span>
              <span className="label">Simulador Tributário</span>
            </button>
            
            <button 
              onClick={() => setIsLoginModalOpen(true)}
              aria-label="Acessar plataformas"
              className="header-account w-12 h-12 bg-gradient-to-br from-[#FFAA00] to-[#F88805] rounded-full relative flex items-center justify-center outline outline-[1.54px] outline-offset-[-1.54px] outline-[#F0C777] transition-transform duration-300 ease-in-out hover:scale-105"
            >
              <User size={24} className="text-black" />
            </button>
          </div>

          {/* Mobile Menu */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={() => setIsLoginModalOpen(true)}
              aria-label="Acessar plataformas"
              className="w-12 h-12 bg-gradient-to-br from-[#FFAA00] to-[#F88805] rounded-full relative flex items-center justify-center outline outline-[1.54px] outline-offset-[-1.54px] outline-[#F0C777] transition-transform duration-300 ease-in-out hover:scale-105"
            >
              <User size={20} className="text-black" />
            </button>
            
            <Drawer open={isOpen} onOpenChange={setIsOpen} preventScrollRestoration>
              <DrawerTrigger asChild>
                <button className="text-white p-2" aria-label="Abrir menu">
                  <Menu size={24} />
                </button>
              </DrawerTrigger>
              <DrawerContent className="bg-[#0e1c2c] backdrop-blur-[12px] border-white/20">
                <div className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white">Menu</h2>
                    <DrawerClose asChild>
                      <button className="text-white p-2" aria-label="Fechar menu">
                        <X size={24} />
                      </button>
                    </DrawerClose>
                  </div>
                  
                  <div className="space-y-4">
                    <Link
                      to="/"
                      className={`block py-3 font-inter text-lg ${activeItem === "Início" ? "text-amber-500 font-bold" : "text-slate-100 font-medium"}`}
                      onClick={closeMenu}
                    >
                      Início
                    </Link>
                    <Link
                      to={aboutDestination}
                      className={`block py-3 font-inter text-lg ${activeItem === "Sobre Nós" ? "text-amber-500 font-bold" : "text-slate-100 font-medium"}`}
                      onClick={() => setIsOpen(false)}
                    >
                      Sobre Nós
                    </Link>
                    <Link
                      to={solutionsDestination}
                      className={`block py-3 font-inter text-lg ${activeItem === "Soluções" ? "text-amber-500 font-bold" : "text-slate-100 font-medium"}`}
                      onClick={() => setIsOpen(false)}
                    >
                      Soluções
                    </Link>
                    <Link
                      to="/#especialidades"
                      className={`block py-3 font-inter text-lg cursor-pointer ${activeItem === "Especialidades" ? "text-amber-500 font-bold" : "text-slate-100 font-medium"}`}
                      onClick={closeMenu}
                    >
                      Especialidades
                    </Link>
                    <Link
                      to="/#contato"
                      className={`block py-3 font-inter text-lg cursor-pointer ${activeItem === "Contato" ? "text-amber-500 font-bold" : "text-slate-100 font-medium"}`}
                      onClick={closeMenu}
                    >
                      Contato
                    </Link>
                    <a
                      href="https://vagas.playercontabilidade.com/vagas"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block py-3 font-inter text-lg text-slate-100 font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      Vagas
                    </a>
                    
                    <button 
                      className="btn-simulador w-full mt-4"
                      onClick={() => {
                        openModal();
                        setIsOpen(false);
                      }}
                    >
                      <span className="glow"></span>
                      <span className="glow"></span>
                      <span className="glow"></span>
                      <span className="glow"></span>
                      <span className="label">Simulador Tributário</span>
                    </button>
                  </div>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </nav>
      
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
};

export default Navbar;
