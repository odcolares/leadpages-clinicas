import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import styles from "./my-443-beauty-center.module.css";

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
  title: "My 443 Beauty Center | Salão de beleza e barbearia em Manaus - AM",
  description:
    "My 443 Beauty Center e Barber Shop na Av. Mário Ypiranga, 443, Adrianópolis, Manaus - AM. Avaliação 4,9 com 74 avaliações. Agende pelo WhatsApp (92) 99999-4050.",
  openGraph: {
    title: "My 443 Beauty Center | Manaus - AM",
    description:
      "Salão de beleza e barbearia em Adrianópolis, Manaus. Avaliação 4,9 no Google. Agende pelo WhatsApp.",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/my-443-beauty-center/post-01.jpg",
        width: 512,
        height: 640,
        alt: "Trabalhos reais da My 443 Beauty Center",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "My 443 Beauty Center | Manaus - AM",
    description:
      "Salão de beleza e barbearia em Adrianópolis, Manaus. Agende pelo WhatsApp.",
    images: ["/images/my-443-beauty-center/post-01.jpg"],
  },
};

export default function My443BeautyLayout({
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
