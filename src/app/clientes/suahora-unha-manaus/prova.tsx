import { cliente, linksDoCliente } from "./cliente";
import { IconeInstagram, IconeMapa, IconeWhatsApp } from "./icones";
import styles from "./suahora-unha-manaus.module.css";

const passos = [
  {
    titulo: "Tire suas dúvidas",
    texto: "Chame no WhatsApp para confirmar o fluxo do dia, filas e feriados.",
  },
  {
    titulo: "Compareça no horário",
    texto: "Funcionamento de segunda a sábado, das 9h às 18h30; domingo fechado.",
  },
  {
    titulo: "Encontre o salão",
    texto: `Centro Comercial Premium Center, Sala 07, São Geraldo, Manaus - AM. Abra o mapa para traçar a rota.`,
  },
];

export function Prova() {
  return (
    <section className={styles.secao} id="avaliacao" aria-labelledby="avaliacao-titulo">
      <div className={styles.container}>
        <span className={styles.eyebrow}>Prova social real do Google</span>
        <h2 className={styles.tituloSecao} id="avaliacao-titulo">
          Avaliada por quem já passou por aqui
        </h2>

        <div className={styles.provaGrade}>
          <div className={styles.cartaoAvaliacao}>
            <span className={styles.notaGrande}>{cliente.nota}</span>
            <span className={styles.estrelas} aria-label={`Avaliação ${cliente.nota} de 5 estrelas`}>
              ★★★★★
            </span>
            <p className={styles.avaliacoesTotal}>{cliente.avaliacoes} avaliações no Google</p>
            <p className={styles.fonteAvaliacao}>
              O CSV da base registra nota {cliente.nota} e {cliente.avaliacoes} avaliações. Na ficha do
              Google Maps consultada ao vivo em 29/12/2026, a exibição era 5,0 com 86 avaliações. No
              Instagram, em 29/12/2026: {cliente.seguidoresInstagram} seguidores e{" "}
              {cliente.totalPostsInstagram} publicações.
            </p>
            <div className={styles.selos}>
              <a
                className={`${styles.selo} ${styles.link}`}
                href={linksDoCliente.mapas}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconeMapa tamanho={15} />
                Ver no mapa
              </a>
              <a
                className={`${styles.selo} ${styles.link}`}
                href={cliente.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconeInstagram tamanho={15} />
                {cliente.instagramHandle}
              </a>
              <a
                className={`${styles.selo} ${styles.link}`}
                href={linksDoCliente.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconeWhatsApp tamanho={15} />
                Conversar
              </a>
            </div>
          </div>

          <div className={styles.passos}>
            {passos.map((passo, indice) => (
              <div className={styles.passo} key={passo.titulo}>
                <span className={styles.passoIndice} aria-hidden="true">
                  {indice + 1}
                </span>
                <div>
                  <h3 className={styles.passoTitulo}>{passo.titulo}</h3>
                  <p className={styles.passoTexto}>{passo.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
