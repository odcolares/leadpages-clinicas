import { cliente } from "./cliente";
import styles from "./my-443-beauty-center.module.css";

export function Servicos() {
  return (
    <section className={`${styles.secao} ${styles.secaoAlternada}`} id="servicos" aria-labelledby="servicos-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalhoSecao}>
          <div>
            <span className={styles.eyebrow}>O que você pode procurar por aqui</span>
            <h2 className={styles.tituloSecao} id="servicos-titulo">
              Cuidados para cada momento
            </h2>
            <p className={styles.leading}>
              Um guia de serviços para você conversar diretamente com a equipe e montar sua
              experiência.
            </p>
          </div>
          <div className={styles.selos}>
            <span className={`${styles.selo} ${styles.seloDemo}`}>
              Lista ilustrativa para a demo — confirme os serviços com o salão
            </span>
          </div>
        </div>

        {cliente.servicos.length === 0 ? (
          <p className={styles.listaVazia}>
            A lista de serviços ainda não foi informada. Fale com o salão pelo WhatsApp para
            saber o que está disponível.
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