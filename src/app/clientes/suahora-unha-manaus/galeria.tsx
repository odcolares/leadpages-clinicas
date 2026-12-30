import { Galeria as GaleriaLanding } from "@/components/landing/galeria";
import { cliente } from "./cliente";
import styles from "./suahora-unha-manaus.module.css";

export function Galeria() {
  return (
    <GaleriaLanding
      cliente={cliente}
      styles={styles}
      eyebrowPrefixo="Publicações do Instagram"
      titulo="Publicações no Instagram"
      leading={`Fotos e vídeos publicados no perfil oficial ${cliente.instagramHandle}. Toque para abrir a publicação original no Instagram.`}
    />
  );
}
