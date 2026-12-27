import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import styles from "./suahora-unha-manaus.module.css";

const exibicao = Cormorant_Garamond({
  variable: "--marca-fonte-exibicao",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const corpo = DM_Sans({
  variable: "--marca-fonte-corpo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sua Hora Unha Manaus | Salão de beleza em Manaus - AM",
  description:
    "Sua Hora Unha Manaus na Av. João Valério, 250, São Geraldo, Manaus - AM. Avaliação 4,5 com 87 avaliações. Unhas e escova sem hora marcada. Agende pelo WhatsApp (92) 98421-2777.",
  openGraph: {
    title: "Sua Hora Unha Manaus | Manaus - AM",
    description:
      "Salão de beleza em Manaus. Unhas e escova sem hora marcada. Avaliação 4,5 no Google com 87 avaliações.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function SuaHoraUnhaLayout({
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