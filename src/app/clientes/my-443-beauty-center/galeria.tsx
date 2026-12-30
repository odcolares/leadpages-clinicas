import { Galeria as GaleriaLanding } from "@/components/landing/galeria";
import { cliente } from "./cliente";
import styles from "./my-443-beauty-center.module.css";

export function Galeria() {
  return (
    <GaleriaLanding
      cliente={cliente}
      styles={styles}
      titulo="Um olhar sobre o espaço"
      leading="Publicações reais do perfil oficial da My 443 Beauty. Toque em qualquer imagem para abrir o Instagram e ver mais."
    />
  );
}
