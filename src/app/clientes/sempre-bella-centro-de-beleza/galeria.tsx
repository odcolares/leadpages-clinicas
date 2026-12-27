import Image from "next/image";
import { cliente } from "./cliente";
import { IconeInstagram } from "./icones";
import styles from "./sempre-bella.module.css";

export function Galeria() {
  return (
    <section className={`${styles.secao} ${styles.secaoAlternada}`} id="galeria" aria-labelledby="galeria-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalhoSecao}>
          <div>
            <span className={styles.eyebrow}>
              <IconeInstagram tamanho={16} />
              Trabalhos reais · {cliente.instagramHandle}
            </span>
            <h2 className={styles.tituloSecao} id="galeria-titulo">
              Um olhar sobre o salão
            </h2>
            <p className={styles.leading}>
              Publicações do perfil oficial da Sempre Bella. Toque em qualquer imagem para abrir o
              Instagram e ver mais.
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
                href={cliente.instagramUrl}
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
