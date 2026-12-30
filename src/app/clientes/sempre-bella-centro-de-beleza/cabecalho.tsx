import Image from "next/image";
import { cliente, linksDoCliente } from "./cliente";
import { IconeWhatsApp } from "./icones";
import styles from "./sempre-bella.module.css";

export function Cabecalho() {
  return (
    <header className={styles.cabecalho}>
      <div className={`${styles.container} ${styles.cabecalhoInner}`}>
        <a className={styles.marca} href="#topo">
          <span className={styles.logoBadge}>
            <Image
              className={styles.logo}
              src={cliente.logo.src}
              alt={cliente.logo.alt}
              width={cliente.logo.largura}
              height={cliente.logo.altura}
            />
          </span>
          <span className={styles.marcaTexto}>
            <span className={styles.marcaNome}>{cliente.nomeCurto}</span>
            <span className={styles.marcaSub}>Centro de Beleza</span>
          </span>
        </a>

        <nav className={styles.navegacao} aria-label="Navegação principal">
          <a href="#destaques">Destaques</a>
          <a href="#galeria">Trabalhos</a>
          <a href="#servicos">Serviços</a>
          <a href="#avaliacao">Avaliação</a>
          <a href="#duvidas">Dúvidas</a>
          <a href="#contato">Contato</a>
        </nav>

        <a
          className={`${styles.botao} ${styles.botaoPrimario} ${styles.cabecalhoCta}`}
          href={linksDoCliente.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconeWhatsApp tamanho={17} />
          Agendar
        </a>
      </div>
    </header>
  );
}
