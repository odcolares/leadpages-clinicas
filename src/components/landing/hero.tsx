import type { CSSProperties } from "react";
import Image from "next/image";
import { IconeMapa, IconeSeta, IconeTelefone, IconeWhatsApp } from "./icones";

export type EstilosLanding = { readonly [key: string]: string };

interface FotoLanding {
  readonly src: string;
  readonly alt: string;
  readonly largura: number;
  readonly altura: number;
}

export interface HeroClienteDados {
  readonly nome: string;
  readonly telefone: string;
  readonly nota: string;
  readonly avaliacoes: number;
  readonly seguidoresInstagram: string;
  readonly bioInstagram: string;
  readonly instagramUrl: string;
  readonly fotoHero: FotoLanding;
  readonly logo: FotoLanding;
  readonly bairro: string;
  readonly bairroInstagram: string;
  readonly cidade: string;
}

export interface HeroLinks {
  readonly whatsapp: string;
  readonly telefone: string;
  readonly mapas: string;
}

interface HeroProps {
  readonly cliente: HeroClienteDados;
  readonly links: HeroLinks;
  readonly styles: EstilosLanding;
  readonly tituloLinha: string;
  readonly tituloEnfase: string;
  readonly ctaWhatsApp?: string;
  readonly bairroEyebrow?: string;
}

export function Hero({
  cliente,
  links,
  styles,
  tituloLinha,
  tituloEnfase,
  ctaWhatsApp = "Agendar pelo WhatsApp",
  bairroEyebrow = cliente.bairroInstagram,
}: HeroProps) {
  const notaExibida = cliente.nota.includes(",") ? cliente.nota : `${cliente.nota},0`;

  return (
    <section className={styles.hero} id="topo" aria-labelledby="hero-titulo">
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.revelar} style={{ "--sb-atraso": "0ms" } as CSSProperties}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>
              <IconeMapa tamanho={16} /> {bairroEyebrow} · {cliente.cidade}
            </span>

            <h1 className={styles.heroTitulo} id="hero-titulo">
              {tituloLinha}
              <em>{tituloEnfase}</em>
            </h1>

            <div className={styles.heroKicker}>
              {cliente.bioInstagram.split("\n").map((linha) => (
                <p key={linha} className={styles.heroLedeLinha}>
                  {linha}
                </p>
              ))}
            </div>

            <div className={styles.heroAcoes}>
              <a
                className={`${styles.botao} ${styles.botaoPrimario}`}
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconeWhatsApp />
                {ctaWhatsApp}
                <IconeSeta tamanho={16} />
              </a>
              <a className={`${styles.botao} ${styles.botaoSecundario}`} href={links.telefone}>
                <IconeTelefone />
                Ligar {cliente.telefone}
              </a>
            </div>

          </div>
        </div>

        <div
          className={`${styles.heroMidia} ${styles.revelar}`}
          style={{ "--sb-atraso": "120ms" } as CSSProperties}
        >
          <div className={styles.heroMoldura}>
            <Image
              className={styles.heroFoto}
              src={cliente.fotoHero.src}
              alt={cliente.fotoHero.alt}
              width={cliente.fotoHero.largura}
              height={cliente.fotoHero.altura}
              sizes="(max-width: 900px) 90vw, 42vw"
              preload
              fetchPriority="high"
            />
            <span className={styles.heroMolduraLinha} aria-hidden="true" />
          </div>
          <div className={styles.heroSeloFlutuante} aria-hidden="true">
            <span className={styles.heroSeloTopo}>Google Maps</span>
            <span className={styles.heroSeloValor}>{notaExibida} ★</span>
          </div>
          <div className={styles.heroCardInfo}>
            <div className={styles.heroLogo}>
              <Image
                className={styles.heroLogoImg}
                src={cliente.logo.src}
                alt={cliente.logo.alt}
                width={cliente.logo.largura}
                height={cliente.logo.altura}
              />
            </div>
            <div className={styles.heroCardTexto}>
              <p className={styles.heroCardNome}>{cliente.nome}</p>
              <p className={styles.heroCardMeta}>
                <IconeMapa tamanho={12} /> {cliente.bairro}, {cliente.cidade}
              </p>
            </div>
            <a
              className={styles.heroCardLink}
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <IconeWhatsApp tamanho={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
