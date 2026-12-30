import { Hero as HeroLanding } from "@/components/landing/hero";
import { cliente, linksDoCliente } from "./cliente";
import styles from "./my-443-beauty-center.module.css";

export function Hero() {
  return (
    <HeroLanding
      cliente={cliente}
      links={linksDoCliente}
      styles={styles}
      tituloLinha="My 443"
      tituloEnfase="Beauty Center"
    />
  );
}
