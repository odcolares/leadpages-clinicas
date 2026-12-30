import { Servicos as ServicosLanding } from "@/components/landing/servicos";
import { cliente } from "./cliente";
import styles from "./clinica-di-pelli.module.css";

export function Servicos() {
  return (
    <ServicosLanding
      servicos={cliente.servicos}
      styles={styles}
      eyebrow="Áreas citadas na bio e nos destaques"
      titulo="O que você encontra por aqui"
      leading="Reunimos áreas citadas na bio e nos destaques do Instagram oficial, com a fonte indicada em cada card."
      seloTexto="Procedimentos, valores e disponibilidade: confirme pelo WhatsApp"
    />
  );
}
