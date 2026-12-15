import ScrollVideo from "./ScrollVideo";

export default function HeroScrollFilm() {
  return <ScrollVideo src="/videos/inicio-scroll.mp4" mobileSrc="/videos/inicio-mobile-scroll.mp4" mobilePoster="/img/inicio-mobile-poster.webp" poster="/img/hero/inicio-poster.webp" sectionSelector=".player-hero" className="hero-film__video" mediaQuery="(min-width: 768px) and (min-height: 621px)" />;
}
