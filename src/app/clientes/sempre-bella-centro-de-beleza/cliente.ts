export interface ServicoDemo {
  readonly titulo: string;
  readonly descricao: string;
  readonly categoria: string;
}

export interface PerguntaDemo {
  readonly pergunta: string;
  readonly resposta: string;
}

export interface DestaqueInstagram {
  readonly titulo: string;
  readonly url: string;
  readonly src: string;
  readonly alt: string;
  readonly largura: number;
  readonly altura: number;
}

export interface FotoInstagram {
  readonly src: string;
  readonly alt: string;
  readonly largura: number;
  readonly altura: number;
  readonly url?: string;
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

const prefixo = "/images/sempre-bella";

export const cliente: ClienteDemo = {
  nome: "Sempre Bella Centro de Beleza",
  nomeCurto: "Sempre Bella",
  categoria: "Salão de beleza",
  telefone: "(92) 98436-0907",
  telefoneE164: "+5592984360907",
  endereco: "R. Rio Mar, 136 - Nossa Sra. das Graças, Manaus - AM, 69053-580",
  enderecoNota:
    "Maps/CSV citam Nossa Sra. das Graças; a bio cita 'Rua Rio Mar, n° 136. Vieiralves' (mesmo nº 136). O CSV trazia o prefixo 'Sempre Bella Centro de Beleza - ', removido aqui.",
  horarioResumo:
    "Segunda a sábado, das 8h às 19h; domingo fechado (ficha do Google Maps em 29/12/2026; a bio não informa horário). Em feriados, confirme pelo WhatsApp.",
  bairro: "Nossa Sra. das Graças",
  bairroInstagram: "Vieiralves",
  cidade: "Manaus - AM",
  nota: "4,5",
  avaliacoes: 139,
  seguidoresInstagram: "57K",
  totalPostsInstagram: "8.843",
  bioInstagram:
    "Conforto, segurança e os melhores profissionais da cidade!" +
    "\n📍Rua Rio Mar, n° 136. Vieiralves, Manaus/AM" +
    "\n📞(92) 98436-0907" +
    "\n⬇️ CLIQUE NO LINK E AGENDE!",
  logo: {
    src: `${prefixo}/logo.jpg`,
    alt: "Logo da Sempre Bella Centro de Beleza",
    largura: 150,
    altura: 150,
  },
  fotoHero: {
    src: `${prefixo}/post-03.jpg`,
    alt: "Foto publicada pela Sempre Bella Centro de Beleza no Instagram",
    largura: 640,
    altura: 640,
    url: "https://www.instagram.com/semprebellaam/p/DhbbM_1I7Vv/",
  },
  galeria: [
    {
      src: `${prefixo}/post-01.jpg`,
      alt: "Foto publicada pela Sempre Bella Centro de Beleza no Instagram",
      largura: 640,
      altura: 640,
      url: "https://www.instagram.com/semprebellaam/p/Dhbb7W_u65L/",
    },
    {
      src: `${prefixo}/post-02.jpg`,
      alt: "Foto publicada pela Sempre Bella Centro de Beleza no Instagram",
      largura: 480,
      altura: 640,
      url: "https://www.instagram.com/semprebellaam/p/Dhbbl-co8E1/",
    },
    {
      src: `${prefixo}/post-04.jpg`,
      alt: "Vídeo publicado pela Sempre Bella Centro de Beleza no Instagram",
      largura: 361,
      altura: 640,
      url: "https://www.instagram.com/semprebellaam/reel/DhVluX1sVdS/",
    },
    {
      src: `${prefixo}/post-05.jpg`,
      alt: "Vídeo publicado pela Sempre Bella Centro de Beleza no Instagram",
      largura: 360,
      altura: 640,
      url: "https://www.instagram.com/semprebellaam/reel/DhbaNwcNvX2/",
    },
    {
      src: `${prefixo}/post-06.jpg`,
      alt: "Vídeo publicado pela Sempre Bella Centro de Beleza no Instagram",
      largura: 360,
      altura: 640,
      url: "https://www.instagram.com/semprebellaam/reel/DhREciCJGdn/",
    },
    {
      src: `${prefixo}/post-07.jpg`,
      alt: "Foto publicada pela Sempre Bella Centro de Beleza no Instagram",
      largura: 596,
      altura: 640,
      url: "https://www.instagram.com/semprebellaam/p/DhREsrzN9uq/",
    },
  ],
  destaques: [
    {
      titulo: "Make",
      url: "https://www.instagram.com/stories/highlights/17865222727289171/?hl=pt-br",
      src: "/images/sempre-bella/destaque-01.jpg",
      alt: "Destaque Make do Sempre Bella Centro de Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "LOCALIZAÇÃO",
      url: "https://www.instagram.com/stories/highlights/17845710298799566/?hl=pt-br",
      src: "/images/sempre-bella/destaque-02.jpg",
      alt: "Destaque LOCALIZAÇÃO do Sempre Bella Centro de Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Nails",
      url: "https://www.instagram.com/stories/highlights/17954997220198439/?hl=pt-br",
      src: "/images/sempre-bella/destaque-03.jpg",
      alt: "Destaque Nails do Sempre Bella Centro de Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Estética",
      url: "https://www.instagram.com/stories/highlights/17972535662419138/?hl=pt-br",
      src: "/images/sempre-bella/destaque-04.jpg",
      alt: "Destaque Estética do Sempre Bella Centro de Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Time SB",
      url: "https://www.instagram.com/stories/highlights/18102440116256703/?hl=pt-br",
      src: "/images/sempre-bella/destaque-05.jpg",
      alt: "Destaque Time SB do Sempre Bella Centro de Beleza no Instagram",
      largura: 150,
      altura: 150,
    },
  ],
  instagramUrl: "https://www.instagram.com/semprebellaam",
  instagramHandle: "@semprebellaam",
  facebookUrl: null,
  whatsappMensagem: "Olá! Gostaria de saber mais sobre vocês",
  servicos: [
    {
      titulo: "Make",
      descricao:
        "Área citada no destaque 'Make' do Instagram oficial (@semprebellaam). Tipos de maquiagem, ocasiões atendidas, duração e valores devem ser confirmados diretamente com a equipe pelo WhatsApp.",
      categoria: "Destaque do Instagram",
    },
    {
      titulo: "Nails (unhas)",
      descricao:
        "Tema citado no destaque 'Nails' do Instagram e na palavra-chave 'manicure' das avaliações públicas do Google (2 menções em 29/12/2026). Técnicas, alongamentos, acabamentos e valores: confirme com o salão.",
      categoria: "Destaque e chip do Google",
    },
    {
      titulo: "Estética",
      descricao:
        "Área citada no destaque 'Estética' do Instagram e na palavra-chave 'esteticista' das avaliações públicas do Google (3 menções em 29/12/2026). Procedimentos realizados, indicações e valores devem ser confirmados com a equipe.",
      categoria: "Destaque e chip do Google",
    },
  ],
  perguntas: [
    {
      pergunta: "Como faço para agendar um horário?",
      resposta:
        "Pelo WhatsApp (92) 98436-0907. O link da bio do Instagram (bit.ly/ContatoSempreBella), verificado em 29/12/2026, abre esse mesmo WhatsApp já com a mensagem 'Olá! Gostaria de saber mais sobre vocês'. Nas avaliações públicas do Google, 'agendamento' (2 menções) e 'whatsapp' (2 menções) são temas citados pelos clientes. A equipe confirma horários e valores.",
    },
    {
      pergunta: "Onde fica a Sempre Bella?",
      resposta:
        "Na Rua Rio Mar, 136, Manaus - AM (CEP 69053-580). A ficha do Google Maps e o CSV indicam o bairro Nossa Sra. das Graças, enquanto a bio do Instagram cita 'Rua Rio Mar, n° 136. Vieiralves, Manaus/AM' — o mesmo número 136. O CSV trazia o prefixo 'Sempre Bella Centro de Beleza - ' no endereço, removido aqui. Use o mapa oficial (por CID) ou o destaque 'LOCALIZAÇÃO' do Instagram para chegar.",
    },
    {
      pergunta: "Qual o horário de funcionamento?",
      resposta:
        "Na ficha do Google Maps consultada ao vivo em 29/12/2026, o funcionamento informado era de segunda a sábado, das 8h às 19h, com domingo fechado. A bio do Instagram não informa horário. Em feriados ou para horários especiais, confirme antes pelo WhatsApp.",
    },
    {
      pergunta: "Quais informações de acessibilidade constam no Google?",
      resposta:
        "Na aba 'Sobre' da ficha do Google Maps (consulta de 29/12/2026) constam, literalmente: 'Entrada com acessibilidade para pessoas em cadeira de rodas', 'Estacionamento com acessibilidade para pessoas em cadeira de rodas' e 'Se identifica como uma empresa de empreendedoras'. Para detalhes de acesso no dia da visita, fale com a equipe pelo WhatsApp.",
    },
    {
      pergunta: "Quais serviços são oferecidos e onde vejo os trabalhos?",
      resposta:
        "Esta página reúne apenas áreas com fonte pública: os destaques oficiais 'Make', 'Nails' e 'Estética' e os chips de avaliações 'manicure' (2 menções) e 'esteticista' (3 menções) do Google. Não publicamos preços nem prometemos técnicas não citadas: confirme procedimentos e valores pelo WhatsApp. No Instagram @semprebellaam havia 57K seguidores na meta do perfil (56,9 mil no cabeçalho) e 8.843 publicações em 29/12/2026.",
    },
  ],
  anoReferencia: 2026,
};

export const linksDoCliente = {
  whatsapp: criarLinkWhatsApp(cliente.telefoneE164, cliente.whatsappMensagem),
  telefone: criarLinkTelefone(cliente.telefoneE164),
  mapas: "https://www.google.com/maps?cid=1191948862850877638",
  instagram: cliente.instagramUrl,
} as const;
