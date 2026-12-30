import { cliente, linksDoCliente } from "./cliente";
import { IconeInstagram, IconeMapa, IconeSeta, IconeTelefone, IconeWhatsApp } from "./icones";
import styles from "./clinica-di-pelli.module.css";

export function Contato() {
  return (
    <section className={styles.contato} id="contato" aria-labelledby="contato-titulo">
      <div className={styles.container}>
        <div className={styles.painelContato}>
          <div>
            <span className={styles.eyebrow} style={{ color: "var(--marca-fundo)" }}>
              Fale com a clínica
            </span>
            <h2 className={styles.contatoTitulo} id="contato-titulo">
              Pronta para cuidar da sua pele e do seu cabelo?
            </h2>
            <p className={styles.contatoTexto}>
              Chame no WhatsApp, ligue para falar com a equipe ou abra o mapa para encontrar a{" "}
              {cliente.nome}.
            </p>
            <div className={styles.contatoAcoes}>
              <a
                className={`${styles.botao} ${styles.botaoPrimario}`}
                href={linksDoCliente.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconeWhatsApp />
                Agendar pelo WhatsApp
                <IconeSeta tamanho={16} />
              </a>
              <a
                className={`${styles.botao} ${styles.botaoContornoClaro}`}
                href={linksDoCliente.telefone}
              >
                <IconeTelefone />
                Ligar agora
              </a>
            </div>
          </div>

          <div className={styles.contatoInfo}>
            <div>
              <p className={styles.contatoRotulo}>Endereço</p>
              <p className={styles.contatoValor}>
                <a
                  className={styles.contatoLink}
                  href={linksDoCliente.mapas}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconeMapa tamanho={16} /> {cliente.endereco}
                </a>
                <span className={styles.contatoNota}>{cliente.enderecoNota}</span>
              </p>
            </div>
            <div>
              <p className={styles.contatoRotulo}>Horário de funcionamento</p>
              <p className={styles.contatoValor}>{cliente.horarioResumo}</p>
            </div>
            <div>
              <p className={styles.contatoRotulo}>Telefone / WhatsApp</p>
              <p className={styles.contatoValor}>
                <a className={styles.contatoLink} href={linksDoCliente.telefone}>
                  <IconeTelefone tamanho={16} /> {cliente.telefone}
                </a>
              </p>
            </div>
            <div>
              <p className={styles.contatoRotulo}>Instagram</p>
              <p className={styles.contatoValor}>
                <a
                  className={styles.contatoLink}
                  href={cliente.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconeInstagram tamanho={16} /> {cliente.instagramHandle}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
