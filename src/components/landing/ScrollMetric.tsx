import { useEffect, useRef } from "react";

export default function ScrollMetric({ value, prefix = "+", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const finalText = `${prefix}${value.toLocaleString("pt-BR")}${suffix}`;
  useEffect(() => {
    const element = ref.current;
    const section = element?.closest<HTMLElement>(".home-numbers");
    if (!element || !section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const progress = reduced.matches ? 1 : Math.max(0, Math.min(1, Number(section.style.getPropertyValue("--film-progress")) / 0.85));
      element.textContent = `${prefix}${Math.round(value * progress).toLocaleString("pt-BR")}${suffix}`;
    };
    update();
    section.addEventListener("filmprogress", update);
    reduced.addEventListener("change", update);
    return () => {
      section.removeEventListener("filmprogress", update);
      reduced.removeEventListener("change", update);
    };
  }, [value, prefix, suffix]);
  return <span><span className="sr-only">{finalText}</span><span ref={ref} aria-hidden="true">{finalText}</span></span>;
}
