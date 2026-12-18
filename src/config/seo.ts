export const SITE_URL = "https://playercontabilidade.vercel.app";

export interface RouteSeo {
  title: string;
  description: string;
  path: string;
  jsonLd: Record<string, unknown>;
}

const websiteRef = { "@type": "WebSite", name: "Player Contabilidade", url: SITE_URL };

export const routeSeo: Record<string, RouteSeo> = {
  "/": {
    title: "Player Contabilidade - Especialistas em Farmácias e Drogarias",
    description: "Contabilidade especializada para farmácias, drogarias e materiais de construção. Mais de 1.600 empresas atendidas com foco em economia tributária.",
    path: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "AccountingService",
      name: "Player Contabilidade",
      url: `${SITE_URL}/`,
      description: "Contabilidade especializada para farmácias, drogarias e materiais de construção. Mais de 1.600 empresas atendidas com foco em economia tributária.",
      telephone: "0800 800 1385",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Avenida Siqueira Campos, 5391",
        addressLocality: "Palmas",
        addressRegion: "TO",
        addressCountry: "BR",
      },
      sameAs: ["https://www.instagram.com/playercontabilidade/"],
    },
  },
  "/sobre-nos": {
    title: "Sobre nós | Player Contabilidade",
    description: "Conheça a Player Contabilidade: contabilidade especializada no varejo farma, com missão, visão e valores voltados a empresários do setor.",
    path: "/sobre-nos",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Sobre nós | Player Contabilidade",
      description: "Conheça a Player Contabilidade: contabilidade especializada no varejo farma, com missão, visão e valores voltados a empresários do setor.",
      url: `${SITE_URL}/sobre-nos`,
      isPartOf: websiteRef,
    },
  },
  "/solucoes": {
    title: "Soluções | Player Contabilidade",
    description: "BPO financeiro, assessoria contábil completa, legalização e treinamentos para farmácias, drogarias e materiais de construção.",
    path: "/solucoes",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Soluções | Player Contabilidade",
      description: "BPO financeiro, assessoria contábil completa, legalização e treinamentos para farmácias, drogarias e materiais de construção.",
      url: `${SITE_URL}/solucoes`,
      isPartOf: websiteRef,
    },
  },
};
