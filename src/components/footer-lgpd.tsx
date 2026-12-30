import Link from "next/link";
import styles from "./footer-lgpd.module.css";

interface FooterLGPDProps {
  nomeClinica: string;
  cnpj?: string;
  telefone?: string;
  whatsappNumero?: string;
  whatsappMensagem?: string;
  endereco?: string;
  email?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  politicaPrivacidadeUrl?: string;
}

function formatarCnpj(cnpj?: string): string {
  if (!cnpj) return "";
  const digitos = cnpj.replace(/\D/g, "");
  if (digitos.length !== 14) return cnpj;
  return digitos.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
}

export function FooterLGPD({
  nomeClinica,
  cnpj,
  telefone,
  whatsappNumero,
  whatsappMensagem = "Olá, gostaria de mais informações",
  endereco,
  email,
  instagramUrl,
  facebookUrl,
  politicaPrivacidadeUrl = "/politica-de-privacidade",
}: FooterLGPDProps) {
  const cnpjDisplay = formatarCnpj(cnpj);
  const telefoneUrl = telefone ? `tel:${telefone.replace(/\D/g, "")}` : null;
  const whatsappUrl = whatsappNumero
    ? `https://wa.me/${whatsappNumero.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMensagem)}`
    : null;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.bloco}>
          <p className={styles.nome}>{nomeClinica}</p>
          {cnpjDisplay ? <p className={styles.texto}>CNPJ: {cnpjDisplay}</p> : null}
          {endereco ? <p className={styles.texto}>{endereco}</p> : null}
        </div>

        <nav className={styles.bloco} aria-label="Navegação do rodapé">
          <h2 className={styles.titulo}>Links rápidos</h2>
          <ul className={styles.lista}>
            <li>
              <Link className={styles.link} href="/">
                Home
              </Link>
            </li>
            <li>
              <a className={styles.link} href="#servicos">
                Serviços
              </a>
            </li>
            <li>
              <a className={styles.link} href="#depoimentos">
                Depoimentos
              </a>
            </li>
            <li>
              <a className={styles.link} href="#contato">
                Contato
              </a>
            </li>
          </ul>
        </nav>

        <div className={styles.bloco}>
          <h2 className={styles.titulo}>Contato</h2>
          <ul className={styles.lista}>
            {whatsappUrl ? (
              <li>
                <a
                  className={styles.link}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            ) : null}
            {telefoneUrl && telefone ? (
              <li>
                <a className={styles.link} href={telefoneUrl}>
                  {telefone}
                </a>
              </li>
            ) : null}
            {email ? (
              <li>
                <a className={styles.link} href={`mailto:${email}`}>
                  {email}
                </a>
              </li>
            ) : null}
            {instagramUrl ? (
              <li>
                <a
                  className={styles.link}
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
            ) : null}
            {facebookUrl ? (
              <li>
                <a
                  className={styles.link}
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className={styles.base}>
        <p className={styles.texto}>
          © {nomeClinica}
          {cnpjDisplay ? ` · CNPJ: ${cnpjDisplay}` : ""} · Dados tratados conforme a LGPD.
        </p>
        {politicaPrivacidadeUrl ? (
          <a className={styles.link} href={politicaPrivacidadeUrl}>
            Política de Privacidade
          </a>
        ) : null}
      </div>
    </footer>
  );
}
