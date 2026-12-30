"use client";

import Script from "next/script";
import { useEffect } from "react";

type JanelaAnalytics = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

const EVENTOS: ReadonlyArray<readonly [RegExp, string]> = [
  [/^https:\/\/wa\.me\//, "click_whatsapp"],
  [/^tel:/, "click_tel"],
];

export function Analytics() {
  const gaIdBruto = process.env.NEXT_PUBLIC_GA4_ID;
  const gaId = gaIdBruto && /^G-[A-Z0-9]+$/i.test(gaIdBruto) ? gaIdBruto : null;

  useEffect(() => {
    const janela = window as JanelaAnalytics;

    const aoClicar = (evento: MouseEvent) => {
      const alvo = evento.target as HTMLElement | null;
      const link = alvo?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const par = EVENTOS.find(([padrao]) => padrao.test(href));
      if (!par) return;
      const nomeEvento = par[1];

      janela.dataLayer = janela.dataLayer ?? [];
      janela.dataLayer.push({ event: nomeEvento, link_url: href });
      if (typeof janela.gtag === "function") {
        janela.gtag("event", nomeEvento, { link_url: href });
      }
    };

    document.addEventListener("click", aoClicar, true);
    return () => document.removeEventListener("click", aoClicar, true);
  }, []);

  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
      </Script>
    </>
  );
}
