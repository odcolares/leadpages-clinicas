import type { EstilosLanding } from "./hero";

interface ServicoLanding {
  readonly titulo: string;
  readonly descricao: string;
  readonly categoria: string;
}

interface ServicosProps {
  readonly servicos: readonly ServicoLanding[];
  readonly styles: EstilosLanding;
  readonly eyebrow: string;
  readonly titulo: string;
  readonly leading: string;
  readonly seloTexto: string;
  readonly listaVaziaTexto?: string;
}

export function Servicos({
  servicos,
  styles,
  eyebrow,
  titulo,
  leading,
  seloTexto,
  listaVaziaTexto = "Consulte as áreas de atendimento diretamente com o salão pelo WhatsApp.",
}: ServicosProps) {
  return (
    <section
      className={`${styles.secao} ${styles.secaoAlternada}`}
      id="servicos"
      aria-labelledby="servicos-titulo"
    >
      <div className={styles.container}>
        <div className={styles.cabecalhoSecao}>
          <div>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h2 className={styles.tituloSecao} id="servicos-titulo">
              {titulo}
            </h2>
            <p className={styles.leading}>{leading}</p>
          </div>
          <div className={styles.selos}>
            <span className={`${styles.selo} ${styles.seloDemo}`}>{seloTexto}</span>
          </div>
        </div>

        {servicos.length === 0 ? (
          <p className={styles.listaVazia}>{listaVaziaTexto}</p>
        ) : (
          <div className={styles.gradeServicos}>
            {servicos.map((servico, indice) => (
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
