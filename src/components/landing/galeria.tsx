import Image from "next/image";
import { IconeInstagram } from "./icones";
import type { EstilosLanding } from "./hero";
import galeriaStyles from "./galeria.module.css";

interface FotoGaleria {
  readonly src: string;
  readonly alt: string;
  readonly largura: number;
  readonly altura: number;
  readonly url?: string;
}

export interface GaleriaClienteDados {
  readonly instagramHandle: string;
  readonly instagramUrl: string;
  readonly galeria: readonly FotoGaleria[];
}

interface GaleriaProps {
  readonly cliente: GaleriaClienteDados;
  readonly styles: EstilosLanding;
  readonly eyebrowPrefixo?: string;
  readonly titulo: string;
  readonly leading: string;
}

export function Galeria({
  cliente,
  styles,
  eyebrowPrefixo = "",
  titulo,
  leading,
}: GaleriaProps) {
  return (
    <section
      className={`${styles.secao} ${styles.secaoAlternada}`}
      id="galeria"
      aria-labelledby="galeria-titulo"
    >
      <div className={styles.container}>
        <div className={styles.cabecalhoSecao}>
          <div>
            <span className={styles.eyebrow}>
              <IconeInstagram tamanho={16} />
              {eyebrowPrefixo ? (
                <>
                  <span>{eyebrowPrefixo}</span>
                  <span aria-hidden="true">·</span>
                </>
              ) : null}
              <a
                className={galeriaStyles.eyebrowLink}
                href={cliente.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Seguir {cliente.instagramHandle}
              </a>
            </span>
            <h2 className={styles.tituloSecao} id="galeria-titulo">
              {titulo}
            </h2>
            <p className={styles.leading}>{leading}</p>
          </div>
        </div>

        {cliente.galeria.length === 0 ? (
          <p className={styles.listaVazia}>
            As publicações do Instagram ainda não estão disponíveis. Acesse {cliente.instagramHandle}.
          </p>
        ) : (
          <div className={styles.galeriaGrade}>
            {cliente.galeria.map((foto) => (
              <a
                className={styles.galeriaItem}
                key={foto.src}
                href={foto.url ?? cliente.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${foto.alt} — abrir no Instagram`}
              >
                <Image
                  className={styles.galeriaFoto}
                  src={foto.src}
                  alt={foto.alt}
                  width={foto.largura}
                  height={foto.altura}
                  sizes="(max-width: 400px) 90vw, (max-width: 760px) 45vw, 30vw"
                />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
