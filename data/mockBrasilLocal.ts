import {
  TemaCategoria,
  Parceiro,
  ArtigoBlog,
  EstadoItem,
  RegiaoBrasil,
} from "@/types/brasillocal";

export const TEMAS: TemaCategoria[] = [
  "Todos",
  "Turismo",
  "Hotelaria",
  "Shows",
  "Esporte",
  "Cultura",
  "Gastronomia",
  "Comércio",
  "Serviços",
  "Saúde",
  
];

export const REGIOES_BRASIL: RegiaoBrasil[] = [
  "Todos",
  "Norte",
  "Nordeste",
  "Centro-Oeste",
  "Sudeste",
  "Sul",
];

export const SUBCATEGORIAS_POR_TEMA: Partial<Record<TemaCategoria, string[]>> = {
  Cultura: ["Todas", "Shows", "Teatro", "Museus & Exposições", "Gêneros Musicais"],
  Comércio: ["Todas", "Mercadinhos", "Imóveis", "Automóveis"],
  Saúde: ["Todas","Nutrição","Fisioterapia","Personal Trainer","Clínica Odontológica",],
  Turismo: ["Todas", "Barracas de Praia", "Passeios & Buggy", "Transfers"],

};

export const GENEROS_MUSICAIS:string[] = [
  "Todos",
  "Forró",
  "MPB",
  "Rock",
  "Reggae",
  "Pagode",
  "Samba",
];

export const TODOS_ESTADOS: EstadoItem[] = [
  {
    sigla: "CE",
    nome: "Ceará",
    regiao: "Nordeste",
    quantidadeServicos: 142,
    destaques: ["Praia de Jericoacoara", "Kitesurf em Canoa Quebrada", "Culinária praiana"],
    tema: { corPrincipal: "#ff7b00", corSuave: "#fff5ec", corTexto: "#803e00" },
  },
  {
    sigla: "MA",
    nome: "Maranhão",
    regiao: "Nordeste",
    quantidadeServicos: 85,
    destaques: ["Lençóis Maranhenses", "Centro Histórico de São Luís", "Barreirinhas"],
    tema: { corPrincipal: "#00b4d8", corSuave: "#f0faff", corTexto: "#0077b6" },
  },
  {
    sigla: "RN",
    nome: "Rio Grande do Norte",
    regiao: "Nordeste",
    quantidadeServicos: 93,
    destaques: ["Maior Cajueiro do Mundo", "Praia de Pipa", "Buggy em Genipabu"],
    tema: { corPrincipal: "#e63946", corSuave: "#fff5f5", corTexto: "#9b2226" },
  },
  {
    sigla: "BA",
    nome: "Bahia",
    regiao: "Nordeste",
    quantidadeServicos: 210,
    destaques: ["Pelourinho", "Porto Seguro", "Chapada Diamantina"],
    tema: { corPrincipal: "#ffb703", corSuave: "#fffdf0", corTexto: "#b57c00" },
  },
  {
    sigla: "RR",
    nome: "Roraima",
    regiao: "Norte",
    quantidadeServicos: 41,
    destaques: ["Monte Roraima", "Ecoturismo em Tepequém", "Cultura Indígena"],
    tema: { corPrincipal: "#2a9d8f", corSuave: "#f0faf7", corTexto: "#1d6f64" },
  },
  {
    sigla: "AM",
    nome: "Amazonas",
    regiao: "Norte",
    quantidadeServicos: 64,
    destaques: ["Encontro das Águas", "Teatro Amazonas", "Imersão na Selva"],
    tema: { corPrincipal: "#4c9a2a", corSuave: "#f3f9f1", corTexto: "#2d6a12" },
  },
  {
    sigla: "PA",
    nome: "Pará",
    regiao: "Norte",
    quantidadeServicos: 78,
    destaques: ["Alter do Chão", "Mercado Ver-o-Peso", "Ilha de Marajó"],
    tema: { corPrincipal: "#15803d", corSuave: "#f0fdf4", corTexto: "#14532d" },
  },
  {
    sigla: "GO",
    nome: "Goiás",
    regiao: "Centro-Oeste",
    quantidadeServicos: 115,
    destaques: ["Chapada dos Veadeiros", "Caldas Novas", "Pirenópolis"],
    tema: { corPrincipal: "#ca8a04", corSuave: "#fefce8", corTexto: "#713f12" },
  },
  {
    sigla: "MS",
    nome: "Mato Grosso do Sul",
    regiao: "Centro-Oeste",
    quantidadeServicos: 89,
    destaques: ["Flutuação em Bonito", "Pantanal Sul", "Gruta do Lago Azul"],
    tema: { corPrincipal: "#0284c7", corSuave: "#f0f9ff", corTexto: "#0c4a6e" },
  },
  {
    sigla: "RJ",
    nome: "Rio de Janeiro",
    regiao: "Sudeste",
    quantidadeServicos: 320,
    destaques: ["Cristo Redentor", "Arraial do Cabo", "Paraty e Ilha Grande"],
    tema: { corPrincipal: "#0ea5e9", corSuave: "#f0f9ff", corTexto: "#0369a1" },
  },
  {
    sigla: "SP",
    nome: "São Paulo",
    regiao: "Sudeste",
    quantidadeServicos: 410,
    destaques: ["Gastronomia na Capital", "Ilhabela", "Campos do Jordão"],
    tema: { corPrincipal: "#dc2626", corSuave: "#fef2f2", corTexto: "#7f1d1d" },
  },
  {
    sigla: "MG",
    nome: "Minas Gerais",
    regiao: "Sudeste",
    quantidadeServicos: 195,
    destaques: ["Ouro Preto", "Serra da Canastra", "Inhotim"],
    tema: { corPrincipal: "#d97706", corSuave: "#fffbeb", corTexto: "#78350f" },
  },
  {
    sigla: "RS",
    nome: "Rio Grande do Sul",
    regiao: "Sul",
    quantidadeServicos: 184,
    destaques: ["Serra Gaúcha", "Vale dos Vinhedos", "Cânions de Cambará"],
    tema: { corPrincipal: "#1d4ed8", corSuave: "#eff6ff", corTexto: "#1e3a8a" },
  },
  {
    sigla: "SC",
    nome: "Santa Catarina",
    regiao: "Sul",
    quantidadeServicos: 215,
    destaques: ["Florianópolis", "Balneário Camboriú", "Serra do Rio do Rastro"],
    tema: { corPrincipal: "#0f766e", corSuave: "#f0fdfa", corTexto: "#134e4a" },
  },
  {
    sigla: "PR",
    nome: "Paraná",
    regiao: "Sul",
    quantidadeServicos: 160,
    destaques: ["Cataratas do Iguaçu", "Trem em Morretes", "Parques de Curitiba"],
    tema: { corPrincipal: "#047857", corSuave: "#ecfdf5", corTexto: "#064e3b" },
  },
];

export const PARCEIROS: Parceiro[] = [
  {
    id: 1,
    slug: "luizfilhoturismoceara",
    nome: "Luiz Filho Turismo",
    tema: "Turismo",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Passeios de Buggy, Quadriciclo e Praias",
    
    descricao: "Há 11 anos proporcionando boas experiências aos amigos clientes. Credenciado pelo Ministério do Turismo (Cadastur) e licenciado localmente.",
    
    imagem: "imagens/Luizturismo.jpeg",
    posicaoImagem: "object-[50%_20%]",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5585981462755",
    instagramUrl: "https://www.instagram.com/luizfilhoturismoceara/",
    siteUrl: "https://brasillocal-dr9p.vercel.app/luizfilhoturismoceara",
    estilo: {
      fundo: "bg-amber-50",
      banner: "bg-gradient-to-r from-amber-500 to-cyan-600 text-white",
      botao: "bg-cyan-600 hover:bg-cyan-700 text-white",
      destaque: "text-cyan-700",
    },
    servicos: [
      {
        titulo: "Passeio de Buggy Compartilhado e Privativo",
        preco: "",
        detalhe: "JERICOACARA - MORRO BRANCO - PRAIA DAS FONTES - CANOA QUEBRADA - ÁGUAS BELAS - BEACH PARK - CUMBUCO - LAGOINHA - FLECHEIRAS - MUNDAÚ - PARACURU",
      },
       {
        titulo: "PRAIA & ADRENALINA",
        preco: "",
        detalhe: "SALTOS DE PARAQUEDAS, PARAPENTE,JET, BUGGY, QUADRICICLO, 4X4 PRIVATIVO,ESCUNA, CATAMARÃ.",
      },
       {
        titulo: "Hospedagens em Jericoacara",
        preco: "Consultar Guia",
        detalhe: "",
      },
       {
        titulo: "Hospedagens em Canoa Quebrada",
        preco: "Consultar Guia",
        detalhe: "",
      },
      {
        titulo: "Transfer aeroporto Fortaleza x Jeri x Fortaleza",
        preco: "Consultar Guia",
        detalhe: "",
      },
      {
        titulo: "Transfer aeroporto de Jericoacara x hoteis da vila",
        preco: "Consultar Guia",
        detalhe: "",
      },
    ],
  },
  {
    id: 2,
    slug: "escoladesurf",
    nome: "Surf Ladies Escola de Surf",
    tema: "Esporte",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Aula Experimental de Surf",
    
    descricao: "Aulas de surf e Longboard. ",
    imagem: "/imagens/surf.webp",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5585981803889",
    instagramUrl: "https://www.instagram.com/surf.ladies/",
    estilo: {
      fundo: "bg-cyan-50",
      banner: "bg-gradient-to-r from-cyan-700 to-blue-600 text-white",
      botao: "bg-blue-600 hover:bg-blue-700 text-white",
      destaque: "text-blue-700",
    },
    servicos: [
      {
        titulo: "Aula Experimental de Surf",
        preco: "R$ 80,00 / aula",
        detalhe: "Inclui prancha.",
      },
       {
        titulo: "Aula experimental de Longboard",
        preco: "R$ 80,00 / aula",
        detalhe: "",
      },
    ],
  },
  {
    id: 3,
    slug: "vilatabajara",
    nome: "Vila Tabajara",
    tema: "Shows",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Pagode no Vila Tabajara",
    descricao: "Lugar de gente sem frescura. Rua dos Tabajaras, 502 - Praia de Iracema.",
    imagem: "imagens/vilatabajara.png",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5585998150502",
    instagramUrl: "https://www.instagram.com/vilatabajara/",
    siteUrl: "https://www.instagram.com/vilatabajara/",
    estilo: {
      fundo: "bg-orange-50",
      banner: "bg-gradient-to-r from-orange-700 to-amber-600 text-white",
      botao: "bg-orange-700 hover:bg-orange-800 text-white",
      destaque: "text-orange-700",
    },
    servicos: [
      {
        titulo: "Pagode do Vila",
        preco: "Sábados 15H ÀS 22H",
        detalhe: "Pagode e gente bonita",
      },
    ],
  },
  {
    id: 4,
    slug: "pizzariakulegasrr",
    nome: "Kulegas Lanches",
    tema: "Gastronomia",
    cidade: "Boa Vista",
    estado: "Roraima",
    siglaEstado: "RR",
    destaqueOferta: "Combo Kulegas X Tudo Aloprado + Fritas",
    precoOriginal: 52,
    precoPromocional: 42.9,
    descricao: "Hambúrgueres feitos na brasa com blend especial, queijo coalho maçaricado e molhos da casa.",
    imagem: "imagens/xtudo_kulegas.png",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5595991262664",
    instagramUrl: "https://www.instagram.com/pizzaria_kulegasrr/",
    estilo: {
      fundo: "bg-stone-100",
      banner: "bg-gradient-to-r from-red-800 to-stone-900 text-white",
      botao: "bg-red-700 hover:bg-red-800 text-white",
      destaque: "text-red-700",
    },
    servicos: [
      {
        titulo: "Kulegas lanches",
        preco: "R$ 42,90",
        detalhe: "Burger 180g na brasa, queijo coalho, melaço picante, fritas e refrigerante.",
      },
    ],
  },
  {
    id: 5,
    slug: "acaideiranaleste",
    nome: "Açaideira na Leste",
    tema: "Gastronomia",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Açaí, Culinária de Praia, Surf e Cerveja Gelada",
    descricao: "Açaiteria e Cervejaria ",
    imagem: "/imagens/exposicaopernambuco.jpeg",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5585999990005",
    instagramUrl: "https://www.instagram.com/acaideiranaleste/",
    estilo: {
      fundo: "bg-emerald-50",
      banner: "bg-gradient-to-r from-emerald-800 to-teal-700 text-white",
      botao: "bg-emerald-700 hover:bg-emerald-800 text-white",
      destaque: "text-emerald-700",
    },
    servicos: [
      {
        titulo: "Aluguel de pranchas",
        preco: "Quarta a Domingo, 8h a 18h",
        detalhe: "📍Praia da Leste Oeste",
      },
    ],
  },
  {
    id: 6,
    slug: "pousafolhatropical",
    nome: "Pousada Folha Tropical ",
    tema: "Hotelaria",
    cidade: "Pipa",
    estado: "Rio Grande do Norte",
    siglaEstado: "RN",
    destaqueOferta: "Diária Suíte Casal + Café",
    precoOriginal: 390,
    precoPromocional: 320,
    descricao: "Pousada com café da manhã regional incluso, piscina e suítes familiares.",
    imagem: "/imagens/folhatropical.png",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5584994075807",
    instagramUrl: "https://www.instagram.com/casafolhatropical/",
    siteUrl: "https://brasillocal-dr9p.vercel.app/pousafolhatropical",
    comodidades: ["Café da manhã incluso", "Piscina", "Wi-Fi Grátis", "Frente-mar"],
    estilo: {
      fundo: "bg-teal-50",
      banner: "bg-gradient-to-r from-teal-700 to-cyan-700 text-white",
      botao: "bg-teal-700 hover:bg-teal-800 text-white",
      destaque: "text-teal-700",
    },
    servicos: [
      {
        titulo: "Suíte Casal Vista Mar (Diária)",
        preco: "R$ 320,00 / noite",
        detalhe: "Cama queen-size, ar-condicionado, varanda com rede e café da manhã completo.",
      },
    ],
  },
  {
    id: 7,
    slug: "esquinadochef",
    nome: " Happy Hour - Heineken",
    tema: "Gastronomia",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Sexta Diferenciada - Mateus Cavalcante / Raul Diferenciado ",
    precoOriginal: 18,
    precoPromocional: 11.90,
    descricao: "Sua Esquina Favorita de Fortaleza -📍Rua Joaquim Torres, 888 ",
    imagem: "/imagens/esquinachef2.png",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "558588988430518",
    instagramUrl: "https://www.instagram.com/esquinadochef_/",
    siteUrl: "https://brasillocal-dr9p.vercel.app/esquinadochef",
    comodidades: ["Música boa", "Cerveja Gelada", "Gente Bonita", "Muita Diversão"],
    estilo: {
      fundo: "bg-teal-50",
      banner: "bg-gradient-to-r from-teal-700 to-cyan-700 text-white",
      botao: "bg-teal-700 hover:bg-teal-800 text-white",
      destaque: "text-teal-700",
    },
    servicos: [
      {
        titulo: "Léo Pagode",
        preco: "Quinta Feira 19/11 a partir das 20:30",
        detalhe: "",
      },
    ],
  },
   {
    id: 8,
    slug: "arenadohumor",
    nome: "Arena do Humor",
    tema: "Shows",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Diversão garantida com 4 shows de Humor toda noite",
    descricao: "Faça sua reserva e ganhe desconto! -📍Avenida Beira Mar, 3221 - Meireles ",
    imagem: "/imagens/arenadohumor2.png",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5585999550771",
    instagramUrl: "https://www.instagram.com/arenadohumor/",
    siteUrl: "https://brasillocal-dr9p.vercel.app/arenadohumor",
    comodidades: ["Diversos Pratos", "Cerveja Gelada", "Risos", "Muita Diversão"],
    estilo: {
      fundo: "bg-teal-100",
      banner: "bg-gradient-to-r from-teal-700 to-cyan-700 text-white",
      botao: "bg-teal-700 hover:bg-teal-800 text-white",
      destaque: "text-teal-700",
    },
    servicos: [
      {
        titulo: "Show de Humor na Beira mar mais linda do Nordeste",
        preco: "todas as noites, a partir das 20:00",
        detalhe: "",
      },
    ],
  },
  {
    id: 9,
    slug: "novosbohemios",
    nome: "Novos Bohemios",
    tema: "Gastronomia",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Gastronomia e Bohemia",
    descricao: "📍Rua João Cordeiro, 219 - Meireles ",
    imagem: "/imagens/novosbohemios.png",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5585999550771",
    instagramUrl: "https://www.instagram.com/novosboemios_/",
    siteUrl: "https://brasillocal-dr9p.vercel.app/novosbohemios",
    comodidades: ["Comida Boa", "Cerveja Gelada"],
    estilo: {
      fundo: "bg-teal-100",
      banner: "bg-gradient-to-r from-teal-700 to-cyan-700 text-white",
      botao: "bg-teal-700 hover:bg-teal-800 text-white",
      destaque: "text-teal-700",
    },
    servicos: [
      {
        titulo: "Excelentes Petiscos, e música de qualidade",
        preco: "Segunda a Sexta - 17:00h às 00h / Sábado e Domingo 11h às 00h",
        detalhe: "",
      },
    ],
  },
  {
    id: 10,
    slug: "jeanfreireboxe",
    nome: "Treinador com mais de 20 anos de boxe",
    tema: "Esporte",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Jean Freire - Aulas de Boxe",
    descricao: "Agende a sua aula experimental já!",
    imagem: "/imagens/jeanboxe3.png",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5585996803075",
    instagramUrl: "https://www.instagram.com/jeanfreireboxing/",
    siteUrl: "https://brasillocal-dr9p.vercel.app/jeanfreireboxe",
    
    estilo: {
      fundo: "bg-teal-50",
      banner: "bg-gradient-to-r from-teal-700 to-cyan-700 text-white",
      botao: "bg-teal-700 hover:bg-teal-800 text-white",
      destaque: "text-teal-700",
    },
    servicos: [
      {
        titulo: "Aulas de Boxe, particulares e em grupo",
        preco: "Consultar horários",
        detalhe: "",
      },
       {
        titulo: "Aulas de Academia",
        preco: "Consultar horários",
        detalhe: "",
      },
    ],
  },
  {
    id: 11,
    slug: "felipedurand",
    nome: "Felipe Durand",
    tema: "Shows",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Contrate para shows",
    descricao: "",
    imagem: "/imagens/felipedurant.png",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5585982218371",
    instagramUrl: "https://www.instagram.com/felipedurand_/",
    siteUrl: "https://brasillocal-dr9p.vercel.app/felipedurand",
    comodidades: ["Forró", "Sertanejo", "MPB"],
    estilo: {
      fundo: "bg-teal-100",
      banner: "bg-gradient-to-r from-teal-700 to-cyan-700 text-white",
      botao: "bg-teal-700 hover:bg-teal-800 text-white",
      destaque: "text-teal-700",
    },
    servicos: [
      {
        titulo: "Qualidade e diversão garantida",
        preco: "Agenda aberta",
        detalhe: "",
      },
    ],
  },
  {
    id: 12,
    slug: "rastaprariba",
    nome: "Rasta pra Riba",
    tema: "Shows",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "A Top dos Paredões",
    descricao: "A Top dos Paredões",
    imagem: "/imagens/rastaprariba.png",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5585981864728",
    instagramUrl: "https://www.instagram.com/rastaprariba_/",
    siteUrl: "https://brasillocal-dr9p.vercel.app/rastaprariba",
    comodidades: ["Forró",],
    estilo: {
      fundo: "bg-teal-100",
      banner: "bg-gradient-to-r from-teal-700 to-cyan-700 text-white",
      botao: "bg-teal-700 hover:bg-teal-800 text-white",
      destaque: "text-teal-700",
    },
    servicos: [
      {
        titulo: "Contrate já a Top dos Paredões",
        preco: "Agenda aberta",
        detalhe: "Sr Petisco hoje a noite",
      },
    ],
  },
  {
    id: 13,
    slug: "wallancantor",
    nome: "Wallan Cantor",
    tema: "Cultura",
    subcategoria: "Gêneros Musicais",
    estiloMusical: "Forró",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Ouça Vaquejada ta na moda no Sua música",
    descricao: "O melhor do forró e vaquejada! Ouça o novo repertório oficial nas plataformas digitais e contrate para o seu evento.",
    imagem: "/imagens/wallancantor.png",
    posicaoImagem: "object-[50%_20%]",
    corBadge: "bg-blue-50 text-blue-700",
    whatsapp: "5585997152110",
    textoBotao: "Contrate para Shows (WhatsApp)",
    instagramUrl: "https://www.instagram.com/wallancantor/",
    siteUrl: "https://brasillocal-dr9p.vercel.app/wallancantor",
    comodidades: ["Forró",],
    linksMusicais: [
      {
        plataforma: "suamusica",
        titulo: "Ouça e Baixe no Sua Música",
        subtitulo: "CD Oficial Julho 2026 • Repertório Novo",
        url: "https://suamusica.com.br/wallanlopezD/wallan-cantor-oficial-julho-2026",
      },
      {
        plataforma: "spotify",
        titulo: "Ouça no Spotify",
        subtitulo: "Lançamento Oficial • Streaming",
        url: "https://open.spotify.com/intl-pt/track/222DWLQnqpmbII81jiAiN8",
      },
      {
        plataforma: "youtube",
        titulo: "Inscreva-se no YouTube",
        subtitulo: "Clipes oficiais e shows completos (@wallancantoroficial)",
        url: "https://www.youtube.com/@wallancantoroficial",
      },
    ],
    agendaShows: [
      {
        dia: "28",
        mes: "NOV",
        cidade: "Fortaleza - CE",
        local: "Casa de Shows Vila do Forró",
        horario: "22h00",
      },
      {
        dia: "05",
        mes: "DEZ",
        cidade: "Aquiraz - CE",
        local: "Arena Litoral Fest",
        horario: "23h30",
      },
      {
        dia: "12",
        mes: "DEZ",
        cidade: "Sobral - CE",
        local: "Parque de Vaquejada",
        horario: "01h00",
      },
    ],
    estilo: {
      fundo: "bg-slate-950",
      banner: "bg-gradient-to-br from-amber-600 via-orange-700 to-slate-950 text-white",
      botao: "bg-emerald-500 hover:bg-emerald-600 text-slate-950",
      destaque: "text-amber-400",
    },
    servicos: [
      {
        titulo: "Show Completo (Banda + Estrutura)",
        preco: "Contratação Direta",
        detalhe:
          "Repertório atualizado de forró e vaquejada para festas, vaquejadas, prefeituras e eventos privados.",
      },
    ],
  },
    // ==========================================
  // 🛒 SEGMENTO: COMÉRCIO LOCAL
  // ==========================================
  {
    id: 14,
    slug: "mercadinhogastemenos",
    nome: "O Mercadinho da família no Joaquim Távora",
    tema: "Comércio",
    subcategoria: "Mercadinhos",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Ofertas da Semana",
    descricao:
      "Tudo o que você precisa no dia a dia: mercearia completa, hortifrúti fresquinho, bebidas geladas, limpeza e utilidades.",
    imagem: "/imagens/mrc.png",
    corBadge: "bg-emerald-50 text-emerald-700",
    whatsapp: "5585988441699",
    instagramUrl: "https://www.instagram.com/mercadinhogastemenos/",
    textoBotao: "Fazer Pedido pelo WhatsApp",
    mensagemWhatsCustom:
      "Olá! Vi o Mercadinho no Portal Brasil Local e gostaria de fazer um pedido / consultar produtos.",
    comodidades: [
      "Entrega rápida na região",
      "Aceitamos Pix, Cartão e Vale",
      "Hortifrúti diário",
      "Bebidas geladas",
    ],
    estilo: {
      fundo: "bg-emerald-50/70",
      banner: "bg-gradient-to-r from-emerald-700 to-green-600 text-white",
      botao: "bg-emerald-600 hover:bg-emerald-700 text-white",
      destaque: "text-emerald-700",
    },
    servicos: [
      {
        titulo: "Kit Churrasco & Bebidas Geladas",
        preco: "Consulte valores",
        imagem:"imagens/churrasco.png",
        detalhe:
          "Carvão, gelo, carnes selecionadas, refrigerantes e cervejas trincando para o seu fim de semana.",
      },
      {
        titulo: "Compras do Mês & Feira da Semana",
        preco: "Entrega Grátis*",
        detalhe:
          "Envie sua lista pelo WhatsApp que separamos tudo e entregamos na sua porta.",
      },
      {
        titulo: "Utilidades & Artigos para o Lar",
        preco: "Preços populares",
        detalhe:
          "Produtos de limpeza, higiene pessoal, descartáveis e itens de emergência para casa.",
      },
    ],
  },
    // ==========================================
  // 💇‍♀️ SEGMENTO: SERVIÇOS (BELEZA & ESTÉTICA)
  // ==========================================
  {
    id: 15,
    slug: "naycabelos",
    nome: "Nay Cabelos",
    tema: "Serviços",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Combo Escova + Hidratação Profunda",
    
    descricao:
      "Especialistas em realçar a sua beleza: cortes, escovas, coloração, mechas, cronograma capilar e design de sobrancelhas.",
    imagem: "/imagens/naycabelos.png",
    posicaoImagem: "object-[50%_20%]",
    corBadge: "bg-pink-50 text-pink-700",
    whatsapp: "558596659697",
    instagramUrl: "https://www.instagram.com/naycabelos8_/",
    textoBotao: "Agendar Horário no WhatsApp",
    mensagemWhatsCustom:
      "Olá! Vi o Studio no Portal Brasil Local e gostaria de verificar horários disponíveis.",
    comodidades: [
      "Atendimento com hora marcada",
      "Ambiente climatizado",
      "Produtos profissionais",
      "Aceitamos Pix e Cartão",
    ],
    estilo: {
      fundo: "bg-rose-50/70",
      banner: "bg-gradient-to-r from-rose-700 via-pink-700 to-rose-900 text-white",
      botao: "bg-rose-600 hover:bg-rose-700 text-white",
      destaque: "text-rose-700",
    },
    servicos: [
      {
        titulo: "Escova Inteligente",
        preco: "",
        detalhe:
          "Tratamento nutritivo para devolver o brilho e maciez dos fios com finalização impecável.",
      },
      {
        titulo: "Corte",
        preco: "",
        detalhe:
          "Corte personalizado para o formato do seu rosto com lavagem e secagem.",
      },
      {
        titulo: "Hidrataçao",
        preco: "Avaliação gratuita",
        detalhe:
          "Técnicas modernas com proteção dos fios para um resultado natural e luminoso.",
      },
      {
        titulo: "Cronograma",
        preco: "",
        detalhe:
          "Alinhamento perfeito valorizando o olhar com acabamento natural.",
      },
       {
        titulo: "Botox",
        preco: "",
        detalhe:
          "Revitalização Total",
      },
    ],
  },
    // ==========================================
  // 🚗 SEGMENTO: SERVIÇOS (ESTÉTICA AUTOMOTIVA)
  // ==========================================
  {
    id: 16,
    slug: "maquineestetica",
    nome: "Maquine Estética Automotiva",
    tema: "Serviços",
    cidade: "Boa Vista",
    estado: "Roraima",
    siglaEstado: "RR",
    destaqueOferta: "Polimento Técnico + Cristalização de Pintura",
    precoOriginal: 450,
    precoPromocional: 349.9,
    descricao:
      "Cuidado profissional para o seu veículo: polimento técnico, vitrificação, higienização interna, limpeza de bancos e revitalização de faróis. - Rua Jorge Fraxe, 1444 - Caimbé, Boa Vista.",
    imagem: "/imagens/maquine.png",
    corBadge: "bg-sky-50 text-sky-700",
    whatsapp: "5595991396524",
    textoBotao: "Solicitar Orçamento no WhatsApp",
    mensagemWhatsCustom:
      "Olá! Vi a BrilhoCar no Portal Brasil Local e gostaria de um orçamento para estética automotiva.",
    comodidades: [
      "Produtos de alta performance",
      "Atendimento agendado",
      
      "Orçamento rápido pelo WhatsApp",
    ],
    estilo: {
      fundo: "bg-slate-950",
      banner: "bg-gradient-to-r from-slate-900 via-sky-900 to-slate-950 text-white",
      botao: "bg-sky-500 hover:bg-sky-400 text-slate-950",
      destaque: "text-sky-400",
    },
    servicos: [
      {
        titulo: "Lavagem de Manutenção",
        preco: "",
        detalhe:
          "Remoção de micro-riscos, manchas de sol e oxidação, devolvendo o brilho espelhado de carro zero.",
      },
      {
        titulo: "Lavagem Geral",
        preco: "",
        detalhe:
          "Limpeza profunda de bancos (tecido ou couro), teto, carpetes, painel e oxi-sanitização contra odores.",
      },
      {
        titulo: "Lavagem e higienização",
        preco: "",
        detalhe:
          "Remoção do amarelado e opacidade das lentes com aplicação de proteção UV.",
      },
        {
        titulo: "Polimento técnico e vitrificação",
        preco: "",
        detalhe:
          "Remoção do amarelado e opacidade das lentes com aplicação de proteção UV.",
      },
       {
        titulo: "Tratamento de farol",
        preco: "",
        detalhe:
          "Remoção do amarelado e opacidade das lentes com aplicação de proteção UV.",
      },
       {
        titulo: "Descontaminação de vidro e polimento",
        preco: "",
        detalhe:
          "Remoção do amarelado e opacidade das lentes com aplicação de proteção UV.",
      },
    ],
  },

  {
    id: 21,
    slug: "altpinturaautomotiva",
    nome: "Alt Pintura Automotiva",
    tema: "Serviços",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Especialista em Pintura Automotiva",
    
    descricao:
      "Rua Pastor Samuel Munguba, 1498 - Rodolfo Teófilo, Fortaleza -CE.",
    imagem: "/imagens/thiagopintura.png",
    corBadge: "bg-sky-50 text-sky-700",
    whatsapp: "5585992084527",
    textoBotao: "Solicitar Orçamento no WhatsApp",
    mensagemWhatsCustom:
      "Olá! Vi a Alt no Portal Brasil Local e gostaria de um orçamento para pintura automotiva.",
    comodidades: [
      "Qualidade",
      "Profissionalismo",
      "Acabamento Premium",
    ],
    estilo: {
      fundo: "bg-slate-950",
      banner: "bg-gradient-to-r from-slate-900 via-sky-900 to-slate-950 text-white",
      botao: "bg-sky-500 hover:bg-sky-400 text-slate-950",
      destaque: "text-sky-400",
    },
    servicos:  [{
        titulo: "Pintura Automotiva Profissional",
        preco: "",
        imagem: "imagens/thiagopintura2.png",
        detalhe:
          "Produtos Premium",
      },
    
      
    ],
  },
    // ==========================================
  // 🏍️ SEGMENTO: VEÍCULOS (CARROS E MOTOS)
  // ==========================================
  {
    id: 17,
    slug: "alexandreveiculos",
    nome: "Alexandre Veículos",
    tema: "Comércio",
    subcategoria: "Automóveis",
    cidade: "Boa Vista",
    estado: "Roraima",
    siglaEstado: "RR",
    destaqueOferta: "Carros e Motos Revisados • Financiamento e Troca",
    descricao:
      "Compra, venda, troca e financiamento de carros e motos seminovos com procedência garantida, garantia de motor e câmbio e aprovação rápida.",
    imagem: "/imagens/alexandreveiculos.png",
    corBadge: "bg-indigo-50 text-indigo-700",
    whatsapp: "559581182090",
    textoBotao: "Simular Financiamento no WhatsApp",
    mensagemWhatsCustom:
      "Olá! Vi o estoque da Prime Veículos no Portal Brasil Local e gostaria de saber mais sobre os modelos disponíveis.",
    comodidades: [
      "Aceitamos carro ou moto na troca",
      "Financiamento em até 60x",
      "Veículos periciados e revisados",
      "Entrada facilitada no cartão",
    ],
    estilo: {
      fundo: "bg-slate-950",
      banner: "bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 text-white",
      botao: "bg-indigo-500 hover:bg-indigo-400 text-white",
      destaque: "text-indigo-400",
    },
    servicos: [
      {
        titulo: "Honda CG 160 Titan EX (2024)",
        preco: "R$ 18.900,00",
        imagem: "imagens/honda24.png",
        detalhe:
          "Único dono, apenas 8.500 km rodados, partida elétrica, freio combinado e IPVA pago.",
      },
      {
        titulo: "Chevrolet Onix LT 1.0 Turbo (2023)",
        preco: "R$ 74.500,00",
        imagem: "imagens/onix2024.png",
        detalhe:
          "Completo, multimídia MyLink, ar-condicionado, direção elétrica e baixa quilometragem.",
      },
      {
        titulo: "Yamaha Fazer FZ25 ABS (2024)",
        preco: "R$ 23.400,00",
        imagem: "imagens/chicoyamaha.png",
        detalhe:
          "Freios ABS nas duas rodas, painel digital, iluminação em LED e revisões em dia.",
      },
      {
        titulo: "Avaliação do seu Veículo na Troca",
        preco: "Avaliação na hora",
        imagem: "imagens/carrovelho.png",
        detalhe:
          "Envie fotos e ano do seu carro ou moto pelo WhatsApp para receber uma proposta rápida.",
      },
    ],
  },
    // ==========================================
  // 🏠 SEGMENTO: IMÓVEIS (VENDA E ALUGUEL)
  // ==========================================
  {
    id: 18,
    slug: "horizonteimoveisce",
    nome: "Horizonte Imóveis & Consultoria",
    tema: "Comércio",
    subcategoria: "Imóveis",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Casas, Apartamentos e Locação em Fortaleza",
    descricao:
      "Assessoria completa para compra, venda e aluguel de imóveis residenciais e comerciais com segurança jurídica e atendimento personalizado.",
    imagem: "https://unsplash.com",
    corBadge: "bg-teal-50 text-teal-700",
    whatsapp: "5585999990012",
    textoBotao: "Agendar Visita no WhatsApp",
    mensagemWhatsCustom:
      "Olá! Vi o catálogo da Horizonte Imóveis no Portal Brasil Local e gostaria de agendar uma visita.",
    comodidades: [
      "Financiamento Caixa / Bancos",
      "Análise de crédito gratuita",
      "Imóveis prontos e na planta",
      "Locação residencial e comercial",
    ],
    estilo: {
      fundo: "bg-stone-50",
      banner: "bg-gradient-to-r from-teal-900 via-emerald-800 to-teal-950 text-white",
      botao: "bg-teal-700 hover:bg-teal-800 text-white",
      destaque: "text-teal-700",
    },
    servicos: [
      {
        titulo: "Casa Duplex 3 Suítes • Eusébio / CE",
        preco: "R$ 580.000,00 (Venda)",
        detalhe:
          "Condomínio fechado com área de lazer completa, quintal privativo, 3 vagas e acabamento premium.",
      },
      {
        titulo: "Apartamento 2 Quartos • Aldeota (Locação)",
        preco: "R$ 2.100,00 / mês",
        detalhe:
          "Nascente, sala ampla, varanda, cozinha projetada, 1 vaga coberta e portaria 24h.",
      },
      {
        titulo: "Apartamento na Planta • Minha Casa Minha Vida",
        preco: "A partir de R$ 215.000",
        detalhe:
          "Entrada facilitada em até 48x, subsídio do governo e área de lazer com piscina e deck.",
      },
      {
        titulo: "Anuncie seu Imóvel Conosco",
        preco: "Avaliação gratuita",
        detalhe:
          "Quer vender ou alugar sua casa, apartamento ou ponto comercial? Fale direto com nossa equipe.",
      },
    ],
  },
  // ==========================================
  // 🏠 SEGMENTO: IMÓVEIS (VENDA E ALUGUEL)
  // ==========================================
  {
    id: 19,
    slug: "corretorasandra",
    nome: "Corretora Sandra Pinheiro",
    tema: "Comércio",
    subcategoria: "Imóveis",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Casas, Apartamentos e Locação em Fortaleza",
    descricao:
      "Assessoria completa para compra, venda e aluguel de imóveis residenciais e comerciais com segurança jurídica e atendimento personalizado.",
    imagem: "imagens/sandrapinheiro.png",
    corBadge: "bg-teal-50 text-teal-700",
    whatsapp: "558598451288",
    instagramUrl: "https://www.instagram.com/sandramonicah_imoveis/",
    textoBotao: "Agendar Visita no WhatsApp",
    mensagemWhatsCustom:
      "Olá! Vi o catálogo da Horizonte Imóveis no Portal Brasil Local e gostaria de agendar uma visita.",
    comodidades: [
      "Loteamentos",
      "Análise de crédito gratuita",
      "Imóveis prontos e na planta",
      "Locação residencial e comercial",
    ],
    estilo: {
      fundo: "bg-stone-50",
      banner: "bg-gradient-to-r from-teal-900 via-emerald-800 to-teal-950 text-white",
      botao: "bg-teal-700 hover:bg-teal-800 text-white",
      destaque: "text-teal-700",
    },
    servicos: [
      {
        titulo: "Casa Duplex 3 Suítes • Eusébio / CE",
        preco: "R$ 580.000,00 (Venda)",
        detalhe:
          "Condomínio fechado com área de lazer completa, quintal privativo, 3 vagas e acabamento premium.",
      },
      {
        titulo: "Apartamento 2 Quartos • Aldeota (Locação)",
        preco: "R$ 2.100,00 / mês",
        detalhe:
          "Nascente, sala ampla, varanda, cozinha projetada, 1 vaga coberta e portaria 24h.",
      },
      {
        titulo: "Apartamento na Planta • Minha Casa Minha Vida",
        preco: "A partir de R$ 215.000",
        detalhe:
          "Entrada facilitada em até 48x, subsídio do governo e área de lazer com piscina e deck.",
      },
      {
        titulo: "Anuncie seu Imóvel Conosco",
        preco: "Avaliação gratuita",
        detalhe:
          "Quer vender ou alugar sua casa, apartamento ou ponto comercial? Fale direto com nossa equipe.",
      },
    ],
  },
    // ==========================================
  // 🏠 SEGMENTO: IMÓVEIS (VENDA E ALUGUEL)
  // ==========================================
  {
    id: 20,
    slug: "horizonteimoveisce",
    nome: "Horizonte Imóveis & Consultoria",
    tema: "Comércio",
    cidade: "Fortaleza",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Casas, Apartamentos e Locação em Fortaleza",
    descricao:
      "Assessoria completa para compra, venda e aluguel de imóveis residenciais e comerciais com segurança jurídica e atendimento personalizado.",
    imagem: "https://unsplash.com",
    corBadge: "bg-teal-50 text-teal-700",
    whatsapp: "5585999990012",
    instagramUrl: "",
    textoBotao: "Agendar Visita no WhatsApp",
    mensagemWhatsCustom:
      "Olá! Vi o catálogo da Horizonte Imóveis no Portal Brasil Local e gostaria de agendar uma visita.",
    comodidades: [
      "Financiamento Caixa / Bancos",
      "Análise de crédito gratuita",
      "Imóveis prontos e na planta",
      "Locação residencial e comercial",
    ],
    estilo: {
      fundo: "bg-stone-50",
      banner: "bg-gradient-to-r from-teal-900 via-emerald-800 to-teal-950 text-white",
      botao: "bg-teal-700 hover:bg-teal-800 text-white",
      destaque: "text-teal-700",
    },
    servicos: [
      {
        titulo: "Casa Duplex 3 Suítes • Eusébio / CE",
        preco: "R$ 580.000,00 (Venda)",
        detalhe:
          "Condomínio fechado com área de lazer completa, quintal privativo, 3 vagas e acabamento premium.",
      },
      {
        titulo: "Apartamento 2 Quartos • Aldeota (Locação)",
        preco: "R$ 2.100,00 / mês",
        detalhe:
          "Nascente, sala ampla, varanda, cozinha projetada, 1 vaga coberta e portaria 24h.",
      },
      {
        titulo: "Apartamento na Planta • Minha Casa Minha Vida",
        preco: "A partir de R$ 215.000",
        detalhe:
          "Entrada facilitada em até 48x, subsídio do governo e área de lazer com piscina e deck.",
      },
      {
        titulo: "Anuncie seu Imóvel Conosco",
        preco: "Avaliação gratuita",
        detalhe:
          "Quer vender ou alugar sua casa, apartamento ou ponto comercial? Fale direto com nossa equipe.",
      },
    ],
  },
 // ==========================================
  // 🏠 SEGMENTO: Barracas de Praia
  // ==========================================
 {
   id: 22,
    slug: "palhocaoceano",
    nome: "Palhoça Oceano",
    tema: "Turismo",
    subcategoria: "Barracas de Praia",
    cidade: "Beberibe",
    estado: "Ceará",
    siglaEstado: "CE",
    destaqueOferta: "Viva momentos inesquecíveis",
    descricao:
      "Avenida Beira Mar - Praia do Morro Branco - Palhoça CE.",
    imagem: "/imagens/palhocaprinc.jpeg",
    corBadge: "bg-indigo-50 text-indigo-700",
    whatsapp: "5585996906187",
     instagramUrl: "https://www.instagram.com/palhocaocean/",
     siteUrl: "https://brasillocal-dr9p.vercel.app/palhocaoceano",
    textoBotao: "Entrar em contato",
    mensagemWhatsCustom:
      "Olá! Vi a Palhoça Oceano no Portal Brasil Local e gostaria de saber mais sobre a barraca",
    comodidades: [
      "Peixe Fresquinho",
      "Camarão Delicioso",
      "Carnes Grelhadas",
      "Bebidas Geladas",
    ],
    estilo: {
      fundo: "bg-slate-950",
      banner: "bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 text-white",
      botao: "bg-indigo-500 hover:bg-indigo-400 text-white",
      destaque: "text-indigo-400",
    },
    servicos: [
      {
        titulo: "Melhor cenário do Litoral Cearense",
        preco: "",
        imagem: "imagens/palhoca2.jpeg",
        detalhe:
          "",
      },
      {
        titulo: "Venha viver e curtir suas férias",
        preco: "",
        imagem: "imagens/palhoca3.jpeg",
        detalhe:
          "",
      },
      {
        titulo: "Esperamos você!",
        preco: "",
        imagem: "imagens/palhoca7.png",
        detalhe:
          "",
      },
      {
        titulo: "Sol, Mar e Momentos Inesquecíveis!",
        preco: "",
        imagem: "imagens/palhoca4.jpeg",
        detalhe:
          "",
      },
    ],
  },


 





];

export const ARTIGOS_BLOG: ArtigoBlog[] = [
   {
    id: 1, // Confira se este ID não está repetido na sua lista ARTIGOS_BLOG
    titulo:
      "Bate-papo exclusivo: Wallan Cantor fala sobre repertório de vaquejada, novos lançamentos e agenda no Ceará",
    resumo:
      "Direto de Fortaleza, o artista destaca os bastidores da preparação dos shows, o carinho do público nas festas e onde ouvir os sucessos atualizados.",
    categoria: "Entrevista • Cultura & Música",
    dataPublicacao: "02 de Dezembro, 2026",
    parceiroNome: "Acessar página oficial de Wallan Cantor",
    parceiroSlug: "/wallan",
    imagem: "/imagens/wallancantor.png", // Use a mesma foto oficial dele ou uma foto de palco
    conteudo: [
      "Com presença marcante nos palcos do Ceará e um repertório que mistura o melhor do forró atualizado e da música de vaquejada, Wallan Cantor vem conquistando cada vez mais espaço nas festas, eventos privados e programações culturais da região.",
      "Em conversa com a equipe do Portal Brasil Local, o cantor destacou que o segredo para manter a energia do público do início ao fim da apresentação está na escolha cuidadosa das faixas e na proximidade com os fãs. 'A gente prepara cada show pensando em quem sai de casa para se divertir, cantar junto e viver uma noite inesquecível', afirma o artista.",
      "Além das apresentações ao vivo, Wallan também tem investido forte na presença digital, disponibilizando seus lançamentos e gravações atualizadas no Spotify, YouTube e Sua Música para que o público acompanhe as novidades antes mesmo de chegar aos eventos.",
      "Para contratantes de eventos, prefeituras e casas de show interessados em levar o show completo com banda e estrutura, a agenda de próximas datas e o canal direto de orçamento já estão disponíveis na página oficial do artista aqui no Portal Brasil Local.",
    ],
  },


  
 
];
