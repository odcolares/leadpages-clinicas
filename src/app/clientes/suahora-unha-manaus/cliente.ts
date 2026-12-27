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

const prefixo = "/images/suahoraunhamanaus";

export const cliente: ClienteDemo = {
  nome: "Sua Hora Unha Manaus",
  nomeCurto: "Sua Hora Unha",
  categoria: "Salão de beleza",
  telefone: "(92) 98421-2777",
  telefoneE164: "5592984212777",
  endereco: "Centro Comercial Premium Center - Av. João Valério, 250 - Sala 07 - São Geraldo, Manaus - AM, 69053-358",
  bairro: "São Geraldo",
  bairroInstagram: "São Geraldo",
  cidade: "Manaus - AM",
  nota: "4,5",
  avaliacoes: 87,
  seguidoresInstagram: "1,296",
  totalPostsInstagram: "285",
  bioInstagram: "📍Bem-vindos à SUA HORA UNHA MANAUS\n@suahoraunhafranquias\n⏰Unhas & ESCOVA SEM HORA MARCADA\n🧼Kit descartável – esterilização em autoclave",
  logo: {
    src: `${prefixo}/logo.jpg`,
    alt: "Logo da Sua Hora Unha Manaus",
    largura: 150,
    altura: 150,
  },
  fotoHero: {
    src: `${prefixo}/post-01.jpg`,
    alt: "Produção de unhas publicada pela Sua Hora Unha Manaus no Instagram",
    largura: 512,
    altura: 640,
  },
  galeria: [
    {
      src: `${prefixo}/post-01.jpg`,
      alt: "Post da Sua Hora Unha Manaus com produção de unhas",
      largura: 512,
      altura: 640,
    },
    {
      src: `${prefixo}/post-02.jpg`,
      alt: "Video by Sua Hora Unha Manaus on December 26, 2026. Pode ser uma imagem de texto.",
      largura: 356,
      altura: 640,
    },
    {
      src: `${prefixo}/post-03.jpg`,
      alt: "Video by Sua Hora Unha Manaus on December 25, 2026. Pode ser uma imagem de uma ou mais pessoas, tranças, cabelo loiro, cabelos longos e texto.",
      largura: 360,
      altura: 640,
    },
    {
      src: `${prefixo}/post-04.jpg`,
      alt: "Photo by Sua Hora Unha Manaus on December 24, 2026. Pode ser uma imagem de texto.",
      largura: 512,
      altura: 640,
    },
    {
      src: `${prefixo}/post-05.jpg`,
      alt: "Photo by Sua Hora Unha Manaus on December 24, 2026. Pode ser uma imagem de pôster e texto.",
      largura: 512,
      altura: 640,
    },
    {
      src: `${prefixo}/post-06.jpg`,
      alt: "Photo by Sua Hora Unha Manaus on December 23, 2026. Pode ser uma imagem de champanhe, vodca, camisa, bolo e texto.",
      largura: 558,
      altura: 640,
    },
    {
      src: `${prefixo}/post-07.jpg`,
      alt: "Video by Sua Hora Unha Manaus on December 21, 2026. Pode ser uma imagem de uma ou mais pessoas, cabelo loiro e texto.",
      largura: 360,
      altura: 640,
    },
  ],
  instagramUrl: "https://www.instagram.com/suahoraunhamanaus",
  instagramHandle: "@suahoraunhamanaus",
  facebookUrl: null,
  whatsappMensagem:
    "Olá! Vi a página da Sua Hora Unha Manaus e gostaria de agendar um horário.",
  servicos: [
    {
      titulo: "Unhas Decoradas",
      descricao: "Designs personalizados com esmaltação de alta durabilidade e tendências atuais.",
      categoria: "Unhas",
    },
    {
      titulo: "Escova & Finalização",
      descricao: "Escova portuguesa ou americana com finalização conforme sua preferência.",
      categoria: "Finalização",
    },
    {
      titulo: "Tratamento de Cutículas",
      descricao: "Higienização e cuidado com as cutículas para unhas sempre saudáveis.",
      categoria: "Cuidado",
    },
    {
      titulo: "Laminação de Cílios",
      descricao: "Procedimento de lifting e tintura para cílios mais curvados e definidos.",
      categoria: "Cílios",
    },
    {
      titulo: "Hidratação Capilar",
      descricao: "Tratamento de nutrição e reconstrução para todos os tipos de cabelo.",
      categoria: "Cabelos",
    },
  ],
  perguntas: [
    {
      pergunta: "Como faço para agendar um horário?",
      resposta:
        "Basta tocar no botão de WhatsApp ou ligar para (92) 98421-2777. Nossa equipe responde pelo contato direto para combinar o melhor horário.",
    },
    {
      pergunta: "Onde fica a Sua Hora Unha Manaus?",
      resposta:
        "Estamos no Centro Comercial Premium Center, Av. João Valério, 250 - Sala 07, São Geraldo, Manaus - AM (CEP 69053-358). Toque em 'Ver no mapa' para abrir a rota.",
    },
    {
      pergunta: "Os materiais são descartáveis?",
      resposta:
        "Sim, utilizamos kit descartável para cada cliente, incluindo lixas, ponteiras e aventais, garantindo biossegurança total.",
    },
    {
      pergunta: "Preciso de hora marcada?",
      resposta:
        "Não, o negócio funciona com 'unhas e escova sem hora marcada'. Basta comparecer ao salão durante o horário de atendimento.",
    },
  ],
  anoReferencia: 2026,
};

export const linksDoCliente = {
  whatsapp: criarLinkWhatsApp(cliente.telefoneE164, cliente.whatsappMensagem),
  telefone: criarLinkTelefone(cliente.telefoneE164),
  mapas: criarLinkMapas(`${cliente.nome} - ${cliente.endereco}`),
};