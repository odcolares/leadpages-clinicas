import { Hero } from "@/components/hero";
import { Servicos } from "@/components/servicos";
import { Depoimentos } from "@/components/depoimentos";
import { Faq } from "@/components/faq";
import { CtaContato } from "@/components/cta-contato";
import { FooterLGPD } from "@/components/footer-lgpd";

export const metadata = {
  title: "Ótica - Exame de Vista e Armações",
  description: "Ótica especializada em exames de vista, armações e lentes. Agende seu exame de vista conosco.",
};

export default function ClinicOfticaPage() {
  return (
    <main className="min-h-svh">
      {/* Hero Section */}
      <Hero
        title="Cuidado com a visão começa aqui — agende seu exame"
        subtitle="Exame de vista completo com tecnologia de última geração. Encontre a armação ideal para o seu estilo."
        imageUrl="/images/otica-hero.jpg"
        ctaText="Agendar exame de vista"
        ctaUrl="https://wa.me/551199776655?text=Olá, gostaria de agendar exame de vista"
        secondaryCta={{
          text: "Ligar agora",
          href: "tel:+551133221100",
        }}
      />

      {/* Servicos Section */}
      <Servicos
        tituloSeção="Nossos Serviços"
        servicos={[
          {
            titulo: "Exame de Vista Completo",
            descricao: "Avaliação da visão e saúde ocular com equipamentos de última geração",
            preco: "a partir de R$ 150,00",
          },
          {
            titulo: "Armações e Lentes",
            descricao: "Seleção de óculos e lentes personalizadas para suas necessidades",
            preco: "sob orçamento",
          },
          {
            titulo: "Exame de Grau",
            descricao: "Teste de acuidade visual para atualização de óculos ou lentes de contato",
            preco: "incluído no exame completo",
          },
        ]}
      />

      {/* Depoimentos Section */}
      <Depoimentos
        tituloSeção="O que nossos pacientes dizem"
        depoimentos={[
          {
            nome: "Alice M.",
            cargo: "Designer",
            texto: "Exame completo e rápido. A ótica tem uma variedade enorme de armações. Adorei!",
            avatar: "/images/avatar5.jpg",
          },
          {
            nome: "Bruno P.",
            cargo: "Engenheiro",
            texto: "Exame de grau preciso e ótima atenção. Conseguir lentes fotossensíveis que eu amava!",
            avatar: "/images/avatar6.jpg",
          },
        ]}
      />

      {/* FAQ Section */}
      <Faq
        tituloSeção="Perguntas Frequentes"
        perguntas={[
          {
            pergunta: "Com que frequência devo fazer o exame de vista?",
            resposta: "Recomenda-se o exame anual para adultos e a cada 6 meses para crianças e idosos.",
          },
          {
            pergunta: "Óculos de grau podem causar dependência?",
            resposta: "Não. Óculos corrigem a visão, mas não a pioram. O cérebro se adapta à nova visão.",
          },
          {
            pergunta: "Lentes fotossensíveis escurecem dentro de carro?",
            resposta: "A maioria das lentes fotossensíveis não escurece dentro de carro pois o para-brisa bloqueia os raios UV. Verifique com o oftalmologista.",
          },
        ]}
      />

      {/* CTA Contato Section */}
      <CtaContato
        titulo="Agende seu exame de vista"
        subtitulo="Sua visão merece o melhor cuidado"
        whatsappNumero="1199776655"
        telefone="(11) 3322-1100"
        mapaUrl="https://www.google.com/maps/search/?api=1&query=Ótica Sua Cidade"
      />

      {/* Footer LGPD */}
      <FooterLGPD
        nomeClinica="Ótica Ver e Ver"
        cnpj="55.444.333/0001-22"
        telefone="(11) 3322-1100"
        whatsappNumero="1199776655"
      />
    </main>
  );
}