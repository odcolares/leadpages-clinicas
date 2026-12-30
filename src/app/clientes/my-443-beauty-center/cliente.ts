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

export const cliente: ClienteDemo = {
  nome: "My 443 Beauty Center e Barber Shop",
  nomeCurto: "My 443 Beauty",
  categoria: "Salão de beleza e barbearia",
  telefone: "(92) 99999-4050",
  telefoneE164: "+5592999994050",
  endereco:
    "Salão de Beleza) e Sala 3 (Barbearia - Av. Mário Ypiranga, 443 - Sl 2 - Adrianópolis, Manaus - AM, 69057-001",
  horarioResumo:
    "Segunda a sábado, das 8h às 20h (bio do Instagram). Em feriados, confirme pelo WhatsApp.",
  bairro: "Adrianópolis",
  bairroInstagram: "Adrianópolis, Manaus/AM",
  cidade: "Manaus - AM",
  nota: "4,9",
  avaliacoes: 74,
  seguidoresInstagram: "5.147",
  totalPostsInstagram: "582",
  bioInstagram:
    "✨ O seu refúgio de beleza e bem-estar. Transformação, qualidade e experiência.\n🕒 Segunda à Sábado - 8h às 20h\n🔗 AGENDE PELO LINK 👇🏻",
  logo: {
    src: "/images/my-443-beauty-center/logo.jpg",
    alt: "Logo da My 443 Beauty Center",
    largura: 150,
    altura: 150,
  },
  fotoHero: {
    src: "/images/my-443-beauty-center/post-01.jpg",
    alt: "Foto publicada pela My 443 Beauty Center no Instagram",
    largura: 512,
    altura: 640,
  },
  galeria: [
    {
      src: "/images/my-443-beauty-center/post-01.jpg",
      alt: "Post da My 443 Beauty Center no Instagram",
      largura: 512,
      altura: 640,
    },
    {
      src: "/images/my-443-beauty-center/post-02.jpg",
      alt: "Vídeo publicado pela My 443 Beauty Center no Instagram",
      largura: 360,
      altura: 640,
    },
    {
      src: "/images/my-443-beauty-center/post-03.jpg",
      alt: "Publicação da My 443 Beauty Center no Instagram",
      largura: 361,
      altura: 640,
    },
    {
      src: "/images/my-443-beauty-center/post-04.jpg",
      alt: "Publicação da My 443 Beauty Center no Instagram",
      largura: 360,
      altura: 640,
    },
    {
      src: "/images/my-443-beauty-center/post-05.jpg",
      alt: "Publicação da My 443 Beauty Center no Instagram",
      largura: 361,
      altura: 640,
    },
    {
      src: "/images/my-443-beauty-center/post-06.jpg",
      alt: "Post da My 443 Beauty Center no Instagram",
      largura: 512,
      altura: 640,
    },
    {
      src: "/images/my-443-beauty-center/post-07.jpg",
      alt: "Vídeo publicado pela My 443 Beauty Center no Instagram",
      largura: 360,
      altura: 640,
    },
  ],
  destaques: [
    {
      titulo: "Podologia",
      url: "https://www.instagram.com/stories/highlights/17987716463170186/?hl=pt-br",
      src: "/images/my-443-beauty-center/destaque-01.jpg",
      alt: "Destaque Podologia da My 443 Beauty Center no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Unhas",
      url: "https://www.instagram.com/stories/highlights/17955496763629085/?hl=pt-br",
      src: "/images/my-443-beauty-center/destaque-02.jpg",
      alt: "Destaque Unhas da My 443 Beauty Center no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Cabelos",
      url: "https://www.instagram.com/stories/highlights/17939032114835416/?hl=pt-br",
      src: "/images/my-443-beauty-center/destaque-03.jpg",
      alt: "Destaque Cabelos da My 443 Beauty Center no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Estética",
      url: "https://www.instagram.com/stories/highlights/17856356291978800/?hl=pt-br",
      src: "/images/my-443-beauty-center/destaque-04.jpg",
      alt: "Destaque Estética da My 443 Beauty Center no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Makes",
      url: "https://www.instagram.com/stories/highlights/18056244556425704/?hl=pt-br",
      src: "/images/my-443-beauty-center/destaque-05.jpg",
      alt: "Destaque Makes da My 443 Beauty Center no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Penteados",
      url: "https://www.instagram.com/stories/highlights/17945980895526280/?hl=pt-br",
      src: "/images/my-443-beauty-center/destaque-06.jpg",
      alt: "Destaque Penteados da My 443 Beauty Center no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Noiva",
      url: "https://www.instagram.com/stories/highlights/17924211173644283/?hl=pt-br",
      src: "/images/my-443-beauty-center/destaque-07.jpg",
      alt: "Destaque Noiva da My 443 Beauty Center no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Localização",
      url: "https://www.instagram.com/stories/highlights/17902327232392053/?hl=pt-br",
      src: "/images/my-443-beauty-center/destaque-08.jpg",
      alt: "Destaque Localização da My 443 Beauty Center no Instagram",
      largura: 150,
      altura: 150,
    },
  ],
  instagramUrl: "https://www.instagram.com/my443beauty/",
  instagramHandle: "@my443beauty",
  facebookUrl: null,
  whatsappMensagem:
    "Olá, vim pelo site e gostaria de agendar um horário na My 443 Beauty Center.",
  servicos: [
    {
      titulo: "Cabelo & coloração",
      descricao:
        "Cortes, escova, coloração e cuidados para realçar seu visual com acompanhamento profissional.",
      categoria: "Cabelo",
    },
    {
      titulo: "Unhas & manicure",
      descricao:
        "Manicure e cuidados com as unhas em um ambiente acolhedor e atento aos detalhes.",
      categoria: "Unhas",
    },
    {
      titulo: "Barbearia",
      descricao:
        "Atendimento de barbearia com praticidade para quem busca cuidado e estilo no mesmo endereço.",
      categoria: "Barbearia",
    },
  ],
  perguntas: [
    {
      pergunta: "Como faço para agendar?",
      resposta:
        "Pelo WhatsApp (92) 99999-4050. A equipe confirma disponibilidade e o melhor horário para você.",
    },
    {
      pergunta: "Qual o horário de funcionamento?",
      resposta:
        "Segundo o perfil oficial no Instagram: segunda à sábado, das 8h às 20h. Confirme pelo WhatsApp antes de ir.",
    },
    {
      pergunta: "Onde fica a My 443 Beauty Center?",
      resposta:
        "Av. Mário Ypiranga, 443 - Sl 2 - Adrianópolis, Manaus - AM, 69057-001. Toque em “Ver rota” para abrir no mapa.",
    },
    {
      pergunta: "Atende salão e barbearia no mesmo local?",
      resposta:
        "Sim. Conforme informado pelo negócio, há atendimento de salão de beleza e barbearia no mesmo endereço (Av. Mário Ypiranga, 443). Confirme o serviço desejado pelo WhatsApp.",
    },
  ],
  anoReferencia: 2026,
};

export const linksDoCliente = {
  whatsapp: `https://wa.me/${cliente.telefoneE164.replace("+", "")}?text=${encodeURIComponent(cliente.whatsappMensagem)}`,
  telefone: `tel:${cliente.telefoneE164}`,
  instagram: cliente.instagramUrl,
  mapas: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cliente.endereco)}`,
} as const;
