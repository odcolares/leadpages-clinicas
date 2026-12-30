import { cliente } from "./cliente";
import styles from "./my-443-beauty-center.module.css";

export function Faq() {
  return (
    <section className={`${styles.secao} ${styles.secaoAlternada}`} id="duvidas" aria-labelledby="duvidas-titulo">
      <div className={styles.container}>
        <span className={styles.eyebrow}>Antes de agendar</span>
        <h2 className={styles.tituloSecao} id="duvidas-titulo">
          Perguntas frequentes
        </h2>

        {cliente.perguntas.length === 0 ? (
          <p className={styles.listaVazia}>
            Fale diretamente com o salão para tirar suas dúvidas.
          </p>
        ) : (
          <div className={styles.faqLista}>
            {cliente.perguntas.map((item) => (
              <details className={styles.itemFaq} key={item.pergunta}>
                <summary className={styles.sumario}>{item.pergunta}</summary>
                <p className={styles.resposta}>{item.resposta}</p>
              </details>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}