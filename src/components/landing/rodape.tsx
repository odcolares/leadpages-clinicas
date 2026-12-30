import Image from "next/image";
import Link from "next/link";
import {
  IconeFacebook,
  IconeInstagram,
  IconeMapa,
  IconeSeta,
  IconeTelefone,
  IconeWhatsApp,
} from "./icones";
import styles from "./rodape.module.css";

export interface RodapeClienteDados {
  readonly nome: string;
  readonly categoria: string;
  readonly endereco: string;
  readonly telefone: string;
  readonly horarioResumo?: string;
  readonly instagramHandle: string;
  readonly facebookUrl?: string | null;
  readonly logo: {
    readonly src: string;
    readonly alt: string;
    readonly largura: number;
    readonly altura: number;
  };
  readonly anoReferencia: number;
}

export interface RodapeClienteLinks {
  readonly whatsapp: string;
  readonly telefone: string;
  readonly mapas: string;
  readonly instagram: string;
}

interface RodapeProps {
  readonly cliente: RodapeClienteDados;
  readonly links: RodapeClienteLinks;
}

export function Rodape({ cliente, links }: RodapeProps) {
  return (
    <>
      <footer className={styles.rodape}>
        <div className={styles.container}>
          <div className={styles.rodapeTop}>
            <div className={styles.marca}>
              <div className={styles.marcaCabecalho}>
                <span className={styles.logoWrap}>
                  <Image
                    className={styles.logo}
                    src={cliente.logo.src}
                    alt={cliente.logo.alt}
                    width={cliente.logo.largura}
                    height={cliente.logo.altura}
                    sizes="48px"
                  />
                </span>
                <div>
                  <p className={styles.nome}>{cliente.nome}</p>
                  <p className={styles.categoria}>{cliente.categoria}</p>
                </div>
              </div>
              <p className={styles.endereco}>{cliente.endereco}</p>
              {cliente.horarioResumo ? (
                <p className={styles.horario}>{cliente.horarioResumo}</p>
              ) : null}
              <p className={styles.aviso}>
                Página de demonstração com dados públicos do Google Maps e do Instagram; confirme
                serviços, valores e horários com o estabelecimento.
              </p>
            </div>

            <nav className={styles.navegacao} aria-label="Navegação do rodapé">
              <p className={styles.rotulo}>Navegação</p>
              <div className={styles.navegacaoLista}>
                <a className={styles.navLink} href="#topo">
                  Início
                </a>
                <a className={styles.navLink} href="#servicos">
                  Serviços
                </a>
                <a className={styles.navLink} href="#galeria">
                  Galeria
                </a>
                <a className={styles.navLink} href="#avaliacao">
                  Avaliações
                </a>
                <a className={styles.navLink} href="#duvidas">
                  Dúvidas
                </a>
                <a className={styles.navLink} href="#contato">
                  Contato
                </a>
              </div>
            </nav>

            <div className={styles.contato}>
              <p className={styles.rotulo}>Fale com a equipe</p>
              <a
                className={styles.botao}
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconeWhatsApp tamanho={18} />
                Falar no WhatsApp
                <IconeSeta tamanho={16} />
              </a>
              <a className={styles.telefone} href={links.telefone}>
                <IconeTelefone tamanho={16} /> {cliente.telefone}
              </a>
              <div className={styles.redes}>
                <a
                  className={styles.icone}
                  href={links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${cliente.instagramHandle}`}
                >
                  <IconeInstagram tamanho={18} />
                </a>
                <a
                  className={styles.icone}
                  href={links.mapas}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps"
                >
                  <IconeMapa tamanho={18} />
                </a>
                {cliente.facebookUrl ? (
                  <a
                    className={styles.icone}
                    href={cliente.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <IconeFacebook tamanho={18} />
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          <div className={styles.rodapeBase}>
            <p className={styles.copyright}>
              © {cliente.anoReferencia} {cliente.nome}. Todos os direitos reservados.
            </p>
            <div className={styles.baseLinks}>
              <Link className={styles.linkBase} href="/politica-de-privacidade">
                Política de Privacidade
              </Link>
              <a className={styles.linkBase} href="#topo">
                Voltar ao topo
              </a>
            </div>
          </div>
        </div>
      </footer>

      <nav className={styles.barraMobile} aria-label="Contato rápido">
        <a
          className={`${styles.botaoMobile} ${styles.botaoMobilePrimario}`}
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconeWhatsApp tamanho={18} />
          WhatsApp
        </a>
        <a className={`${styles.botaoMobile} ${styles.botaoMobileSecundario}`} href={links.telefone}>
          <IconeTelefone tamanho={18} />
          Ligar
        </a>
      </nav>
    </>
  );
}
