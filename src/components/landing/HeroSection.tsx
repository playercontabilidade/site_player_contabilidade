
import React from "react";
import { ArrowUpRight, UsersRound } from "lucide-react";
import { useTaxSimulator } from "@/hooks/useTaxSimulator";
import HeroScrollFilm from "./HeroScrollFilm";

const HeroSection: React.FC = () => {
  const { openModal } = useTaxSimulator();

  return (
    <section className="player-hero player-hero--film" aria-labelledby="inicio-titulo">
      <div className="hero-film__stage">
      <HeroScrollFilm />
      <div className="hero-film__shade" aria-hidden="true" />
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
      </div>
      <div className="hero-film__scroll" aria-hidden="true"><span>Role para explorar</span><span className="hero-film__track"><span /></span></div>
      </div>
    </section>
  );
};

export default HeroSection;
