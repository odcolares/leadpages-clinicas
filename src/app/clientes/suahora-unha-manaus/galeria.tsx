import Image from "next/image";
import { cliente } from "./cliente";
import { IconeInstagram } from "./icones";
import styles from "./suahora-unha-manaus.module.css";

export function Galeria() {
  return (
    <section className={`${styles.secao} ${styles.secaoAlternada}`} id="galeria" aria-labelledby="galeria-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalhoSecao}>
          <div>
            <span className={styles.eyebrow}>
              <IconeInstagram tamanho={16} />
              Publicações do Instagram · {cliente.instagramHandle}
            </span>
            <h2 className={styles.tituloSecao} id="galeria-titulo">
              Publicações no Instagram
            </h2>
            <p className={styles.leading}>
              Fotos e vídeos publicados no perfil oficial {cliente.instagramHandle}. Toque para abrir a publicação original no Instagram.
            </p>
          </div>
          <div className={styles.selos}>
            <a
              className={`${styles.selo} ${styles.link}`}
              href={cliente.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconeInstagram tamanho={15} />
              Seguir {cliente.instagramHandle}
            </a>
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
