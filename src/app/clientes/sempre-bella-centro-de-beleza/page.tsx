import { RevelarScroll } from "@/components/landing/revelar-scroll";
import { Cabecalho } from "./cabecalho";
import { Contato } from "./contato";
import { Destaques } from "./destaques";
import { Faq } from "./faq";
import { Galeria } from "./galeria";
import { Hero } from "./hero";
import { Prova } from "./prova";
import { Rodape } from "./rodape";
import { Servicos } from "./servicos";

export default function SempreBellaPage() {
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
