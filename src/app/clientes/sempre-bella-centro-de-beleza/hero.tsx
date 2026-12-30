import { Hero as HeroLanding } from "@/components/landing/hero";
import { cliente, linksDoCliente } from "./cliente";
import styles from "./sempre-bella.module.css";

export function Hero() {
  return (
    <HeroLanding
      cliente={cliente}
      links={linksDoCliente}
      styles={styles}
      tituloLinha="Sempre Bella"
      tituloEnfase="Centro de Beleza"
    />
  );
}
