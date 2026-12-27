import { Cabecalho } from "./cabecalho";
import { Contato } from "./contato";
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
        <Galeria />
        <Servicos />
        <Prova />
        <Faq />
        <Contato />
      </main>
      <Rodape />
    </>
  );
}
