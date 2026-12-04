import React from "react";
import { ArrowUpRight, Check, Landmark, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useTaxSimulator } from "@/hooks/useTaxSimulator";
import ScrollVideo from "./ScrollVideo";
import ScrollMetric from "./ScrollMetric";

const contactLink = (subject: string) => `https://wa.me/5511994453204?text=${encodeURIComponent(`Olá, vim do site da Player e gostaria de saber mais sobre ${subject}.`)}`;

export const HomeNumbers: React.FC = () => (
  <section id="numeros" className="home-numbers home-numbers--film" aria-labelledby="home-numbers-title">
    <div className="numbers-film__stage">
      <ScrollVideo src="/videos/numeros-scroll.mp4" mobileSrc="/videos/numeros-mobile-scroll.mp4" mobilePoster="/img/numeros-mobile-poster.webp" poster="/img/numbers/numeros-inicio.webp" sectionSelector=".home-numbers--film" className="numbers-film__video" mediaQuery="(min-width: 768px) and (min-height: 621px)" />
      <div className="numbers-film__shade" aria-hidden="true" />
      <div className="home-container">
        <div className="home-section-intro" data-aos="fade-up">
          <p className="home-kicker">Estratégia que se transforma em resultado</p>
          <h2 id="home-numbers-title" className="home-title">A Player em números.</h2>
        </div>
        <dl className="home-numbers-grid">
          {[
            ["01", "+1.600", "empresas atendidas"],
            ["02", "+R$ 20 mi", "economizados para clientes"],
            ["03", "+100", "especialistas no nosso time"],
            ["04", "Presença nacional", "Atendemos todos estados Brasileiros"],
          ].map(([number, value, label]) => (
            <div key={number} className="home-number" data-aos="fade-up">
              <span aria-hidden="true" className="home-number-index">{number}</span>
              <dt>{label}</dt>
              <dd className={number === "04" ? "home-number-national" : undefined}>{number === "01" ? <ScrollMetric value={1600} /> : number === "02" ? <ScrollMetric value={20} prefix="+R$ " suffix=" mi" /> : number === "03" ? <ScrollMetric value={100} /> : value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export const HomeAbout: React.FC = () => (
  <section id="quem-somos" className="home-about home-section" aria-labelledby="home-about-title">
    <div className="home-container home-about-grid">
      <div className="home-about-photo" data-aos="fade-up">
        <img src="/img/sobre-nos/equipe-fachada-bg.jpg" alt="Equipe da Player Contabilidade reunida em frente à sede em Palmas" loading="lazy" />
        <span className="home-photo-caption"><Landmark size={17} aria-hidden="true" /> De Palmas para todo o Brasil</span>
      </div>
      <div data-aos="fade-up">
        <p className="home-kicker">Quem somos</p>
        <h2 id="home-about-title" className="home-title">Perto de você.<br /><em>À frente do seu negócio.</em></h2>
        <p className="home-description">Unimos conhecimento contábil, tecnologia própria e atendimento próximo para ajudar empresas a crescer com organização e segurança.</p>
        <dl className="home-principles">
          <div><dt>Missão</dt><dd>Potencializar resultados empresariais com excelência contábil e consultoria estratégica.</dd></div>
          <div><dt>Visão</dt><dd>Ser o maior hub de negócios contábeis no estado do Tocantins até 2027.</dd></div>
          <div><dt>Valores</dt><dd>Foco no cliente, excelência, comprometimento, ética e inovação.</dd></div>
        </dl>
        <Link className="home-text-link" to="/sobre-nos">Conheça a Player <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </div>
  </section>
);

const solutions = [
  { title: "BPO Financeiro", description: "Mais organização para a rotina financeira e mais clareza para decidir.", features: ["Contas a pagar e receber", "Serviços de tesouraria", "Implementação de sistemas financeiros"] },
  { title: "Assessoria Contábil Completa", description: "Informações contábeis que apoiam a gestão e o desenvolvimento da empresa.", features: ["Relatórios gerenciais", "Análise financeira", "Gestão de ativos e passivos"] },
  { title: "Legalização", description: "Suporte para estruturar, regularizar e acompanhar as etapas do negócio.", features: ["Abertura e encerramento de empresas", "Certificado digital", "Marcas e patentes"] },
  { title: "Treinamentos", description: "Conhecimento para preparar sua equipe e fortalecer a operação.", features: ["Treinamento corporativo e financeiro", "Compliance e ética", "Inovação e reciclagem"] },
  { title: "Planejamento Tributário", description: "Uma estratégia tributária alinhada à realidade e aos objetivos da sua empresa.", features: ["Escolha do regime tributário", "Revisão e recuperação de impostos", "Consultoria fiscal e tributária"] },
];

export const HomeSolutions: React.FC = () => (
  <section id="solucoes" className="home-solutions home-section" aria-labelledby="home-solutions-title">
    <div className="home-container">
      <div className="home-section-intro home-intro-split" data-aos="fade-up">
        <div><p className="home-kicker">Soluções</p><h2 id="home-solutions-title" className="home-title">Contabilidade que trabalha<br /><em>pelo seu negócio.</em></h2></div>
        <Link to="/solucoes" className="home-text-link">Explore nossas soluções <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <div className="home-solutions-grid">
        {solutions.map(({ title, description, features }, index) => (
          <article key={title} className="home-solution-card" data-aos="fade-up">
            <span className="home-card-index">0{index + 1} / 05</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul>{features.map(feature => <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>)}</ul>
            <a className="home-text-link" href={contactLink(title)} target="_blank" rel="noopener noreferrer" aria-label={`Falar sobre ${title} pelo WhatsApp`}>Quero saber mais <ArrowUpRight size={18} aria-hidden="true" /></a>
          </article>
        ))}
        <div className="home-solution-card home-solution-card--cta" data-aos="fade-up">
          <Sparkles size={30} aria-hidden="true" />
          <h3>Qual é o próximo passo da sua empresa?</h3>
          <p>Vamos entender o seu momento e encontrar a solução para o seu negócio.</p>
          <a className="home-text-link" href={contactLink("as soluções para minha empresa")} target="_blank" rel="noopener noreferrer">Converse com a Player <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>
);

export const HomeSimulator: React.FC = () => {
  const { openModal } = useTaxSimulator();
  return (
    <section id="simulador" className="home-simulator home-section" aria-labelledby="home-simulator-title">
      <div className="home-container home-simulator-grid">
        <div data-aos="fade-up">
          <p className="home-kicker">Simulador tributário</p>
          <h2 id="home-simulator-title" className="home-title">Seu negócio pode estar<br /><em>pagando impostos a mais.</em></h2>
          <p className="home-description">Entenda melhor o cenário da sua empresa. Dê o primeiro passo para conversar com a Player sobre o seu planejamento tributário.</p>
          <button type="button" className="btn-simulador" onClick={openModal}>Iniciar simulação <ArrowUpRight size={18} aria-hidden="true" /></button>
        </div>
        <div className="home-simulator-note" data-aos="fade-up">
          <span className="home-note-icon"><ShieldCheck size={32} aria-hidden="true" /></span>
          <p className="home-kicker">Informação para decidir melhor</p>
          <h3>Estratégia começa<br />com conhecimento.</h3>
          <ul><li><Check size={17} aria-hidden="true" />Olhar para a realidade do seu negócio</li><li><Check size={17} aria-hidden="true" />Planejamento contábil e tributário</li><li><Check size={17} aria-hidden="true" />Atendimento com especialistas</li></ul>
        </div>
      </div>
    </section>
  );
};
