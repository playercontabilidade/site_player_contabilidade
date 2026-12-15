import { ArrowUpRight, Facebook, Headphones, Instagram, Linkedin, Mail, Phone, Youtube, AlertTriangle } from "lucide-react";
import ScrollVideo from "./ScrollVideo";

const channels = [
  { label: "WhatsApp", value: "(11) 99445-3204", href: "https://wa.me/5511994453204", icon: Phone },
  { label: "0800", value: "0800 800 1385", href: "tel:+558008001385", icon: Phone },
  { label: "Telefone", value: "(61) 3995-0174", href: "tel:+556139950174", icon: Phone },
  { label: "E-mail", value: "bemvindo@playercontabilidade.com", href: "mailto:bemvindo@playercontabilidade.com", icon: Mail },
];
const socialLinks = [
  { label: "Instagram", username: "@PlayerContabilidade", href: "https://www.instagram.com/playercontabilidade/", icon: Instagram },
  { label: "Facebook", username: "/PlayerContabilidade", href: "https://pt-br.facebook.com/playercontabilidade/", icon: Facebook },
  { label: "YouTube", username: "@playercontabilidade", href: "https://www.youtube.com/@playercontabilidade", icon: Youtube },
  { label: "LinkedIn", username: "Player Contabilidade", href: "https://br.linkedin.com/company/player-contabilidade", icon: Linkedin },
];

export default function HomeContact() {
  return (
    <section id="contato" className="home-contact-film" aria-labelledby="home-contact-title">
      <div className="contact-film__stage">
        <ScrollVideo src="/videos/contato-scroll.mp4" mobileSrc="/videos/contato-mobile-scroll.mp4" mobilePoster="/img/contato-mobile-poster.webp" poster="/img/contato-poster.webp" sectionSelector=".home-contact-film" className="contact-film__video" mediaQuery="(min-width: 768px)" desktopEndHold={0.15} />
        <div className="contact-film__shade" aria-hidden="true" />
        <div className="contact-film__content home-container">
          <div className="contact-film__intro">
            <p className="home-kicker">Contato</p>
            <h2 id="home-contact-title" className="home-title">O próximo passo começa<br /><em>com uma conversa.</em></h2>
            <p className="home-description">Fale com a Player e conte o que sua empresa precisa.</p>
          </div>
          <div className="contact-film__columns">
            <div>
              <h3>Atendimento</h3>
              <ul className="contact-film__channels">
                {channels.map(({ label, value, href, icon: Icon }) => (
                  <li key={label}>
                    <a href={href} {...(href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      <span><Icon size={17} aria-hidden="true" />{label}</span><strong>{value}</strong>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="contact-film__support">
                <a href="https://wa.me/08008001385" target="_blank" rel="noopener noreferrer"><Headphones size={17} aria-hidden="true" /> SAC</a>
                <a href="https://wa.me/08008001385" target="_blank" rel="noopener noreferrer"><AlertTriangle size={17} aria-hidden="true" /> Denuncie</a>
              </div>
            </div>
            <div>
              <h3>Acompanhe a Player</h3>
              <ul className="contact-film__socials">
                {socialLinks.map(({ label, username, href, icon: Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} da Player Contabilidade (abre em nova aba)`}>
                      <Icon size={22} aria-hidden="true" /><span><strong>{label}</strong><small>{username}</small></span><ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
