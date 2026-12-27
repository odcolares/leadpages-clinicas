import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import styles from "./sempre-bella.module.css";

const exibicao = Cormorant_Garamond({
  variable: "--sb-fonte-exibicao",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const corpo = DM_Sans({
  variable: "--sb-fonte-corpo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sempre Bella Centro de Beleza | Salão de beleza em Manaus - AM",
  description:
    "Sempre Bella Centro de Beleza na R. Rio Mar, 136, Vieiralves, Manaus - AM. Conforto, segurança e os melhores profissionais da cidade. Avaliação 4,5 com 139 avaliações. Agende pelo WhatsApp (92) 98436-0907.",
  openGraph: {
    title: "Sempre Bella Centro de Beleza | Manaus - AM",
    description:
      "Salão de beleza em Nossa Sra. das Graças, Manaus. Avaliação 4,5 no Google com 139 avaliações.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function SempreBellaLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div
      className={`${exibicao.variable} ${corpo.variable} ${styles.root} ${styles.pagina}`}
    >
      <a className={styles.pular} href="#conteudo">
        Pular para o conteúdo
      </a>
      {children}
    </div>
  );
}
