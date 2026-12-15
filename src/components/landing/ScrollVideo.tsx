import { useEffect, useRef } from "react";

interface ScrollVideoProps {
  src: string;
  poster: string;
  sectionSelector: string;
  className?: string;
  mediaQuery?: string;
  mobileSrc?: string;
  mobilePoster?: string;
  desktopEndHold?: number;
}

export default function ScrollVideo({ src, poster, sectionSelector, className = "specialties-film__video", mediaQuery = "(min-width: 1100px) and (min-height: 700px)", mobileSrc, mobilePoster, desktopEndHold = 0 }: ScrollVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = video?.closest<HTMLElement>(sectionSelector);
    const stage = video?.parentElement;
    if (!video || !section || !stage) return;

    const desktop = window.matchMedia(mediaQuery);
    const mobile = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop = () => {};

    const configure = () => {
      stop();
      video.poster = mobile.matches && mobilePoster ? mobilePoster : poster;
      if (reduced.matches) return;
      let animationId = 0;
      let started = false;

      const update = () => {
        animationId = 0;
        const rect = section.getBoundingClientRect();
        const endHold = desktop.matches ? Math.max(0, Math.min(0.5, desktopEndHold)) : 0;
        // A contact scene that finishes seeking after a fast scroll still lands
        // on its final frame instead of retaining an unfinished camera position.
        if (rect.top > window.innerHeight || (rect.bottom < 0 && !endHold)) return;
        const distance = Math.max(1, desktop.matches || mobile.matches
          ? section.offsetHeight - video.offsetHeight
          : section.offsetHeight - window.innerHeight * 0.35);
        const progress = Math.max(0, Math.min(1, -rect.top / distance));
        const sceneProgress = Math.min(1, progress / (1 - endHold));
        section.style.setProperty("--film-progress", String(progress));
        section.dataset.filmPhase = progress > 0.5 ? "scene" : "intro";
        section.dispatchEvent(new CustomEvent("filmprogress", { detail: progress }));
        if (!Number.isFinite(video.duration) || video.seeking) return;
        const target = sceneProgress * Math.max(0, video.duration - 1 / 30);
        if (Math.abs(video.currentTime - target) > 1 / 60) video.currentTime = target;
      };
      const schedule = () => {
        if (!animationId) animationId = window.requestAnimationFrame(update);
      };
      const ready = () => {
        video.dataset.ready = "true";
        schedule();
      };
      const observer = new IntersectionObserver(entries => {
        if (!started && entries.some(entry => entry.isIntersecting)) {
          started = true;
          video.preload = "auto";
          video.src = mobile.matches && mobileSrc ? mobileSrc : src;
          video.load();
        }
      }, { rootMargin: "300px" });
      observer.observe(section);
      const resize = new ResizeObserver(schedule);
      resize.observe(stage);
      video.addEventListener("loadedmetadata", schedule);
      video.addEventListener("loadeddata", ready);
      video.addEventListener("seeked", ready);
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      schedule();

      stop = () => {
        window.cancelAnimationFrame(animationId);
        observer.disconnect();
        resize.disconnect();
        video.removeEventListener("loadedmetadata", schedule);
        video.removeEventListener("loadeddata", ready);
        video.removeEventListener("seeked", ready);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        video.pause();
        video.removeAttribute("src");
        video.load();
        delete video.dataset.ready;
      };
    };
    configure();
    desktop.addEventListener("change", configure);
    mobile.addEventListener("change", configure);
    reduced.addEventListener("change", configure);
    return () => {
      stop();
      desktop.removeEventListener("change", configure);
      mobile.removeEventListener("change", configure);
      reduced.removeEventListener("change", configure);
    };
  }, [src, poster, sectionSelector, mediaQuery, mobileSrc, mobilePoster, desktopEndHold]);

  return <video ref={videoRef} className={className} poster={poster} muted playsInline preload="none" disablePictureInPicture aria-hidden="true" tabIndex={-1} />;
}
