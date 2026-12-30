import { Hero as HeroLanding } from "@/components/landing/hero";
import { cliente, linksDoCliente } from "./cliente";
import styles from "./clinica-di-pelli.module.css";

export function Hero() {
  return (
    <HeroLanding
      cliente={cliente}
      links={linksDoCliente}
      styles={styles}
      tituloLinha="Clínica"
      tituloEnfase="di Pelli"
    />
  );
}
