import { Hero as HeroLanding } from "@/components/landing/hero";
import { cliente, linksDoCliente } from "./cliente";
import styles from "./suahora-unha-manaus.module.css";

export function Hero() {
  return (
    <HeroLanding
      cliente={cliente}
      links={linksDoCliente}
      styles={styles}
      tituloLinha="Sua Hora Unha"
      tituloEnfase="Manaus"
      ctaWhatsApp="Chamar no WhatsApp"
      bairroEyebrow={cliente.bairro}
    />
  );
}
