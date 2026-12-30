import { RevelarScroll } from "@/components/landing/revelar-scroll";
import { Cabecalho } from "./cabecalho";
import { Contato } from "./contato";
import { Destaques } from "./destaques";
import { Faq } from "./faq";
import { Galeria } from "./galeria";
import { Hero } from "./hero";
import { Prova } from "./prova";
import { Servicos } from "./servicos";
import { Rodape } from "./rodape";

export default function ClinicaDiPelliPage() {
  return (
    <>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Destaques />
        <Galeria />
        <Servicos />
        <Prova />
        <Faq />
        <Contato />
      </main>
      <Rodape />
      <RevelarScroll />
    </>
  );
}
