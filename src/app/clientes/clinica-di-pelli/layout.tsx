import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import styles from "./clinica-di-pelli.module.css";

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
  title: "Clínica di Pelli | Medicina e Estética Avançada em Manaus - AM",
  description:
    "Clínica di Pelli - Medicina e Estética Avançada na Av. Jacira Reis, 1005, Salas 11 e 12, Dom Pedro, Manaus - AM. Injetáveis, Laser, Ultraformer MPT e Capilar. Fale pelo WhatsApp (92) 99492-4400.",
  openGraph: {
    title: "Clínica di Pelli | Manaus - AM",
    description:
      "Clínica dermatológica e estética avançada em Dom Pedro, Manaus. Injetáveis, Laser, Ultraformer MPT e Capilar. Fale pelo WhatsApp.",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/clinica-di-pelli/post-01.jpg",
        width: 360,
        height: 640,
        alt: "Recepção da Clínica di Pelli publicada no Instagram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clínica di Pelli | Manaus - AM",
    description:
      "Clínica dermatológica e estética avançada em Dom Pedro, Manaus. Fale pelo WhatsApp.",
    images: ["/images/clinica-di-pelli/post-01.jpg"],
  },
};

export default function ClinicaDiPelliLayout({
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
