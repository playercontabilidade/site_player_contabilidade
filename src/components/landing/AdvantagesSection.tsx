
import React from "react";
import ContactButton from "./ContactButton";

const AdvantageItem: React.FC<{
  image: string;
  title: string;
  description: string;
  imageFirst?: boolean;
  delay?: number;
  imagePosition?: string;
}> = ({ image, title, description, imageFirst = true, delay = 0, imagePosition = "center" }) => {
  const content = (
    <>
      {imageFirst ? (
        <>
          <div className="advantage-image relative" data-aos="fade-right" data-aos-delay={delay}>
            <img
              src={image}
              style={{ objectPosition: imagePosition }}
              className="w-[585px] h-96 rounded-[32px] border-[0.75px] border-white backdrop-blur-xl max-md:w-full max-md:h-64 object-cover"
              alt={title}
            />
          </div>
          <div className="advantage-copy w-[558px] max-md:w-full" data-aos="fade-left" data-aos-delay={delay + 200}>
            <h3 className="site-heading bg-gradient-to-r from-[#FFAA00] to-[#925003] bg-clip-text text-transparent text-[42px] font-bold font-inter leading-[50px] mb-5 max-md:text-[36px] max-md:leading-[42px] max-sm:text-[28px] max-sm:leading-[34px]">
              {title}
            </h3>
            <p className="site-copy text-xl font-normal font-inter leading-8 text-justify max-md:text-lg max-sm:text-base">
              {description}
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="advantage-copy w-[558px] max-md:w-full" data-aos="fade-right" data-aos-delay={delay}>
            <h3 className="site-heading bg-gradient-to-r from-[#FFAA00] to-[#925003] bg-clip-text text-transparent text-[42px] font-bold font-inter leading-[50px] mb-5 max-md:text-[36px] max-md:leading-[42px] max-sm:text-[28px] max-sm:leading-[34px]">
              {title}
            </h3>
            <p className="site-copy text-xl font-normal font-inter leading-8 text-justify max-md:text-lg max-sm:text-base">
              {description}
            </p>
          </div>
          <div className="advantage-image relative" data-aos="fade-left" data-aos-delay={delay + 200}>
            <img
              src={image}
              style={{ objectPosition: imagePosition }}
              className="w-[585px] h-96 rounded-[32px] border-[0.75px] border-white backdrop-blur-xl max-md:w-full max-md:h-64 object-cover"
              alt={title}
            />
          </div>
        </>
      )}
    </>
  );

  return (
    <div className="advantage-item w-full max-w-[1210px] flex gap-10 items-center mb-20 max-md:flex-col max-md:gap-8">
      {content}
    </div>
  );
};

const AdvantagesSection: React.FC = () => {
  return (
    <section id="vantagens" tabIndex={-1} aria-labelledby="vantagens-titulo" className="home-advantages w-full site-light scroll-mt-[100px] py-[84px]">
      <div className="w-full max-w-[1440px] mx-auto px-6">
        <div className="max-w-[1210px] mx-auto">
          <h2 id="vantagens-titulo" className="site-heading bg-gradient-to-r from-[#FFAA00] to-[#925003] bg-clip-text text-transparent text-[54px] font-bold font-inter leading-[62px] tracking-[-1.2px] text-center mb-[78px] max-md:text-[42px] max-md:leading-[48px] max-sm:text-[36px] max-sm:leading-[42px]" data-aos="fade-up">
            Vantagens que oferecemos:
          </h2>
          
          <div className="advantages-list flex flex-col items-center">
            <AdvantageItem 
              image="/img/sobre-nos/equipe-0999.jpg"
              title="Preços Customizados"
              description="Nossos contadores especialistas são focados em manter sua empresa sempre regular e pagando apenas os impostos estritamente necessários."
              imageFirst={true}
              delay={200}
            />
            
            <AdvantageItem 
              image="/img/sobre-nos/equipe-reuniao.jpg"
              imagePosition="50% 75%"
              title="Suporte Especializado"
              description="Estamos desde 2022 no mercado, +1.600 clientes e um time de contadores especialistas. Você pode confiar em uma empresa que economiza mais de R$ 20 milhões para seus clientes."
              imageFirst={false}
              delay={400}
            />
            
            <AdvantageItem 
              image="/img/vantagens/vantagem-3.png"
              title="Tecnologia própria para uma gestão mais eficiente"
              description="A Player conta com um sistema próprio, desenvolvido para simplificar e melhorar a organização financeira e contábil da sua empresa. Acesse informações, acompanhe seus impostos, gerencie documentos e receba notificações em um único ambiente digital. Com acesso totalmente online, você pode utilizar o sistema de qualquer dispositivo, onde e quando precisar, com mais praticidade, organização e autonomia."
              imageFirst={true}
              delay={600}
            />
            
            <div className="mt-[78px]" data-aos="fade-up" data-aos-delay="800">
              <ContactButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;
