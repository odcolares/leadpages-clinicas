import { Servicos as ServicosLanding } from "@/components/landing/servicos";
import { cliente } from "./cliente";
import styles from "./suahora-unha-manaus.module.css";

export function Servicos() {
  return (
    <ServicosLanding
      servicos={cliente.servicos}
      styles={styles}
      eyebrow="Atendimento sem hora marcada"
      titulo="O que você encontra por aqui"
      leading="Reunimos áreas citadas na bio do Instagram e no nome da ficha do Google, com a fonte indicada em cada card."
      seloTexto="Valores e disponibilidade no dia: confirme pelo WhatsApp"
    />
  );
}
