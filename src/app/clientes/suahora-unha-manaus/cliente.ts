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
  readonly url?: string;
}

export interface DestaqueInstagram {
  readonly titulo: string;
  readonly url: string;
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
  readonly enderecoNota: string;
  readonly horarioResumo: string;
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
  readonly destaques: readonly DestaqueInstagram[];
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
  telefoneE164: "+5592984212777",
  endereco: "Centro Comercial Premium Center - Av. João Valério, 250 - Sala 07 - São Geraldo, Manaus - AM, 69053-358",
  enderecoNota:
    "Endereço idêntico ao CSV e à ficha do Google Maps (Av. João Valério, 250 - Sala 07, São Geraldo, CEP 69053-358). O bairro São Geraldo vem do CSV/Maps; a bio não cita bairro.",
  horarioResumo:
    "Segunda a sábado, das 9h às 18h30; domingo fechado (ficha do Google Maps consultada em 29/12/2026). Em feriados, confirme pelo WhatsApp.",
  bairro: "São Geraldo",
  bairroInstagram: "São Geraldo",
  cidade: "Manaus - AM",
  nota: "5",
  avaliacoes: 87,
  seguidoresInstagram: "1.297",
  totalPostsInstagram: "289",
  bioInstagram:
    "📍Bem-vindos à SUA HORA UNHA MANAUS" +
    "\n@suahoraunhafranquias" +
    "\n⏰Unhas & ESCOVA SEM HORA MARCADA" +
    "\n🧼Kit descartável – esterilização em autoclave",
  logo: {
    src: `${prefixo}/logo.jpg`,
    alt: "Logo da Sua Hora Unha Manaus",
    largura: 150,
    altura: 150,
  },
  fotoHero: {
    src: `${prefixo}/post-01.jpg`,
    alt: "Foto publicada pela Sua Hora Unha Manaus no Instagram",
    largura: 512,
    altura: 640,
    url: "https://www.instagram.com/suahoraunhamanaus/p/DZIHayrxqzV/",
  },
  galeria: [
    {
      src: `${prefixo}/post-01.jpg`,
      alt: "Foto publicada pela Sua Hora Unha Manaus no Instagram",
      largura: 512,
      altura: 640,
      url: "https://www.instagram.com/suahoraunhamanaus/p/DZIHayrxqzV/",
    },
    {
      src: `${prefixo}/post-02.jpg`,
      alt: "Vídeo publicado pela Sua Hora Unha Manaus no Instagram",
      largura: 356,
      altura: 640,
      url: "https://www.instagram.com/suahoraunhamanaus/reel/DhasycDBJ79/",
    },
    {
      src: `${prefixo}/post-03.jpg`,
      alt: "Vídeo publicado pela Sua Hora Unha Manaus no Instagram",
      largura: 360,
      altura: 640,
      url: "https://www.instagram.com/suahoraunhamanaus/reel/DhYZkIlBfR7/",
    },
    {
      src: `${prefixo}/post-04.jpg`,
      alt: "Foto publicada pela Sua Hora Unha Manaus no Instagram",
      largura: 512,
      altura: 640,
      url: "https://www.instagram.com/suahoraunhamanaus/p/DhVhdypxEoP/",
    },
    {
      src: `${prefixo}/post-05.jpg`,
      alt: "Foto publicada pela Sua Hora Unha Manaus no Instagram",
      largura: 512,
      altura: 640,
      url: "https://www.instagram.com/suahoraunhamanaus/p/DhVb7NERSix/",
    },
    {
      src: `${prefixo}/post-06.jpg`,
      alt: "Foto publicada pela Sua Hora Unha Manaus no Instagram",
      largura: 558,
      altura: 640,
      url: "https://www.instagram.com/suahoraunhamanaus/p/DhSzuX4xFkl/",
    },
    {
      src: `${prefixo}/post-07.jpg`,
      alt: "Vídeo publicado pela Sua Hora Unha Manaus no Instagram",
      largura: 360,
      altura: 640,
      url: "https://www.instagram.com/suahoraunhamanaus/reel/DhOywz8zgY_/",
    },
  ],
  destaques: [
    {
      titulo: "Parceiros",
      url: "https://www.instagram.com/stories/highlights/18473849827142825/?hl=pt-br",
      src: "/images/suahoraunhamanaus/destaque-01.jpg",
      alt: "Destaque Parceiros do Sua Hora Unha Manaus no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Produtos",
      url: "https://www.instagram.com/stories/highlights/18120053191649102/?hl=pt-br",
      src: "/images/suahoraunhamanaus/destaque-02.jpg",
      alt: "Destaque Produtos do Sua Hora Unha Manaus no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Sobre nós",
      url: "https://www.instagram.com/stories/highlights/18133157440555648/?hl=pt-br",
      src: "/images/suahoraunhamanaus/destaque-03.jpg",
      alt: "Destaque Sobre nós do Sua Hora Unha Manaus no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Biossegurança",
      url: "https://www.instagram.com/stories/highlights/18077710010549798/?hl=pt-br",
      src: "/images/suahoraunhamanaus/destaque-04.jpg",
      alt: "Destaque Biossegurança do Sua Hora Unha Manaus no Instagram",
      largura: 150,
      altura: 150,
    },
  ],
  instagramUrl: "https://www.instagram.com/suahoraunhamanaus",
  instagramHandle: "@suahoraunhamanaus",
  facebookUrl: null,
  whatsappMensagem:
    "Olá! Vim pelo site da Sua Hora Unha Manaus e gostaria de tirar uma dúvida sobre o atendimento sem hora marcada.",
  servicos: [
    {
      titulo: "Unhas (sem hora marcada)",
      descricao:
        "A bio do Instagram informa 'Unhas & ESCOVA SEM HORA MARCADA' e o nome da ficha do Google é 'Sua Hora Unha Manaus - UNHAS E ESCOVA SEM HORA MARCADA'. Os chips de avaliações públicas do Google citam 'manicure' (2 menções) e 'pés' (2 menções). Tipos de esmaltação, alongamento, valores e tempo de espera no dia devem ser confirmados no local ou pelo WhatsApp.",
      categoria: "Bio e nome no Google",
    },
    {
      titulo: "Escova (sem hora marcada)",
      descricao:
        "Tema citado na bio ('Unhas & ESCOVA SEM HORA MARCADA') e no nome da ficha do Google ('UNHAS E ESCOVA SEM HORA MARCADA'). Tipos de escova, produtos utilizados e valores devem ser confirmados diretamente com a equipe.",
      categoria: "Bio e nome no Google",
    },
  ],
  perguntas: [
    {
      pergunta: "Como funciona o atendimento sem hora marcada?",
      resposta:
        "A bio do Instagram informa 'Unhas & ESCOVA SEM HORA MARCADA' e o nome da ficha do Google Maps é 'Sua Hora Unha Manaus - UNHAS E ESCOVA SEM HORA MARCADA'. Compareça durante o horário de funcionamento (segunda a sábado, das 9h às 18h30, domingo fechado) e tire dúvidas sobre o fluxo do dia, filas ou feriados pelo WhatsApp (92) 98421-2777.",
    },
    {
      pergunta: "Onde fica a Sua Hora Unha Manaus?",
      resposta:
        "No Centro Comercial Premium Center, Av. João Valério, 250 - Sala 07, São Geraldo, Manaus - AM (CEP 69053-358) — endereço idêntico no CSV e na ficha do Google Maps. A bio do Instagram não cita bairro. Use o mapa oficial (por CID) para traçar a rota.",
    },
    {
      pergunta: "Os materiais são descartáveis?",
      resposta:
        "A bio do Instagram afirma, literalmente: 'Kit descartável – esterilização em autoclave'. O destaque 'Biossegurança' também existe no perfil oficial. Para detalhes do protocolo no dia da visita, fale com a equipe pelo WhatsApp.",
    },
    {
      pergunta: "Como a página trata a nota no Google?",
      resposta:
        "O CSV da base registra nota 5 e 87 avaliações. A ficha do Google Maps consultada ao vivo em 29/12/2026 exibia 5,0 e 86 avaliações. Mantemos a nota do CSV na página e informamos a leitura ao vivo, para não sobrescrever o dado da base com uma captura posterior.",
    },
  ],
  anoReferencia: 2026,
};

export const linksDoCliente = {
  whatsapp: criarLinkWhatsApp(cliente.telefoneE164, cliente.whatsappMensagem),
  telefone: criarLinkTelefone(cliente.telefoneE164),
  mapas: "https://www.google.com/maps?cid=13470828203888933478",
  instagram: cliente.instagramUrl,
} as const;
