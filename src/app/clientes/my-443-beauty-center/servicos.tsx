import { Servicos as ServicosLanding } from "@/components/landing/servicos";
import { cliente } from "./cliente";
import styles from "./my-443-beauty-center.module.css";

export function Servicos() {
  return (
    <ServicosLanding
      servicos={cliente.servicos}
      styles={styles}
      eyebrow="O que você pode procurar por aqui"
      titulo="Cuidados para cada momento"
      leading="Um guia de serviços para você conversar diretamente com a equipe e montar sua experiência."
      seloTexto="Lista ilustrativa para a demo — confirme os serviços com o salão"
      listaVaziaTexto="A lista de serviços ainda não foi informada. Fale com o salão pelo WhatsApp para saber o que está disponível."
    />
  );
}
