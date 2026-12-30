import { Servicos as ServicosLanding } from "@/components/landing/servicos";
import { cliente } from "./cliente";
import styles from "./portas-da-beleza.module.css";

export function Servicos() {
  return (
    <ServicosLanding
      servicos={cliente.servicos}
      styles={styles}
      eyebrow="Áreas e temas com fonte real"
      titulo="O que você pode encontrar por aqui"
      leading="Reunimos áreas citadas nos destaques do Instagram oficial e temas das avaliações públicas do Google, com a fonte indicada em cada card."
      seloTexto="Procedimentos, valores e disponibilidade: confirme pelo WhatsApp"
    />
  );
}
