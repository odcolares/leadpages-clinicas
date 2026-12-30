import { cliente, linksDoCliente } from "./cliente";
import { IconeTelefone, IconeWhatsApp } from "./icones";
import styles from "./suahora-unha-manaus.module.css";

export function Rodape() {
  return (
    <>
      <footer className={styles.rodape}>
        <div className={`${styles.container} ${styles.rodapeInner}`}>
          <p>
            © {cliente.anoReferencia} {cliente.nome} · {cliente.endereco}. Página de demonstração
            montada com dados públicos do CSV da base de leads, da ficha do Google Maps e do
            Instagram oficial {cliente.instagramHandle}, consultados ao vivo em 29/12/2026. Os cards
            reúnem áreas e temas com fonte real (bio do Instagram e nome da ficha do Google); os
            procedimentos específicos, valores, textos descritivos e disponibilidade são ilustrativos
            e devem ser confirmados com o estabelecimento antes da publicação. Nota {cliente.nota} e{" "}
            {cliente.avaliacoes} avaliações conforme o CSV (a ficha do Maps em 29/12/2026 exibia 5,0
            e 86 avaliações). Endereço idêntico no CSV e no Maps; o bairro São Geraldo vem do
            CSV/Maps (a bio não cita bairro). Facebook consta como &quot;—&quot; no CSV e não é exibido.
            Logo, fotos e vídeos são publicações públicas do perfil oficial — autorização de uso para
            publicação comercial a confirmar com o estabelecimento.
          </p>
          <p>
            Contato direto: <a className={styles.link} href={linksDoCliente.telefone}>{cliente.telefone}</a>
            {" · "}
            <a className={styles.link} href={linksDoCliente.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            {" · "}
            <a className={styles.link} href={cliente.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
            {" · "}
            <a className={styles.link} href={linksDoCliente.mapas} target="_blank" rel="noopener noreferrer">Google Maps</a>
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
