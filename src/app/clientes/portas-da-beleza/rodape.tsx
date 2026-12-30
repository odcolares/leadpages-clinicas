import { cliente, linksDoCliente } from "./cliente";
import { IconeTelefone, IconeWhatsApp } from "./icones";
import styles from "./portas-da-beleza.module.css";

export function Rodape() {
  return (
    <>
      <footer className={styles.rodape}>
        <div className={`${styles.container} ${styles.rodapeInner}`}>
          <p>
            © {cliente.anoReferencia} {cliente.nome} · {cliente.endereco}. Página de demonstração
            montada com dados públicos do CSV da base de leads, da ficha do Google Maps e do
            Instagram oficial {cliente.instagramHandle}, consultados ao vivo em 29/12/2026. Os cards
            reúnem áreas e temas com fonte real (destaques do Instagram e chips de avaliações do
            Google); procedimentos específicos, valores, textos descritivos e disponibilidade são
            ilustrativos e devem ser confirmados com o estabelecimento antes da publicação. Nota
            exibida de {cliente.nota} com {cliente.avaliacoes} avaliações conforme o CSV (no Maps ao
            vivo constava 5,0 e 206 avaliações). A ficha do Maps não informa número e cita referência
            do Pátio Gourmet / Pátio Djalma; o campo de endereço do CSV trazia o prefixo &quot;Portas da
            Beleza - &quot;, removido aqui. O espaço após &quot;você!&quot; na primeira linha da bio existe no
            Instagram e é preservado no texto, não ocupando largura visível na quebra de linha do HTML.
            Facebook consta como &quot;—&quot; no CSV e não é exibido. Logo, fotos e vídeos são publicações
            públicas do perfil oficial — autorização de uso para publicação comercial a confirmar com
            o estabelecimento.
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
