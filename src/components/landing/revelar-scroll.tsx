"use client";

import { useEffect } from "react";

const EASING = "cubic-bezier(0.23, 1, 0.32, 1)";

export function RevelarScroll() {
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const secoes = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    const abaixoDobra = secoes.filter((secao) => {
      const topo = secao.getBoundingClientRect().top;
      return topo > window.innerHeight * 0.85;
    });

    if (abaixoDobra.length === 0) return;

    abaixoDobra.forEach((secao) => {
      secao.style.opacity = "0";
    });

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const alvo = entrada.target as HTMLElement;
          const indice = abaixoDobra.indexOf(alvo);
          alvo.style.opacity = "";
          alvo.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 520,
              delay: Math.min(Math.max(indice, 0) * 60, 180),
              easing: EASING,
              fill: "backwards",
            }
          );
          observador.unobserve(alvo);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );

    abaixoDobra.forEach((secao) => observador.observe(secao));

    const fallback = window.setTimeout(() => {
      abaixoDobra.forEach((secao) => {
        secao.style.opacity = "";
      });
    }, 6000);

    return () => {
      window.clearTimeout(fallback);
      observador.disconnect();
    };
  }, []);

  return null;
}
