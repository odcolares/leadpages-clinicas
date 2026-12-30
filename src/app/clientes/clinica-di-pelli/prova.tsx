import { cliente, linksDoCliente } from "./cliente";
import { IconeInstagram, IconeMapa, IconeWhatsApp } from "./icones";
import styles from "./clinica-di-pelli.module.css";

const passos = [
  {
    titulo: "Escolha o cuidado",
    texto: "Veja as áreas citadas na bio e nos destaques oficiais do Instagram.",
  },
  {
    titulo: "Fale com a clínica",
    texto: `Envie uma mensagem para ${cliente.telefone} ou ligue para confirmar procedimentos, valores e horários.`,
  },
  {
    titulo: "Confirme e venha",
    texto: `Estamos na ${cliente.endereco}. Abra o mapa para traçar a rota.`,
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
            <span className={styles.estrelas} aria-label="Avaliação 5 de 5 estrelas">
              ★★★★★
            </span>
            <p className={styles.avaliacoesTotal}>{cliente.avaliacoes} avaliações no Google</p>
            <p className={styles.fonteAvaliacao}>
              Nota e total conforme o CSV da base ({cliente.nota} e {cliente.avaliacoes} avaliações);
              a ficha do Google Maps não foi consultada ao vivo nesta coleta. No Instagram{" "}
              {cliente.instagramHandle}, em 30/12/2026: {cliente.seguidoresInstagram} seguidores e{" "}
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
