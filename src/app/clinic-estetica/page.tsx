import { Hero } from "@/components/hero";
import { Servicos } from "@/components/servicos";
import { Depoimentos } from "@/components/depoimentos";
import { Faq } from "@/components/faq";
import { CtaContato } from "@/components/cta-contato";
import { FooterLGPD } from "@/components/footer-lgpd";

export const metadata = {
  title: "Clinica de Estetica - Avaliacao e Tratamentos Faciais e Corporais",
  description: "Clinica de estetica oferecendo avaliacoes personalizadas e tratamentos faciais e corporais. Agende sua avaliacao conosco.",
};

export default function ClinicEsteticaPage() {
  return (
    <main className="min-h-svh">
      {/* Hero Section */}
      <Hero
        title="Transforme sua aparencia com uma avaliacao personalizada"
        subtitle="Agende uma consulta de beleza e descubra as melhores opcoes para o seu tipo de pele e corpo"
        imageUrl="/images/estetica-hero.jpg"
        ctaText="Quero agendar avaliacao"
        ctaUrl="https://wa.me/5511999999999?text=Olá, gostaria de agendar avaliação estética"
        secondaryCta={{
          text: "Ligar agora",
          href: "tel:+5511999999999",
        }}
      />

      {/* Servicos Section */}
      <Servicos
        tituloSeção="Nossos Tratamentos"
        servicos={[
          {
            titulo: "Avaliacao Facial Personalizada",
            descricao: "Diagnóstico completo do tipo de pele e indicações de tratamento",
            preco: "a partir de R$ 150,00",
          },
          {
            titulo: "Preenchimento Facial",
            descricao: "Ácido hialurônico para lábios e face",
            preco: "a partir de R$ 1.200,00",
          },
          {
            titulo: "Laser Corporal",
            descricao: "Redução de gordura e flacidez com tecnologia laser",
            preco: "a partir de R$ 800,00",
          },
        ]}
      />

      {/* Depoimentos Section */}
      <Depoimentos
        tituloSeção="O que nossos clientes dizem"
        depoimentos={[
          {
            nome: "Mariana R.",
            cargo: "Professora",
            texto: "Avaliação incrível, a profissional foi super atenciosa e explicou tudo direitinho. Muito satisfeita com os resultados!",
            avatar: "/images/avatar1.jpg",
          },
          {
            nome: "Carlos M.",
            cargo: "Engenheiro",
            texto: "Não imaginava que um tratamento corporal poderia ser tão confortável. Indico para todos os amigos!",
            avatar: "/images/avatar2.jpg",
          },
        ]}
      />

      {/* FAQ Section */}
      <Faq
        tituloSeção="Dúvidas Frequentes"
        perguntas={[
          {
            pergunta: "Os procedimentos são dolorosos?",
            resposta: "A maioria dos nossos tratamentos é praticamente indolor. Algumas técnicas podem causar leve desconforto, mas utilizamos anestésicos tópicos quando necessário.",
          },
          {
            pergunta: "Quantas sessões são necessárias?",
            resposta: "O número de sessões varia conforme o objetivo de cada cliente. Na primeira sessão, fazemos uma avaliação e criamos um plano personalizado.",
          },
          {
            pergunta: "Há contraindicações?",
            resposta: "Gestantes, pessoas com certas condições médicas e aquelas que usam medicações específicas podem ter restrições. É feita uma análise completa na consulta inicial.",
          },
        ]}
      />

      {/* CTA Contato Section */}
      <CtaContato
        titulo="Pronto para mudar sua aparência?"
        subtitulo="Agende sua avaliação personalizada e descubra um novo você"
        whatsappNumero="11999999999"
        telefone="(11) 3333-4444"
        mapaUrl="https://www.google.com/maps/search/?api=1&query=Clínica Estética Sua Cidade"
      />

      {/* Footer LGPD */}
      <FooterLGPD
        nomeClinica="Clínica de Estetica Nova Visagem"
        cnpj="12.345.678/0001-99"
        telefone="(11) 3333-4444"
        whatsappNumero="11999999999"
      />
    </main>
  );
}