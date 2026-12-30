import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import styles from "./portas-da-beleza.module.css";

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
  title: "Portas da Beleza | Salão de beleza em Manaus - AM",
  description:
    "Portas da Beleza na Av. Djalma Batista (Pátio Djalma / DMALL), São Geraldo, Manaus - AM. Nota 5 com 206 avaliações no CSV (5,0 no Maps em 29/12/2026). Agende pelo WhatsApp (92) 98155-4167.",
  openGraph: {
    title: "Portas da Beleza | Manaus - AM",
    description:
      "Salão de beleza na Av. Djalma Batista, Manaus. Nota 5 no CSV e 5,0 no Google Maps com 206 avaliações. Agende pelo WhatsApp.",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/portas-da-beleza/post-01.jpg",
        width: 640,
        height: 360,
        alt: "Vídeo publicado pelo Portas da Beleza no Instagram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portas da Beleza | Manaus - AM",
    description:
      "Salão de beleza na Av. Djalma Batista, Manaus. Nota 5 no CSV e 5,0 no Google Maps com 206 avaliações. Agende pelo WhatsApp.",
    images: ["/images/portas-da-beleza/post-01.jpg"],
  },
};

export default function PortasDaBelezaLayout({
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
