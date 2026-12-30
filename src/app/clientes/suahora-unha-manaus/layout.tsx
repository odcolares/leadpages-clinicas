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
  title: "Sua Hora Unha Manaus | Unhas e escova sem hora marcada em Manaus - AM",
  description:
    "Sua Hora Unha Manaus no Centro Comercial Premium Center, Av. João Valério, 250 - Sala 07, São Geraldo, Manaus - AM. Nota 5 com 87 avaliações no CSV (5,0 no Maps em 29/12/2026). Atendimento sem hora marcada. Tire dúvidas pelo WhatsApp (92) 98421-2777.",
  openGraph: {
    title: "Sua Hora Unha Manaus | Manaus - AM",
    description:
      "Unhas e escova sem hora marcada no Centro Comercial Premium Center, Manaus. Nota 5 no CSV (5,0 no Maps) com 87 avaliações. Tire dúvidas pelo WhatsApp.",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/suahoraunhamanaus/post-01.jpg",
        width: 512,
        height: 640,
        alt: "Foto publicada pela Sua Hora Unha Manaus no Instagram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sua Hora Unha Manaus | Manaus - AM",
    description:
      "Unhas e escova sem hora marcada no Centro Comercial Premium Center, Manaus. Nota 5 no CSV (5,0 no Maps) com 87 avaliações. Tire dúvidas pelo WhatsApp.",
    images: ["/images/suahoraunhamanaus/post-01.jpg"],
  },
};

export default function SuaHoraUnhaManausLayout({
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
