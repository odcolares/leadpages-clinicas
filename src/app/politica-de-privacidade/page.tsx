import type { Metadata } from "next";
import Link from "next/link";
import styles from "./politica-de-privacidade.module.css";

export const metadata: Metadata = {
  title: "Política de Privacidade | Leadpages",
  description:
    "Como as landing pages de demonstração tratam dados públicos e dados de contato, conforme a LGPD.",
};

export default function PoliticaDePrivacidadePage() {
  return (
    <main className={styles.pagina}>
      <div className={styles.container}>
        <p className={styles.selo}>LGPD · Lei nº 13.709/2018</p>
        <h1 className={styles.titulo}>Política de Privacidade</h1>
        <p className={styles.lead}>
          Esta política descreve como as landing pages de demonstração tratam informações exibidas
          ao visitante e dados enviados por canais de contato.
        </p>

        <section className={styles.secao} aria-labelledby="dados-titulo">
          <h2 className={styles.subtitulo} id="dados-titulo">
            Dados exibidos e tratados
          </h2>
          <ul className={styles.lista}>
            <li>
              Informações públicas do estabelecimento obtidas em fontes como Google Maps e Instagram
              (nome, categoria, endereço, telefone, avaliações, fotos e perfil social).
            </li>
            <li>
              Dados fornecidos voluntariamente pelo visitante ao iniciar uma conversa por WhatsApp,
              ligação ou e-mail, usados apenas para atender à solicitação.
            </li>
          </ul>
        </section>

        <section className={styles.secao} aria-labelledby="finalidade-titulo">
          <h2 className={styles.subtitulo} id="finalidade-titulo">
            Finalidade
          </h2>
          <p className={styles.texto}>
            Apresentar o estabelecimento e facilitar o contato direto do visitante com a equipe. Os
            dados não são vendidos nem compartilhados para finalidades distintas das informadas.
          </p>
        </section>

        <section className={styles.secao} aria-labelledby="cookies-titulo">
          <h2 className={styles.subtitulo} id="cookies-titulo">
            Cookies e medição
          </h2>
          <p className={styles.texto}>
            Quando configurado, o Google Analytics 4 registra eventos agregados de clique em
            WhatsApp e telefone para medir o desempenho da página. Não há formulário de cadastro nem
            coleta de dados sensíveis nesta página.
          </p>
        </section>

        <section className={styles.secao} aria-labelledby="imagens-titulo">
          <h2 className={styles.subtitulo} id="imagens-titulo">
            Imagens e autorização
          </h2>
          <p className={styles.texto}>
            Logo, fotos e vídeos exibidos em demonstrações são publicações públicas do perfil oficial
            do estabelecimento. A autorização de uso comercial deve ser confirmada com o
            estabelecimento antes da publicação definitiva.
          </p>
        </section>

        <section className={styles.secao} aria-labelledby="direitos-titulo">
          <h2 className={styles.subtitulo} id="direitos-titulo">
            Direitos do titular
          </h2>
          <p className={styles.texto}>
            Nos termos do art. 18 da LGPD, o titular pode solicitar confirmação de tratamento,
            acesso, correção, anonimização, portabilidade ou eliminação de dados. Use o canal de
            contato informado na página do estabelecimento para exercer esses direitos.
          </p>
        </section>

        <Link className={styles.voltar} href="/">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
