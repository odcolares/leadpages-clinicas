import { Hero } from "@/components/hero";
import { Servicos } from "@/components/servicos";
import { Depoimentos } from "@/components/depoimentos";
import { Faq } from "@/components/faq";
import { CtaContato } from "@/components/cta-contato";
import { FooterLGPD } from "@/components/footer-lgpd";

export const metadata = {
  title: "Clinica Odontologica - Avaliacao e Tratamentos Dentarios",
  description: "Clinica odontologica oferecendo avaliacoes completas e tratamentos dentarios. Agende sua avaliacao conosco.",
};

export default function ClinicOdontologiaPage() {
  return (
    <main className="min-h-svh">
      {/* Hero Section */}
      <Hero
        title="Sonhe em sorrir? Agende uma avaliacao de sorriso"
        subtitle="Cuidado odontologico completo para toda a familia. Agende sua consulta de rotina ou tratamento especializado."
        imageUrl="/images/odonto-hero.jpg"
        ctaText="Falar com o consultorio"
        ctaUrl="https://wa.me/551199887766?text=Olá, gostaria de agendar avaliação odontológica"
        secondaryCta={{
          text: "Ligar agora",
          href: "tel:+551133221199",
        }}
      />

      {/* Servicos Section */}
      <Servicos
        tituloSeção="Nossos Serviços"
        servicos={[
          {
            titulo: "Limpeza Profissional",
            descricao: "Remoção de tártaro e placa bacteriana para saúde bucal",
            preco: "a partir de R$ 250,00",
          },
          {
            titulo: "Clareamento Dental",
            descricao: "Clareamento em consultório ou caseiro under supervisão",
            preco: "a partir de R$ 800,00",
          },
          {
            titulo: "Implantes Dentários",
            descricao: "Reposição de dentes perdidos com implantes de titânio",
            preco: "sob orçamento",
          },
        ]}
      />

      {/* Depoimentos Section */}
      <Depoimentos
        tituloSeção="O que nossos pacientes dizem"
        depoimentos={[
          {
            nome: "Juliana S.",
            cargo: "Advogada",
            texto: "A limpeza foi rápida e indolor. O dentista explicou cada passo. Muito profissionais!",
            avatar: "/images/avatar3.jpg",
          },
          {
            nome: "Roberto F.",
            cargo: "Gerente",
            texto: "Implante feito há 2 anos. Parece e funciona como dente natural. Muito satisfeito!",
            avatar: "/images/avatar4.jpg",
          },
        ]}
      />

      {/* FAQ Section */}
      <Faq
        tituloSeção="Perguntas Frequentes"
        perguntas={[
          {
            pergunta: "O clareamento danifica o esmalte?",
            resposta: "Quando feito sob supervisão odontológica, o clareamento é seguro e não danifica o esmalte dental.",
          },
          {
            pergunta: "Implantes duelem?",
            resposta: "O procedimento é realizado com anestesia local, então não sente dor durante. Pode haver leve desconforto nos dias seguintes.",
          },
          {
            pergunta: "É seguro para gestantes?",
            resposta: "Consulte seu dentista. Tratamentos de rotina são geralmente seguros, mas procedimentos eletivos são recomendados após o parto.",
          },
        ]}
      />

      {/* CTA Contato Section */}
      <CtaContato
        titulo="Agende sua avaliação odontológica"
        subtitulo="Cuidado com o sorriso é essencial para a saúde geral"
        whatsappNumero="1199887766"
        telefone="(11) 3322-1199"
        mapaUrl="https://www.google.com/maps/search/?api=1&query=Clínica Odontológica Sua Cidade"
      />

      {/* Footer LGPD */}
      <FooterLGPD
        nomeClinica="Clínica Sorriso Saudável"
        cnpj="98.765.432/0001-11"
        telefone="(11) 3322-1199"
        whatsappNumero="1199887766"
      />
    </main>
  );
}