import { Hero as HeroLanding } from "@/components/landing/hero";
import { cliente, linksDoCliente } from "./cliente";
import styles from "./portas-da-beleza.module.css";

export function Hero() {
  return (
    <HeroLanding
      cliente={cliente}
      links={linksDoCliente}
      styles={styles}
      tituloLinha="Portas"
      tituloEnfase="da Beleza"
    />
  );
}
