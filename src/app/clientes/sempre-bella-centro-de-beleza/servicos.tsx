import { Servicos as ServicosLanding } from "@/components/landing/servicos";
import { cliente } from "./cliente";
import styles from "./sempre-bella.module.css";

export function Servicos() {
  return (
    <ServicosLanding
      servicos={cliente.servicos}
      styles={styles}
      eyebrow="Áreas com fonte real"
      titulo="O que você pode procurar por aqui"
      leading="Reunimos áreas citadas nos destaques do Instagram oficial e nas palavras-chave das avaliações públicas do Google, com a fonte indicada em cada card."
      seloTexto="Procedimentos, valores e disponibilidade: confirme pelo WhatsApp"
    />
  );
}
