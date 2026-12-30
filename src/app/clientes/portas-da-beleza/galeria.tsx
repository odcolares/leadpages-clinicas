import { Galeria as GaleriaLanding } from "@/components/landing/galeria";
import { cliente } from "./cliente";
import styles from "./portas-da-beleza.module.css";

export function Galeria() {
  return (
    <GaleriaLanding
      cliente={cliente}
      styles={styles}
      titulo="Publicações no Instagram"
      leading={`Fotos e vídeos publicados no perfil oficial ${cliente.instagramHandle}. Toque para abrir a publicação original no Instagram.`}
    />
  );
}
