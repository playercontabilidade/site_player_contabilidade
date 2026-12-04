
import React from "react";
import { ArrowUpRight, UsersRound } from "lucide-react";
import { useTaxSimulator } from "@/hooks/useTaxSimulator";

const HeroSection: React.FC = () => {
  const { openModal } = useTaxSimulator();

  return (
    <section className="player-hero" aria-labelledby="inicio-titulo">
      <div className="player-hero__orbit" aria-hidden="true" />
      <div className="player-hero__layout">
          <div className="player-hero__copy">
            <p className="player-hero__eyebrow">Uma contabilidade que te entende</p>
            <h1 id="inicio-titulo" className="player-hero__title">
              Somos cientistas da <span>riqueza</span> e da <span>prosperidade</span>
            </h1>
            
            <p className="player-hero__description">
              Contabilidade estratégica, tecnologia própria e atendimento próximo para organizar sua gestão e apoiar o crescimento da sua empresa.
            </p>

            <div className="player-hero__proof">
              <span className="player-hero__proof-icon" aria-hidden="true"><UsersRound size={24} /></span>
              <div>
                <strong>+1.600 empresas</strong>
                <span>atendidas em todo o Brasil</span>
              </div>
            </div>
            
            <div className="player-hero__actions">
              <button 
                onClick={openModal}
                className="btn-simulador player-hero__simulator"
              >
                <span className="glow"></span>
                <span className="glow"></span>
                <span className="glow"></span>
                <span className="glow"></span>
                <span className="label">Simulador Tributário</span>
              </button>
              
              <a 
                href="https://wa.me/5511994453204?text=Ol%C3%A1%2C%20vim%20do%20site.%20Pode%20me%20ajudar%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="player-hero__contact"
              >
                Entrar em contato <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            
          </div>
          <div className="player-hero__visual">
            <div className="player-hero__gold-disc" aria-hidden="true" />
            <div className="player-hero__navy-arc player-hero__navy-arc--first" aria-hidden="true" />
            <div className="player-hero__navy-arc player-hero__navy-arc--second" aria-hidden="true" />
            <img
              src="/img/hero/player-retrato-recorte.png"
              width={1024}
              height={1536}
              alt="Mulher com camisa da Player Contabilidade segurando um celular"
              className="player-hero__portrait"
              loading="eager"
              decoding="async"
            />
          </div>
      </div>
    </section>
  );
};

export default HeroSection;
