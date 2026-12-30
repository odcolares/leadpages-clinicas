import { cliente } from "./cliente";
import styles from "./suahora-unha-manaus.module.css";

export function Servicos() {
  return (
    <section className={`${styles.secao} ${styles.secaoAlternada}`} id="servicos" aria-label="Serviços oferecidos">
      <div className={styles.container}>
        <div className={styles.cabecalhoSecao}>
          <div>
            <span className={styles.eyebrow}>Atendimento sem hora marcada</span>
            <h2 className={styles.tituloSecao} id="servicos-titulo">
              O que você encontra por aqui
            </h2>
            <p className={styles.leading}>
              Reunimos áreas citadas na bio do Instagram e no nome da ficha do Google, com a fonte
              indicada em cada card.
            </p>
          </div>
          <div className={styles.selos}>
            <span className={`${styles.selo} ${styles.seloDemo}`}>
              Valores e disponibilidade no dia: confirme pelo WhatsApp
            </span>
          </div>
        </div>

        {cliente.servicos.length === 0 ? (
          <p className={styles.listaVazia}>
            Consulte as áreas de atendimento diretamente com o salão pelo WhatsApp.
          </p>
        ) : (
          <div className={styles.gradeServicos}>
            {cliente.servicos.map((servico, indice) => (
              <article className={styles.cartaoServico} key={servico.titulo}>
                <span className={styles.cartaoNumero} aria-hidden="true">
                  {String(indice + 1).padStart(2, "0")}
                </span>
                <span className={styles.cartaoCategoria}>{servico.categoria}</span>
                <h3 className={styles.cartaoTitulo}>{servico.titulo}</h3>
                <p className={styles.cartaoTexto}>{servico.descricao}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
