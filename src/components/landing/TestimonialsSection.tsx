import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

const testimonials = [
  { src: "/videos/depoimento-1.mp4", poster: "/img/capas/capa-depoimento-1.png" },
  { src: "/videos/depoimento-2.mp4", poster: "/img/capas/capa-depoimento-2.png" },
  { src: "/videos/depoimento-3.mp4", poster: "/img/capas/capa-depoimento-3.png" },
  { src: "/videos/depoimento-5.mov", poster: "/img/capas/capa-depoimento-5.png" },
  { src: "/videos/depoimento-6.mov", poster: "/img/capas/capa-depoimento-6.png" },
  { src: "/videos/depoimento-7.mov", poster: "/img/capas/capa-depoimento-7.png" },
  { src: "/videos/depoimento-8.mov", poster: "/img/capas/capa-depoimento-8.png" },
  { src: "/videos/depoimento-9.mp4", poster: "/img/capas/capa-depoimento-9.png" },
];

const TestimonialsSection: React.FC = () => {
  const [carouselRef, carouselApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    watchDrag: (_, event) => !(event.target instanceof Element && event.target.closest("video")),
  });
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [snapCount, setSnapCount] = useState(0);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const [visibleSlides, setVisibleSlides] = useState<number[]>([]);

  useEffect(() => {
    if (!carouselApi) return;

    const updateNavigation = () => {
      setActiveSlide(carouselApi.selectedScrollSnap());
      setSnapCount(carouselApi.scrollSnapList().length);
      setCanGoBack(carouselApi.canScrollPrev());
      setCanGoForward(carouselApi.canScrollNext());
    };
    const updateVisibleVideos = () => {
      const visible = carouselApi.slidesInView();
      setVisibleSlides(visible);
      videoRefs.current.forEach((video, index) => {
        if (video && !visible.includes(index)) video.pause();
      });
    };
    const refresh = () => {
      updateNavigation();
      updateVisibleVideos();
    };

    refresh();
    carouselApi.on("select", updateNavigation);
    carouselApi.on("reInit", refresh);
    carouselApi.on("slidesInView", updateVisibleVideos);
    return () => {
      carouselApi.off("select", updateNavigation);
      carouselApi.off("reInit", refresh);
      carouselApi.off("slidesInView", updateVisibleVideos);
    };
  }, [carouselApi]);

  return (
    <section className="home-testimonials w-full site-navy py-[21px] pb-[49px]">
      <div className="w-full max-w-[1440px] mx-auto px-[53px] max-md:px-5">
        <h2 id="depoimentos-titulo" className="site-heading bg-gradient-to-r from-[#FFAA00] to-[#925003] bg-clip-text text-transparent text-[54px] font-bold font-inter leading-[62px] tracking-[-1.2px] text-center mb-[78px] max-md:text-[42px] max-md:leading-[48px] max-sm:text-[36px] max-sm:leading-[42px]">
          O que nossos clientes dizem:
        </h2>

        <div
          role="region"
          aria-roledescription="carrossel"
          aria-labelledby="depoimentos-titulo"
          tabIndex={0}
          className="mx-auto max-w-[1212px] rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              carouselApi?.scrollPrev();
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              carouselApi?.scrollNext();
            }
          }}
        >
          <div ref={carouselRef} className="overflow-hidden rounded-lg">
            <div className="flex -ml-[30px] touch-pan-y">
              {testimonials.map(({ src, poster }, index) => (
                <div key={src} role="group" aria-roledescription="slide" aria-label={`${index + 1} de ${testimonials.length}`} className="min-w-0 shrink-0 grow-0 basis-full md:basis-1/2 xl:basis-1/3 pl-[30px]">
                  <div className="mx-auto w-full max-w-96 h-[736px] shadow-[0_24px_48px_rgba(0,0,0,0.05)] rounded-lg overflow-hidden max-md:max-w-80 max-md:h-96 max-sm:max-w-72 max-sm:h-80">
                    <video
                      ref={(video) => { videoRefs.current[index] = video; }}
                      src={src}
                      poster={poster}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={`Depoimento de cliente ${index + 1}`}
                      tabIndex={visibleSlides.includes(index) ? 0 : -1}
                      className="w-full h-full object-cover rounded-lg"
                    >
                      Seu navegador não suporta o elemento de vídeo.
                    </video>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-5 mt-[30px]">
            <button type="button" onClick={() => carouselApi?.scrollPrev()} disabled={!canGoBack} aria-label="Depoimento anterior" className="h-11 w-11 shrink-0 rounded-full border border-amber-400/50 text-amber-400 flex items-center justify-center transition-colors hover:bg-amber-400/10 disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400">
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <div className="flex min-w-0 flex-wrap items-center justify-center gap-1">
              {Array.from({ length: snapCount }, (_, index) => (
                <button key={index} type="button" onClick={() => carouselApi?.scrollTo(index)} aria-label={`Ir para posição ${index + 1} do carrossel`} aria-current={index === activeSlide ? "true" : undefined} className="flex h-10 w-8 items-center justify-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400">
                  <span className={`h-2.5 rounded-full transition-all ${index === activeSlide ? "w-6 bg-amber-400" : "w-2.5 bg-white/30"}`} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => carouselApi?.scrollNext()} disabled={!canGoForward} aria-label="Próximo depoimento" className="h-11 w-11 shrink-0 rounded-full border border-amber-400/50 text-amber-400 flex items-center justify-center transition-colors hover:bg-amber-400/10 disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400">
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
