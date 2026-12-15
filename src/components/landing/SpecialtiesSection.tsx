
import React from "react";
import { ArrowUpRight, Building2, FlaskConical, Factory, Pill, Store, Truck } from "lucide-react";
import ScrollVideo from "./ScrollVideo";

const specialties = [
  {
    title: "Farmácias e Drogarias",
    icon: Pill,
    description: "Acompanhamento fiscal e contábil para organizar impostos, acompanhar resultados e apoiar a gestão de farmácias e drogarias.",
  },
  {
    title: "Farmácias de manipulação",
    icon: FlaskConical,
    description: "Orientação contábil e tributária que considera as particularidades da manipulação e a organização da operação.",
  },
  {
    title: "Distribuidoras",
    icon: Truck,
    description: "Apoio na organização fiscal das operações, no planejamento tributário e na leitura dos indicadores do negócio.",
  },
  {
    title: "Indústrias farmacêuticas",
    icon: Factory,
    description: "Planejamento contábil e tributário para acompanhar custos, obrigações e resultados da atividade industrial.",
  },
  {
    title: "Supermercados",
    icon: Store,
    description: "Suporte fiscal e contábil para organizar a rotina tributária, acompanhar custos e resultados e apoiar a gestão do seu supermercado.",
  },
  {
    title: "Materiais de Construção",
    icon: Building2,
    description: "Assessoria fiscal e contábil para organizar a rotina do comércio e oferecer mais clareza sobre os resultados da empresa.",
  },
];

const SpecialtiesSection: React.FC = () => {
  return (
    <section id="especialidades" aria-labelledby="especialidades-titulo" className="home-specialties home-specialties--film w-full site-navy scroll-mt-[100px]">
      <div className="specialties-film__stage">
        <ScrollVideo src="/videos/especialidades-scroll.mp4" mobileSrc="/videos/especialidades-mobile-scroll.mp4" mobilePoster="/img/especialidades-mobile-poster.webp" poster="/img/especialidades-poster.webp" sectionSelector=".home-specialties--film" />
        <div className="specialties-film__shade" aria-hidden="true" />
      <div className="specialties-film__content home-container">
        <div className="specialties-film__intro" data-aos="fade-up">
          <p className="site-accent text-sm font-semibold uppercase tracking-[0.16em] mb-4">Especialidades</p>
          <h2 id="especialidades-titulo" className="site-heading text-4xl md:text-[42px] font-bold leading-tight mb-5">
            Conhecimento do seu setor para cuidar do seu negócio
          </h2>
          <p className="site-copy text-lg leading-8">
            Cada segmento tem sua rotina e seus desafios. Conheça como a Player pode apoiar a gestão contábil e fiscal da sua empresa.
          </p>
        </div>

        <div className="specialties-film__cards grid grid-cols-1 sm:grid-cols-2 gap-6">
          {specialties.map(({ title, icon: Icon, description }) => (
            <a
              key={title}
              href={`https://wa.me/5511994453204?text=${encodeURIComponent(`Olá, vim do site. Gostaria de saber mais sobre contabilidade para ${title}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Conversar sobre ${title} pelo WhatsApp (abre em nova aba)`}
              className="group min-w-0 flex flex-col rounded-[20px] border border-white/15 bg-white/5 p-7 transition-colors duration-300 hover:border-amber-400/70 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400 mb-6">
                <Icon size={26} aria-hidden="true" />
              </span>
              <h3 className="text-white text-xl font-semibold leading-7 mb-3">{title}</h3>
              <p className="site-copy text-base leading-7 mb-6">{description}</p>
              <span className="site-accent mt-auto inline-flex items-center gap-2 text-sm font-semibold">
                Falar com um especialista <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
};

export default SpecialtiesSection;
