import { ArrowUpRight, MapPin } from "lucide-react";

const address = "Avenida Siqueira Campos, 5391, Palmas, Tocantins";
// Same public map query used by the reference site's location section.
const mapSource = "https://www.google.com/maps?q=Player%20Contabilidade%2C%20Avenida%20Siqueira%20Campos%2C%205391%2C%20Palmas%20-%20TO&z=17&output=embed";
const mapLink = "https://www.google.com/maps/search/?api=1&query=Player%20Contabilidade%2C%20Avenida%20Siqueira%20Campos%2C%205391%2C%20Palmas%20-%20TO";

export default function HomeLocation() {
  return (
    <section id="localizacao" className="home-location home-section" aria-labelledby="home-location-title">
      <div className="home-container">
        <div className="home-section-intro" data-aos="fade-up">
          <p className="home-kicker home-location__kicker"><MapPin size={16} fill="currentColor" strokeWidth={1.5} aria-hidden="true" /><span>Nossa localização</span></p>
          <h2 id="home-location-title" className="home-title">Venha conhecer<br /><em>nossa sede em Palmas.</em></h2>
          <p className="home-description">Nossa sede fica em Palmas, capital do Tocantins. É de lá que a Player atende empresas em todos os estados brasileiros.</p>
        </div>
        <div className="home-location__map">
          <iframe src={mapSource} title="Mapa da sede da Player Contabilidade em Palmas" width="1200" height="352" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
          <a className="home-location__map-link" href={mapLink} target="_blank" rel="noopener noreferrer" aria-label="Abrir a localização da Player Contabilidade no Google Maps (abre em nova aba)"><span>Abrir no Maps</span></a>
        </div>
        <div className="home-location__address">
          <span className="home-location__marker" aria-hidden="true"><MapPin size={24} /></span>
          <div><p>Palmas · Tocantins</p><address>{address}</address></div>
          <a className="home-text-link home-location__maps-link" href={mapLink} target="_blank" rel="noopener noreferrer" aria-label="Abrir a localização da Player Contabilidade no Google Maps (abre em nova aba)">Abrir no Google Maps <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
