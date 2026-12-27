import type { CSSProperties } from "react";
import Image from "next/image";
import { cliente, linksDoCliente } from "./cliente";
import { IconeInstagram, IconeMapa, IconeSeta, IconeTelefone, IconeWhatsApp } from "./icones";
import styles from "./sempre-bella.module.css";

export function Hero() {
  return (
    <section className={styles.hero} id="topo" aria-labelledby="hero-titulo">
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.revelar}>
          <span className={styles.eyebrow}>
            <IconeMapa tamanho={16} />
            {cliente.bairroInstagram} · {cliente.cidade}
          </span>

          <h1 className={styles.heroTitulo} id="hero-titulo">
            Sempre Bella
            <em>Centro de Beleza</em>
          </h1>

          <p className={styles.heroLede}>{cliente.bioInstagram}</p>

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
        </div>

        <div
          className={`${styles.heroMidia} ${styles.revelar}`}
          style={{ "--sb-atraso": "120ms" } as CSSProperties}
        >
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
          <span className={styles.heroGradiente} aria-hidden="true" />
          <div className={styles.heroLogo}>
            <Image
              className={styles.heroLogoImg}
              src={cliente.logo.src}
              alt={cliente.logo.alt}
              width={cliente.logo.largura}
              height={cliente.logo.altura}
            />
            <p className={styles.heroLegenda}>
              {cliente.nome}
              <small>Foto e logo reais de {cliente.instagramHandle}</small>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
