export interface ServicoDemo {
  readonly titulo: string;
  readonly descricao: string;
  readonly categoria: string;
}

export interface PerguntaDemo {
  readonly pergunta: string;
  readonly resposta: string;
}

export interface FotoInstagram {
  readonly src: string;
  readonly alt: string;
  readonly largura: number;
  readonly altura: number;
}

export interface ClienteDemo {
  readonly nome: string;
  readonly nomeCurto: string;
  readonly categoria: string;
  readonly telefone: string;
  readonly telefoneE164: string;
  readonly endereco: string;
  readonly bairro: string;
  readonly bairroInstagram: string;
  readonly cidade: string;
  readonly nota: string;
  readonly avaliacoes: number;
  readonly seguidoresInstagram: string;
  readonly totalPostsInstagram: string;
  readonly bioInstagram: string;
  readonly logo: FotoInstagram;
  readonly fotoHero: FotoInstagram;
  readonly galeria: readonly FotoInstagram[];
  readonly instagramUrl: string;
  readonly instagramHandle: string;
  readonly facebookUrl: string | null;
  readonly whatsappMensagem: string;
  readonly servicos: readonly ServicoDemo[];
  readonly perguntas: readonly PerguntaDemo[];
  readonly anoReferencia: number;
}

export const apenasDigitos = (valor: string): string => valor.replace(/\D/g, "");

export const criarLinkWhatsApp = (numeroE164: string, mensagem: string): string =>
  `https://wa.me/${apenasDigitos(numeroE164)}?text=${encodeURIComponent(mensagem)}`;

export const criarLinkMapas = (endereco: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`;

export const criarLinkTelefone = (numeroE164: string): string =>
  `tel:+${apenasDigitos(numeroE164)}`;

const prefixo = "/images/sempre-bella";

export const cliente: ClienteDemo = {
  nome: "Sempre Bella Centro de Beleza",
  nomeCurto: "Sempre Bella",
  categoria: "Salão de beleza",
  telefone: "(92) 98436-0907",
  telefoneE164: "5592984360907",
  endereco: "R. Rio Mar, 136 - Nossa Sra. das Graças, Manaus - AM, 69053-580",
  bairro: "Nossa Sra. das Graças",
  bairroInstagram: "Vieiralves",
  cidade: "Manaus - AM",
  nota: "4,5",
  avaliacoes: 139,
  seguidoresInstagram: "57K",
  totalPostsInstagram: "8.838",
  bioInstagram: "Conforto, segurança e os melhores profissionais da cidade!",
  logo: {
    src: `${prefixo}/logo.jpg`,
    alt: "Logo da Sempre Bella Centro de Beleza",
    largura: 150,
    altura: 150,
  },
  fotoHero: {
    src: `${prefixo}/post-03.jpg`,
    alt: "Produção de beleza publicada pelo Sempre Bella no Instagram",
    largura: 596,
    altura: 640,
  },
  galeria: [
    {
      src: `${prefixo}/post-01.jpg`,
      alt: "Post do salão Sempre Bella com produção de beleza",
      largura: 361,
      altura: 640,
    },
    {
      src: `${prefixo}/post-02.jpg`,
      alt: "Produção de cabelo loiro e maquiagem compartilhada pelo salão",
      largura: 360,
      altura: 640,
    },
    {
      src: `${prefixo}/post-04.jpg`,
      alt: "Post do salão com look de maquiagem e produção",
      largura: 480,
      altura: 640,
    },
    {
      src: `${prefixo}/post-05.jpg`,
      alt: "Registro de atendimento e produção publicado pelo Sempre Bella",
      largura: 360,
      altura: 640,
    },
    {
      src: `${prefixo}/post-06.jpg`,
      alt: "Produção de maquiagem e cabelo publicada pelo salão",
      largura: 360,
      altura: 640,
    },
    {
      src: `${prefixo}/post-07.jpg`,
      alt: "Registro do salão Sempre Bella no Instagram",
      largura: 360,
      altura: 640,
    },
  ],
  instagramUrl: "https://www.instagram.com/semprebellaam",
  instagramHandle: "@semprebellaam",
  facebookUrl: null,
  whatsappMensagem:
    "Olá! Vi a página da Sempre Bella Centro de Beleza e gostaria de agendar um horário.",
  servicos: [
    {
      titulo: "Cabelo & Styling",
      descricao: "Cortes, escovação, coloração e tratamentos para devolver brilho e movimento aos fios.",
      categoria: "Cabelos",
    },
    {
      titulo: "Manicure & Pedicure",
      descricao: "Cuidado completo das mãos e dos pés com acabamento caprichado e higiene rigorosa.",
      categoria: "Mãos e pés",
    },
    {
      titulo: "Maquiagem & Produção",
      descricao: "Produção para eventos, noivas e sessões, com técnica adaptada a cada ocasião.",
      categoria: "Maquiagem",
    },
    {
      titulo: "Estética Facial",
      descricao: "Limpeza de pele e cuidados faciais personalizados para uma rotina de autocuidado.",
      categoria: "Face",
    },
    {
      titulo: "Tratamentos Corporais",
      descricao: "Massagens e protocolos corporais pensados para relaxamento e bem-estar.",
      categoria: "Corpo",
    },
    {
      titulo: "Dia de Beleza",
      descricao: "Combine serviços em uma única visita e reserve um tempo só para você.",
      categoria: "Experiência",
    },
  ],
  perguntas: [
    {
      pergunta: "Como faço para agendar um horário?",
      resposta:
        "Basta tocar no botão de WhatsApp ou ligar para (92) 98436-0907. Nossa equipe responde pelo contato direto para combinar o melhor horário.",
    },
    {
      pergunta: "Onde fica a Sempre Bella?",
      resposta:
        "Estamos na R. Rio Mar, 136, em Vieiralves / Nossa Sra. das Graças, Manaus - AM (CEP 69053-580). Toque em 'Ver no mapa' para abrir a rota.",
    },
    {
      pergunta: "Posso acompanhar os trabalhos no Instagram?",
      resposta:
        "Sim! Acesse @semprebellaam no Instagram, com 57K seguidores e mais de 8 mil publicações, para ver os trabalhos e novidades do salão.",
    },
    {
      pergunta: "Quais serviços e horários estão disponíveis?",
      resposta:
        "A lista de serviços desta página é ilustrativa para a demo. Os serviços confirmados, valores e horários de atendimento devem ser validados diretamente com o salão antes da publicação.",
    },
  ],
  anoReferencia: 2026,
};

export const linksDoCliente = {
  whatsapp: criarLinkWhatsApp(cliente.telefoneE164, cliente.whatsappMensagem),
  telefone: criarLinkTelefone(cliente.telefoneE164),
  mapas: criarLinkMapas(`${cliente.nome} - ${cliente.endereco}`),
};
