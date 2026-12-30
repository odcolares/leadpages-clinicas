import { cliente, linksDoCliente } from "./cliente";
import { IconeTelefone, IconeWhatsApp } from "./icones";
import styles from "./my-443-beauty-center.module.css";

export function Rodape() {
  return (
    <>
      <footer className={styles.rodape}>
        <div className={`${styles.container} ${styles.rodapeInner}`}>
          <p>
            © {cliente.anoReferencia} {cliente.nome} · {cliente.endereco}. Demo de leadpage
            montada com dados públicos do scraper e imagens/logo do Instagram oficial
            ({cliente.instagramHandle}); serviços e textos descritivos são ilustrativos e devem ser
            confirmados com o estabelecimento antes da publicação.
          </p>
          <p>
            Contato direto: <a className={styles.link} href={linksDoCliente.telefone}>{cliente.telefone}</a>
            {" · "}
            <a className={styles.link} href="#topo">Voltar ao topo</a>
          </p>
        </div>
      </footer>

      <div className={styles.barraMobile} role="complementary" aria-label="Ações rápidas de contato">
        <a
          className={`${styles.botao} ${styles.botaoPrimario}`}
          href={linksDoCliente.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconeWhatsApp tamanho={18} />
          WhatsApp
        </a>
        <a className={`${styles.botao} ${styles.botaoSecundario}`} href={linksDoCliente.telefone}>
          <IconeTelefone tamanho={18} />
          Ligar
        </a>
      </div>
    </>
  );
}