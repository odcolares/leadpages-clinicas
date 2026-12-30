import Image from "next/image";
import { cliente } from "./cliente";
import { IconeInstagram } from "./icones";
import styles from "./clinica-di-pelli.module.css";

export function Destaques() {
  if (cliente.destaques.length === 0) {
    return null;
  }

  return (
    <section className={styles.secao} id="destaques" aria-labelledby="destaques-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalhoSecao}>
          <div>
            <span className={styles.eyebrow}>
              <IconeInstagram tamanho={16} /> Destaques do Instagram
            </span>
            <h2 className={styles.tituloSecao} id="destaques-titulo">
              Áreas em destaque
            </h2>
            <p className={styles.leading}>
              Destaques reais do perfil oficial {cliente.instagramHandle}. Toque para abrir no
              Instagram.
            </p>
          </div>
        </div>

        <div className={styles.gradeDestaques}>
          {cliente.destaques.map((item) => (
            <a
              key={item.url}
              className={styles.cartaoDestaque}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir destaque ${item.titulo} no Instagram`}
            >
              <span className={styles.destaqueImagemWrap}>
                <Image
                  className={styles.destaqueImagem}
                  src={item.src}
                  alt={item.alt}
                  width={item.largura}
                  height={item.altura}
                  sizes="(max-width: 640px) 28vw, (max-width: 980px) 18vw, 120px"
                />
              </span>
              <span className={styles.destaqueTitulo}>{item.titulo}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
