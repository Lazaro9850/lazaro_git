import deskdeck from "@/img/deskdeck.webp"
import salarios from "@/img/salarios.webp"
import systemMsg from "@/img/system-msg.webp"

/* Todo o conteúdo do site e do currículo em PDF sai daqui. */

export const PERFIL = {
  nome: "Lázaro Gabriel",
  titulo: "Desenvolvedor Python e Django",
  /** Para quem não é da área entender o que o título quer dizer. */
  resumo: "Crio sites e sistemas. Hoje sou estagiário na MUPI Systems.",
  email: "lazaropessoal9850@gmail.com",
  telefone: "(38) 99850-4294",
  linkedin: "https://www.linkedin.com/in/l%C3%A1zaro-cardoso-8513a1369/",
  github: "https://github.com/Lazaro9850",
  site: "https://lazaro9850.github.io/lazaro_git/",
  /** Gerado por `npm run curriculo`. */
  curriculo: `${import.meta.env.BASE_URL}curriculo-lazaro-gabriel.pdf`,
}

export const MENSAGEM = "Olá, Lázaro! Vi seu portfólio e quero conversar."

/** Link que abre o WhatsApp com a mensagem já escrita. */
export const whatsapp = (texto: string) =>
  `https://wa.me/55${PERFIL.telefone.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`

export const SECOES = [
  { id: "inicio", nome: "Início" },
  { id: "carreira", nome: "Carreira" },
  { id: "tecnologias", nome: "Tecnologias" },
  { id: "projetos", nome: "Projetos" },
  { id: "contato", nome: "Contato" },
] as const

/** De hoje até a base: cada item é uma camada da tela de carreira. */
export const TRAJETORIA = [
  {
    palavra: "MUPI",
    situacao: "Trabalho atual",
    titulo: "Estagiário de desenvolvimento",
    lugar: "MUPI Systems",
    texto:
      "Programo em Python e uso o Django, a ferramenta que transforma esse código em sistemas para a web.",
  },
  {
    palavra: "Unimontes",
    situacao: "Faculdade em andamento",
    titulo: "Sistemas de Informação",
    lugar: "Unimontes, Universidade Estadual de Montes Claros",
    texto:
      "Programação, banco de dados e gestão. Fora da aula, resolvo problemas em Python e Java.",
  },
  {
    palavra: "PROZ",
    situacao: "Curso técnico concluído",
    titulo: "Técnico em Desenvolvimento de Sistemas",
    lugar: "PROZ",
    texto:
      "Formação técnica em programação, banco de dados e criação de sistemas.",
  },
] as const

export const TECNOLOGIAS = {
  diaADia: ["Python", "Django"],
  nosProjetos: ["JavaScript", "TypeScript", "React", "HTML", "CSS", "Git"],
  desafios: ["Java"],
  outras: ["Django REST", "PostgreSQL"],
}

export type TomTecla = "claro" | "celeste" | "escuro"

/** Fileiras do teclado da tela de tecnologias. Todas somam o mesmo tamanho. */
export const TECLADO: {
  nome: string
  tamanho: number
  tom: TomTecla
  /** Aparece quando a tecla é apertada. */
  onde: string
}[][] = [
  [
    { nome: "HTML", tamanho: 1, tom: "celeste", onde: "este site" },
    { nome: "CSS", tamanho: 1, tom: "celeste", onde: "este site" },
    { nome: "SQL", tamanho: 1, tom: "celeste", onde: "PostgreSQL" },
    { nome: "Git", tamanho: 1, tom: "claro", onde: "todos os projetos" },
  ],
  [
    { nome: "JavaScript", tamanho: 2, tom: "claro", onde: "este site" },
    { nome: "TypeScript", tamanho: 2, tom: "claro", onde: "System Msg" },
  ],
  [
    { nome: "Java", tamanho: 1.2, tom: "claro", onde: "DeskDeck e Beecrowd" },
    { nome: "React", tamanho: 1.3, tom: "celeste", onde: "System Msg" },
    { nome: "Django", tamanho: 1.5, tom: "escuro", onde: "MUPI Systems" },
  ],
  [
    {
      nome: "Python",
      tamanho: 4,
      tom: "escuro",
      onde: "Salários, DeskDeck e Beecrowd",
    },
  ],
]

export type Projeto = {
  id: string
  nome: string
  /** Para que serve, sem termos técnicos. */
  descricao: string
  destaque: string
  /** Decisões e dificuldades, para quem é da área. */
  detalhes: string
  tecnologias: string[]
  imagem?: string
  links: { nome: string; href: string }[]
}

export const PROJETOS: Projeto[] = [
  {
    id: "salarios",
    nome: "Salários",
    descricao:
      "Mostra quanto ganha quem trabalha com dados, por cargo, experiência e país.",
    destaque: "133 mil salários, de 2020 a 2025",
    detalhes:
      "Começou em uma imersão da Alura. Depois dela, separei os cálculos da tela, corrigi filtros, criei novas análises e escrevi testes. Os gráficos usam a mediana, porque poucos salários muito altos distorcem a média.",
    tecnologias: ["Python", "Streamlit", "pandas", "Plotly"],
    imagem: salarios,
    links: [
      {
        nome: "Ver código no GitHub",
        href: "https://github.com/Lazaro9850/imersao_dados_python",
      },
    ],
  },
  {
    id: "system-msg",
    nome: "System Msg",
    descricao:
      "Demonstração de bate-papo: abra duas janelas do mesmo navegador e converse entre elas, sem criar conta.",
    destaque: "Funciona sem servidor",
    detalhes:
      "Era um exercício escolar que parou quando o servidor do professor saiu do ar. Foi reescrito para as abas do navegador conversarem entre si. A versão nova também corrige uma falha: qualquer visitante podia apagar as mensagens de todos.",
    tecnologias: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    imagem: systemMsg,
    links: [
      {
        nome: "Abrir o chat",
        href: "https://lazaro9850.github.io/System_Msg/",
      },
      {
        nome: "Ver código no GitHub",
        href: "https://github.com/Lazaro9850/System_Msg",
      },
    ],
  },
  {
    id: "deskdeck",
    nome: "DeskDeck",
    descricao:
      "Aproveita um tablet velho: ele vira um painel para controlar o computador, até por voz.",
    destaque: "Roda em tablets de 2012",
    detalhes:
      "O tablet fala com o computador só pelo cabo USB, sem abrir porta na rede. A voz vira texto no próprio computador, e só esse texto vai para a IA que responde. O painel ligado usa cerca de 0,01% do processador e 70 MB de memória.",
    tecnologias: ["Python", "Java", "Android", "PowerShell"],
    imagem: deskdeck,
    links: [
      {
        nome: "Ver código no GitHub",
        href: "https://github.com/Lazaro9850/Deskdeck",
      },
    ],
  },
  {
    id: "beecrowd",
    nome: "Beecrowd",
    descricao:
      "Meu treino de lógica: desafios de um site brasileiro de programação, resolvidos um a um.",
    destaque: "64 desafios em Python, 27 também em Java",
    detalhes:
      "As soluções nas duas linguagens passam pelos mesmos casos de teste, com valores de limite. Os testes rodam sozinhos a cada mudança no código.",
    tecnologias: ["Python", "Java", "GitHub Actions"],
    links: [
      {
        nome: "Ver código no GitHub",
        href: "https://github.com/Lazaro9850/Beecrowd",
      },
    ],
  },
]
