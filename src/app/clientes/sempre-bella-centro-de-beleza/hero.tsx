import type { CSSProperties } from "react";
import Image from "next/image";
import { cliente, linksDoCliente } from "./cliente";
import { IconeInstagram, IconeMapa, IconeSeta, IconeTelefone, IconeWhatsApp } from "./icones";
import styles from "./sempre-bella.module.css";

export function Hero() {
  return (
    <section className={styles.hero} id="topo" aria-labelledby="hero-titulo">
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.revelar} style={{ "--sb-atraso": "0ms" } as CSSProperties}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>
              <IconeMapa tamanho={16} /> {cliente.bairroInstagram} · {cliente.cidade}
            </span>

            <h1 className={styles.heroTitulo} id="hero-titulo">
              Sempre Bella
              <em>Centro de Beleza</em>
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
                href={linksDoCliente.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconeWhatsApp />
                Agendar pelo WhatsApp
                <IconeSeta tamanho={16} />
              </a>
              <a className={`${styles.botao} ${styles.botaoSecundario}`} href={linksDoCliente.telefone}>
                <IconeTelefone />
                Ligar {cliente.telefone}
              </a>
            </div>

            <div className={styles.provaLinha}>
              <span className={styles.nota}>{cliente.nota} ★</span>
              <span>
                <strong>{cliente.avaliacoes} avaliações</strong> no Google
              </span>
              <a
                className={styles.link}
                href={cliente.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconeInstagram tamanho={15} /> {cliente.seguidoresInstagram} seguidores
              </a>
              <a className={styles.link} href={linksDoCliente.mapas} target="_blank" rel="noopener noreferrer">
                Ver no mapa
              </a>
            </div>

            <a
              className={styles.heroScroll}
              href="#destaques"
            >
              Ver destaques
              <span className={styles.heroScrollLinha} aria-hidden="true" />
            </a>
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
            <span className={styles.heroSeloValor}>{cliente.nota},0 ★</span>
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
            <a className={styles.heroCardLink} href={linksDoCliente.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <IconeWhatsApp tamanho={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
