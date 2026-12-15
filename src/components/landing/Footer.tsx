
import React from "react";
import { Phone, Mail, Instagram, Facebook, Youtube, Linkedin, MapPin, Headphones, AlertTriangle } from "lucide-react";
import HomeContact from "./HomeContact";
import InstitutionalFooter from "./InstitutionalFooter";
import HomeLocation from "./HomeLocation";

// Escala por selo para que todos tenham a mesma altura visível (cada PNG tem margens diferentes).
const SEAL_SCALE = [1.15, 1.07, 1.09, 1.15, 1.12, 1.15, 1.12, 1.09, 1.09];

const Footer: React.FC<{ tone?: "light" | "navy"; editorial?: boolean }> = ({ tone = "light", editorial = false }) => {
  if (editorial) return <><HomeContact /><HomeLocation /><InstitutionalFooter tone={tone} /></>;
  return (
    <footer id="contato" className={`w-full scroll-mt-[100px] site-${tone}`}>
      <div className="w-full max-w-[1440px] mx-auto pt-[77px] pb-0 px-[53px] max-sm:pt-10 max-sm:px-5">
        <div className="footer-columns flex justify-between mb-[50px] max-md:flex-col max-md:items-center max-md:gap-10">
          {/* Primeira coluna - Logo e certificações */}
          <div className="w-72 max-md:w-full" data-aos="fade-up">
            <a
              href="https://www.instagram.com/playercontabilidade/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-brand block w-fit rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500 focus-visible:outline-offset-4"
              aria-label="Instagram da Player Contabilidade (abre em nova aba)"
            >
              <img
                src={tone === "light" ? "/img/logo/logo-rodape-escura.svg" : "/img/logo/logo-rodape.png"}
                className="w-[276px] h-[90px] object-contain object-left mb-[13px]"
                alt="Player Contabilidade"
              />
            </a>
            <div className="site-copy text-base font-normal font-inter leading-[22.72px] mb-[13px] max-md:text-sm max-sm:text-xs">
              <span>
                "Sem dados você é apenas uma pessoa qualquer com uma
                opinião."
              </span>
              <br />
              <strong>
                William Edwards Deming
              </strong>
            </div>
            <div className="grid grid-cols-3 gap-2.5 mb-4">
              {Array.from({ length: 9 }, (_, i) => (
                <img
                  key={i + 1}
                  src={`/img/selos/selo-${i + 1}.png`}
                  className="w-11 h-11"
                  style={{ transform: `scale(${SEAL_SCALE[i]})` }}
                  alt={`Selo ${i + 1}`}
                />
              ))}
            </div>
          </div>
          
          {/* Segunda coluna - Informações de contato */}
          <div className="w-80 max-md:w-full" data-aos="fade-up" data-aos-delay="200">
            <div className="flex items-center gap-2 mb-6">
              <Phone size={20} className="site-accent flex-shrink-0" />
              <div className="site-copy text-base font-normal font-inter max-md:text-sm max-sm:text-xs">
                0800 800 1385
              </div>
            </div>
            <div className="flex items-center gap-2 mb-6">
              <Phone size={20} className="site-accent flex-shrink-0" />
              <div className="site-copy text-base font-normal font-inter max-md:text-sm max-sm:text-xs">
                (61) 3995-0174
              </div>
            </div>
            <div className="flex items-center gap-2 mb-6">
              <Mail size={20} className="site-accent flex-shrink-0" />
              <div className="site-copy text-base font-normal font-inter max-md:text-sm max-sm:text-xs">
                bemvindo@playercontabilidade.com
              </div>
            </div>
            <a
              href="https://www.instagram.com/playercontabilidade/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 mb-6"
              aria-label="Instagram da Player Contabilidade (abre em nova aba)"
            >
              <Instagram size={20} className="site-accent flex-shrink-0" />
              <div className="site-copy text-base font-normal font-inter max-md:text-sm max-sm:text-xs">
                @PlayerContabilidade
              </div>
            </a>
            <a
              href="https://pt-br.facebook.com/playercontabilidade/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 mb-6"
              aria-label="Facebook da Player Contabilidade (abre em nova aba)"
            >
              <Facebook size={20} className="site-accent flex-shrink-0" />
              <div className="site-copy text-base font-normal font-inter max-md:text-sm max-sm:text-xs">
                /PlayerContabilidade
              </div>
            </a>
            
            <a
              href="https://www.youtube.com/@playercontabilidade"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 mb-6"
              aria-label="YouTube da Player Contabilidade (abre em nova aba)"
            >
              <Youtube size={20} className="site-accent flex-shrink-0" />
              <div className="site-copy text-base font-normal font-inter max-md:text-sm max-sm:text-xs">
                @playercontabilidade
              </div>
            </a>

            <a
              href="https://br.linkedin.com/company/player-contabilidade"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 mb-6"
              aria-label="LinkedIn da Player Contabilidade (abre em nova aba)"
            >
              <Linkedin size={20} className="site-accent flex-shrink-0" />
              <div className="site-copy text-base font-normal font-inter max-md:text-sm max-sm:text-xs">
                Player Contabilidade
              </div>
            </a>

            {/* Botões SAC e Denuncie */}
            <div className="flex gap-3 mt-4">
              <a 
                href="https://wa.me/08008001385"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 rounded-lg px-3 py-2 transition-all duration-300 hover:bg-amber-500/30"
              >
                <Headphones size={16} className="site-accent" />
                <span className="site-accent text-sm font-medium">SAC</span>
              </a>
              
              <a 
                href="https://wa.me/08008001385"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-red-500/20 border border-red-500/30 rounded-lg px-3 py-2 transition-all duration-300 hover:bg-red-500/30"
              >
                <AlertTriangle size={16} className="site-danger" />
                <span className="site-danger text-sm font-medium">Denuncie</span>
              </a>
            </div>
          </div>
          
          {/* Terceira coluna - Sede */}
          <div className="w-80 max-md:w-full" data-aos="fade-up" data-aos-delay="400">
            <div className="flex gap-4 mb-[19px]">
              <MapPin size={20} className="site-accent flex-shrink-0 mt-1" />
              <div className="w-72">
                <span className="site-copy text-base font-bold font-inter max-md:text-sm max-sm:text-xs">
                  Sede:
                </span>
                <br />
                <span className="site-copy text-base font-normal font-inter max-md:text-sm max-sm:text-xs">
                  Avenida Siqueira Campos, 5391, Palmas, Tocantins
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright section */}
        <div className="footer-copyright w-full h-16 bg-transparent">
          <div className="w-full max-w-[503px] mx-auto py-[15px] text-center site-muted text-base font-normal font-inter max-md:text-sm max-sm:text-xs">
            <span>
              Copyright © 2026 - Player Contabilidade | CNPJ 47.799.371/0001-49
            </span>
            <br />
            <span>
              CRC - TO 006691/O-7 | CRC - TO 000781/O-6 | CRA - TO 20-03828
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
