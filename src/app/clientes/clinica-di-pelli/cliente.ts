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

const prefixo = "/images/clinica-di-pelli";

export const cliente: ClienteDemo = {
  nome: "Clínica di Pelli - Medicina e Estética Avançada",
  nomeCurto: "Clínica di Pelli",
  categoria: "Clínica dermatológica e estética avançada",
  telefone: "(92) 99492-4400",
  telefoneE164: "+5592994924400",
  endereco: "Av. Jacira Reis, Salas 11 e 12, 1005 - Dom Pedro, Manaus - AM, 69040-270",
  enderecoNota:
    "Endereço conforme o CSV da base; a ficha do Google Maps não foi consultada ao vivo nesta coleta. O CSV não preenche WhatsApp, e-mail, Facebook nem link do Maps.",
  horarioResumo:
    "Horário não informado no CSV nem na bio do Instagram; confirme pelo telefone/WhatsApp (92) 99492-4400.",
  bairro: "Dom Pedro",
  bairroInstagram: "Dom Pedro",
  cidade: "Manaus - AM",
  nota: "5",
  avaliacoes: 2,
  seguidoresInstagram: "18K",
  totalPostsInstagram: "3.720",
  bioInstagram:
    "▫️Clínica Dermatológica e Estética Avançada " +
    "\n▫️Injetáveis 💉 @dralarissamacedo " +
    "\n▫️Laser 💫" +
    "\n▫️Capilar 💆🏻‍♀️" +
    "\n▫️Ultraformer MPT " +
    "\n▫️Informações ⤵️",
  logo: {
    src: `${prefixo}/logo.jpg`,
    alt: "Logo da Clínica di Pelli",
    largura: 150,
    altura: 150,
  },
  fotoHero: {
    src: `${prefixo}/post-01.jpg`,
    alt: "Recepção da Clínica di Pelli publicada no Instagram",
    largura: 360,
    altura: 640,
  },
  galeria: [
    {
      src: `${prefixo}/post-02.jpg`,
      alt: "Publicação da Dra. Larissa Macedo sobre MMP Capilar",
      largura: 1080,
      altura: 1350,
      url: "https://www.instagram.com/p/CuQE8xwvA_m/?img_index=1",
    },
    {
      src: `${prefixo}/post-03.jpg`,
      alt: "Publicação da Dra. Larissa Macedo sobre tratamento para queda de cabelo",
      largura: 1080,
      altura: 1350,
      url: "https://www.instagram.com/dralarissamacedo/p/Cvvn1S_Lrc9/",
    },
    {
      src: `${prefixo}/post-04.jpg`,
      alt: "Publicação da Dra. Larissa Macedo sobre Ultraformer MPT",
      largura: 1080,
      altura: 1350,
      url: "https://www.instagram.com/dralarissamacedo/p/Cx1UDc0rWW1/",
    },
    {
      src: `${prefixo}/post-05.jpg`,
      alt: "Publicação da Dra. Larissa Macedo sobre botox e preenchimento",
      largura: 1080,
      altura: 1350,
      url: "https://www.instagram.com/p/Cukt2zfrX2w/",
    },
    {
      src: `${prefixo}/post-06.jpg`,
      alt: "Publicação da Dra. Larissa Macedo sobre causas da queda de cabelo",
      largura: 1021,
      altura: 1273,
      url: "https://www.instagram.com/p/Ctpb8I1vKZ_/",
    },
    {
      src: `${prefixo}/post-07.jpg`,
      alt: "Publicação da Dra. Larissa Macedo sobre tratamento precoce da queda de cabelo (tricoscopia)",
      largura: 1080,
      altura: 1350,
      url: "https://www.instagram.com/p/DRFUJOtkn8q/",
    },
  ],
  destaques: [
    {
      titulo: "7 anos - Clínica",
      url: "https://www.instagram.com/stories/highlights/17965937890721483/?hl=pt-br",
      src: `${prefixo}/destaque-01.jpg`,
      alt: "Destaque 7 anos - Clínica da Clínica di Pelli no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Laser Quanta ❤️",
      url: "https://www.instagram.com/stories/highlights/18016492963422001/?hl=pt-br",
      src: `${prefixo}/destaque-02.jpg`,
      alt: "Destaque Laser Quanta da Clínica di Pelli no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Botox",
      url: "https://www.instagram.com/stories/highlights/17848677259269797/?hl=pt-br",
      src: `${prefixo}/destaque-03.jpg`,
      alt: "Destaque Botox da Clínica di Pelli no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Ultraformer lll",
      url: "https://www.instagram.com/stories/highlights/17910759700972706/?hl=pt-br",
      src: `${prefixo}/destaque-04.jpg`,
      alt: "Destaque Ultraformer lll da Clínica di Pelli no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Limpeza de Pele",
      url: "https://www.instagram.com/stories/highlights/17949474946006567/?hl=pt-br",
      src: `${prefixo}/destaque-05.jpg`,
      alt: "Destaque Limpeza de Pele da Clínica di Pelli no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Fotoage",
      url: "https://www.instagram.com/stories/highlights/18070412239303101/?hl=pt-br",
      src: `${prefixo}/destaque-06.jpg`,
      alt: "Destaque Fotoage da Clínica di Pelli no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Skinbooster",
      url: "https://www.instagram.com/stories/highlights/17920930804178334/?hl=pt-br",
      src: `${prefixo}/destaque-07.jpg`,
      alt: "Destaque Skinbooster da Clínica di Pelli no Instagram",
      largura: 150,
      altura: 150,
    },
    {
      titulo: "Terapia Capilar",
      url: "https://www.instagram.com/stories/highlights/17899660679097899/?hl=pt-br",
      src: `${prefixo}/destaque-08.jpg`,
      alt: "Destaque Terapia Capilar da Clínica di Pelli no Instagram",
      largura: 150,
      altura: 150,
    },
  ],
  instagramUrl: "https://www.instagram.com/clinicadipelli",
  instagramHandle: "@clinicadipelli",
  facebookUrl: null,
  whatsappMensagem:
    "Olá! Vim pelo site da Clínica di Pelli e gostaria de saber mais sobre atendimento e procedimentos.",
  servicos: [
    {
      titulo: "Injetáveis",
      descricao:
        "Área citada na bio do Instagram ('Injetáveis 💉 @dralarissamacedo') e no destaque 'Botox'. Procedimentos específicos, indicações, produtos e valores devem ser confirmados diretamente com a equipe.",
      categoria: "Bio e destaque do Instagram",
    },
    {
      titulo: "Laser",
      descricao:
        "Área citada na bio ('Laser 💫') e no destaque 'Laser Quanta ❤️'. Tipos de laser, indicações, número de sessões e valores devem ser confirmados com a clínica.",
      categoria: "Bio e destaque do Instagram",
    },
    {
      titulo: "Ultraformer MPT",
      descricao:
        "Tecnologia citada na bio ('Ultraformer MPT') e no destaque 'Ultraformer lll'. Indicações, protocolo e valores devem ser confirmados com a equipe.",
      categoria: "Bio e destaque do Instagram",
    },
    {
      titulo: "Capilar",
      descricao:
        "Área citada na bio ('Capilar 💆🏻‍♀️') e no destaque 'Terapia Capilar'. Protocolos, produtos e valores devem ser confirmados diretamente com a clínica.",
      categoria: "Bio e destaque do Instagram",
    },
  ],
  perguntas: [
    {
      pergunta: "Como faço para agendar?",
      resposta:
        "Pelo telefone/WhatsApp (92) 99492-4400. O CSV da base não trazia a coluna WhatsApp preenchida; o link usa o telefone informado, então confirme se o número atende no WhatsApp. A equipe confirma procedimentos, valores e horários.",
    },
    {
      pergunta: "Onde fica a Clínica di Pelli?",
      resposta:
        "Na Av. Jacira Reis, Salas 11 e 12, 1005 - Dom Pedro, Manaus - AM, 69040-270, conforme o CSV da base. Use o link do Google Maps para traçar a rota e confirme o ponto de entrada pelo telefone.",
    },
    {
      pergunta: "Qual o horário de funcionamento?",
      resposta:
        "O CSV da base e a bio do Instagram não informam horário de funcionamento. Confirme pelo telefone/WhatsApp (92) 99492-4400 antes de ir.",
    },
    {
      pergunta: "Quais áreas são oferecidas?",
      resposta:
        "A bio do Instagram cita Clínica Dermatológica e Estética Avançada, Injetáveis, Laser, Capilar e Ultraformer MPT. Os destaques oficiais incluem 'Laser Quanta', 'Botox', 'Ultraformer lll', 'Limpeza de Pele', 'Skinbooster', 'Terapia Capilar', 'Fotoage' e '7 anos - Clínica'. Procedimentos específicos, indicações e valores devem ser confirmados com a equipe.",
    },
    {
      pergunta: "Como a página trata a nota do Google?",
      resposta:
        "O CSV da base registra nota 5 e 2 avaliações. A ficha do Google Maps não foi consultada ao vivo nesta coleta; para avaliações atualizadas, procure a clínica no Google Maps. No Instagram @clinicadipelli havia 18K seguidores e 3.720 publicações em 30/12/2026.",
    },
  ],
  anoReferencia: 2026,
};

export const linksDoCliente = {
  whatsapp: criarLinkWhatsApp(cliente.telefoneE164, cliente.whatsappMensagem),
  telefone: criarLinkTelefone(cliente.telefoneE164),
  mapas: criarLinkMapas(cliente.endereco),
  instagram: cliente.instagramUrl,
} as const;
