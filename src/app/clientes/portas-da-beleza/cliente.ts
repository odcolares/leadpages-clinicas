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

export const cliente: ClienteDemo = {
  nome: "Portas da Beleza",
  nomeCurto: "Portas da Beleza",
  categoria: "Salão de Beleza",
  telefone: "(92) 98155-4167",
  telefoneE164: "+5592981554167",
  endereco: "Av. Djalma Batista - São Geraldo, Manaus - AM, 69053-355",
  enderecoNota:
    "Ficha do Maps sem número (ref. 'Andar: 0 · Pátio Gourmet Pátio Djalma'); bio cita 'DMALL / Pátio Gourmet-Djalma Batista'. O CSV trazia o prefixo 'Portas da Beleza - '. Confirme a entrada pelo WhatsApp.",
  horarioResumo:
    "Segunda a sábado, das 8h às 19h30; domingo fechado (bio do Instagram e ficha do Google Maps em 29/12/2026).",
  bairro: "São Geraldo",
  bairroInstagram: "DMALL / Pátio Gourmet-Djalma Batista",
  cidade: "Manaus - AM",
  nota: "5",
  avaliacoes: 206,
  seguidoresInstagram: "5.949",
  totalPostsInstagram: "563",
  bioInstagram:
    "Nós amamos cuidar de você! " +
    "\n📍 DMALL / Pátio Gourmet-Djalma Batista" +
    "\n⭐️5 estrelas avaliação Google" +
    "\n⏰ Seg à Sab - 8h às 19:30h" +
    "\n🗓 Agende pelo Link ↙️",
  logo: {
    src: "/images/portas-da-beleza/logo.jpg",
    alt: "Logo do Portas da Beleza",
    largura: 150,
    altura: 150,
  },
  fotoHero: {
    src: "/images/portas-da-beleza/post-01.jpg",
    alt: "Vídeo publicado pelo Portas da Beleza no Instagram",
    largura: 640,
    altura: 360,
    url: "https://www.instagram.com/portasdabeleza/reel/Dgfw7zsR4V-/",
  },
  galeria: [
    {
      src: "/images/portas-da-beleza/post-01.jpg",
      alt: "Vídeo publicado pelo Portas da Beleza no Instagram",
      largura: 640,
      altura: 360,
      url: "https://www.instagram.com/portasdabeleza/reel/Dgfw7zsR4V-/",
    },
    {
      src: "/images/portas-da-beleza/post-02.jpg",
      alt: "Vídeo publicado pelo Portas da Beleza no Instagram",
      largura: 360,
      altura: 640,
      url: "https://www.instagram.com/portasdabeleza/reel/DfhquT1xXy6/",
    },
    {
      src: "/images/portas-da-beleza/post-03.jpg",
      alt: "Vídeo publicado pelo Portas da Beleza no Instagram",
      largura: 360,
      altura: 640,
      url: "https://www.instagram.com/portasdabeleza/reel/DeJ3uKsxRHt/",
    },
    {
      src: "/images/portas-da-beleza/post-04.jpg",
      alt: "Foto publicada pelo Portas da Beleza no Instagram",
      largura: 480,
      altura: 640,
      url: "https://www.instagram.com/portasdabeleza/p/DhQfSKPxKwa/",
    },
    {
      src: "/images/portas-da-beleza/post-05.jpg",
      alt: "Foto publicada pelo Portas da Beleza no Instagram",
      largura: 529,
      altura: 640,
      url: "https://www.instagram.com/portasdabeleza/p/DgyA9k4xMS0/",
    },
    {
      src: "/images/portas-da-beleza/post-06.jpg",
      alt: "Foto publicada pelo Portas da Beleza no Instagram",
      largura: 640,
      altura: 607,
      url: "https://www.instagram.com/portasdabeleza/p/Dgx_pjau7ip/",
    },
    {
      src: "/images/portas-da-beleza/post-07.jpg",
      alt: "Vídeo publicado pelo Portas da Beleza no Instagram",
      largura: 360,
      altura: 640,
      url: "https://www.instagram.com/portasdabeleza/reel/Dgp7V8_Rdw5/",
    },
  ],
  destaques: [
    {
      titulo: "Unhas",
      url: "https://www.instagram.com/stories/highlights/18133993201129637/?hl=pt-br",
      src: "/images/portas-da-beleza/destaque-01.jpg",
      alt: "Destaque Unhas do Portas da Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Pacotes",
      url: "https://www.instagram.com/stories/highlights/17870277526922227/?hl=pt-br",
      src: "/images/portas-da-beleza/destaque-02.jpg",
      alt: "Destaque Pacotes do Portas da Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Bastidores",
      url: "https://www.instagram.com/stories/highlights/17870086274390194/?hl=pt-br",
      src: "/images/portas-da-beleza/destaque-03.jpg",
      alt: "Destaque Bastidores do Portas da Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "6 Anos",
      url: "https://www.instagram.com/stories/highlights/18123286193588330/?hl=pt-br",
      src: "/images/portas-da-beleza/destaque-04.jpg",
      alt: "Destaque 6 Anos do Portas da Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Produções",
      url: "https://www.instagram.com/stories/highlights/18051360490248749/?hl=pt-br",
      src: "/images/portas-da-beleza/destaque-05.jpg",
      alt: "Destaque Produções do Portas da Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Cachos",
      url: "https://www.instagram.com/stories/highlights/17994264403433520/?hl=pt-br",
      src: "/images/portas-da-beleza/destaque-06.jpg",
      alt: "Destaque Cachos do Portas da Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Cabelos",
      url: "https://www.instagram.com/stories/highlights/18022086785031285/?hl=pt-br",
      src: "/images/portas-da-beleza/destaque-07.jpg",
      alt: "Destaque Cabelos do Portas da Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Feedback",
      url: "https://www.instagram.com/stories/highlights/17890758377206150/?hl=pt-br",
      src: "/images/portas-da-beleza/destaque-08.jpg",
      alt: "Destaque Feedback do Portas da Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
  ],
  instagramUrl: "https://www.instagram.com/portasdabeleza/",
  instagramHandle: "@portasdabeleza",
  facebookUrl: null,
  whatsappMensagem: "Oi, gostaria de agendar serviços.",
  servicos: [
    {
      titulo: "Unhas e manicure",
      descricao:
        "Área citada no destaque 'Unhas' do Instagram e no tema 'manicure' das avaliações públicas do Google (31 menções em 29/12/2026). Tipos de serviço, acabamentos e valores: confirme com o salão.",
      categoria: "Destaque Instagram e chip Google",
    },
    {
      titulo: "Cabelos e cachos",
      descricao:
        "O perfil oficial mantém os destaques 'Cabelos' e 'Cachos'. Procedimentos específicos, produtos utilizados, duração e valores devem ser confirmados diretamente com a equipe pelo WhatsApp.",
      categoria: "Destaques do Instagram",
    },
    {
      titulo: "Corte (tema em avaliações)",
      descricao:
        "O termo 'corte' aparece como palavra-chave das avaliações públicas do Google (9 menções em 29/12/2026), indicando assunto citado pelos clientes. Estilos de corte, disponibilidade e valores: confirme com o salão.",
      categoria: "Chip de avaliações do Google",
    },
    {
      titulo: "Produções e pacotes",
      descricao:
        "O perfil oficial mantém os destaques 'Produções' e 'Pacotes'. O que está incluído em cada pacote ou produção, condições, valores e disponibilidade devem ser confirmados com o salão.",
      categoria: "Destaques do Instagram",
    },
  ],
  perguntas: [
    {
      pergunta: "Como faço para agendar?",
      resposta:
        "Pelo WhatsApp (92) 98155-4167. O link da bio do Instagram (abre.bio/PortasdaBeleza), verificado em 29/12/2026, tem a opção AGENDAMENTOS, que abre esse mesmo WhatsApp com a mensagem 'Oi, gostaria de agendar serviços.' A equipe confirma disponibilidade e valores.",
    },
    {
      pergunta: "Qual o horário de funcionamento?",
      resposta:
        "A bio do Instagram informa 'Seg à Sab - 8h às 19:30h', e a ficha do Google Maps consultada ao vivo em 29/12/2026 indicava o mesmo horário: segunda a sábado, das 8h às 19h30, e domingo fechado. Em feriados, confirme pelo WhatsApp antes de ir.",
    },
    {
      pergunta: "Onde fica o Portas da Beleza?",
      resposta:
        "Na Av. Djalma Batista, São Geraldo, Manaus - AM (CEP 69053-355). A ficha do Google Maps não informa número e cita a referência 'Andar: 0 · Pátio Gourmet Pátio Djalma'; a bio do Instagram cita 'DMALL / Pátio Gourmet-Djalma Batista'. O CSV do scraper trazia o prefixo 'Portas da Beleza - ' no endereço, que removemos por repetir o nome do salão. Use o link oficial do Google Maps (por CID) e confirme o ponto de entrada pelo WhatsApp.",
    },
    {
      pergunta: "Quais serviços estão disponíveis e para ocasiões especiais?",
      resposta:
        "Não publicamos lista de preços nem prometemos técnicas sem fonte: os cards reúnem áreas e temas citados nos destaques oficiais do Instagram ('Unhas', 'Cabelos', 'Cachos', 'Produções', 'Pacotes') e nos chips de avaliações do Google ('manicure', 'corte'). Para ocasiões especiais, fale com a equipe pelo WhatsApp e confirme serviços, orçamento e agenda.",
    },
  ],
  anoReferencia: 2026,
};

export const linksDoCliente = {
  whatsapp: `https://wa.me/${cliente.telefoneE164.replace("+", "")}?text=${encodeURIComponent(cliente.whatsappMensagem)}`,
  telefone: `tel:${cliente.telefoneE164}`,
  instagram: cliente.instagramUrl,
  mapas: "https://www.google.com/maps?cid=802669413974570738",
} as const;
