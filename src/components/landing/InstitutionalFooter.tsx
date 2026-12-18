// Escala por selo para que todos tenham a mesma altura visível (cada PNG tem margens diferentes).
const SEAL_SCALE = [1.15, 1.07, 1.09, 1.15, 1.12, 1.15, 1.12, 1.09, 1.09];

export default function InstitutionalFooter({ tone }: { tone: "light" | "navy" }) {
  return (
    <footer className={`home-institutional-footer site-${tone}`} aria-label="Rodapé institucional da Player Contabilidade">
      <div className="home-container">
        <div className="institutional-footer__top">
          <section className="institutional-footer__brand" aria-label="Player Contabilidade">
            <a href="https://www.instagram.com/playercontabilidade/" target="_blank" rel="noopener noreferrer" aria-label="Instagram da Player Contabilidade (abre em nova aba)">
              <img src={tone === "light" ? "/img/logo/logo-rodape-escura.svg" : "/img/logo/logo-rodape.png"} alt="Player Contabilidade" width={180} height={65} loading="lazy" />
            </a>
            <blockquote>
              <p>Sem dados você é apenas uma pessoa qualquer com uma opinião.</p>
              <cite>— William Edwards Deming</cite>
            </blockquote>
          </section>
          <section className="institutional-footer__details" aria-labelledby="institutional-details-title">
            <h2 id="institutional-details-title">Dados institucionais</h2>
            <dl>
              <div><dt>CNPJ</dt><dd>47.799.371/0001-49</dd></div>
              <div><dt>Registros</dt><dd className="institutional-footer__registrations"><span>CRC-TO 006691/O-7</span><span>CRC-TO 000781/O-6</span><span>CRA-TO 20-03828</span></dd></div>
              <div><dt>Sede</dt><dd>Avenida Siqueira Campos, 5391, Palmas, Tocantins</dd></div>
            </dl>
          </section>
        </div>
        <section className="institutional-footer__certifications" aria-labelledby="institutional-certifications-title">
          <h2 id="institutional-certifications-title">Certificações</h2>
          <ul>
            {Array.from({ length: 9 }, (_, index) => (
              <li key={index + 1}><img src={`/img/selos/selo-${index + 1}.png`} alt={`Selo institucional ${index + 1}`} width={72} height={72} loading="lazy" style={{ transform: `scale(${SEAL_SCALE[index]})` }} /></li>
            ))}
          </ul>
        </section>
        <div className="institutional-footer__base">
          <blockquote>
            <p>“Lembra-te do Senhor teu Deus, porque é Ele quem te dá força para adquirires riqueza.”</p>
            <cite>Deuteronômio 8:18</cite>
          </blockquote>
          <p className="institutional-footer__copyright">Copyright © 2026 — Player Contabilidade.<br />Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
