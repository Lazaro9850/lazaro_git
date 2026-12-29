import deskdeck from "@/img/deskdeck.webp"
import salarios from "@/img/salarios.webp"
import systemMsg from "@/img/system-msg.webp"

/* Todo o conteúdo do site e do currículo em PDF sai daqui. */

export const PERFIL = {
  nome: "Lázaro Gabriel",
  titulo: "Desenvolvedor Python e Java",
  email: "lazaropessoal9850@gmail.com",
  whatsapp: "https://wa.me/553898504294",
  linkedin: "https://www.linkedin.com/in/l%C3%A1zaro-cardoso-8513a1369/",
  github: "https://github.com/Lazaro9850",
  site: "https://lazaro9850.github.io/lazaro_git/",
}

export const TRAJETORIA = [
  {
    id: "mupi",
    tipo: "Trabalho",
    titulo: "Estagiário de desenvolvimento",
    lugar: "MUPI Systems",
    situacao: "Atual",
  },
  {
    id: "unimontes",
    tipo: "Graduação",
    titulo: "Sistemas de Informação",
    lugar: "Unimontes, Universidade Estadual de Montes Claros",
    situacao: "Cursando",
  },
  {
    id: "proz",
    tipo: "Curso técnico",
    titulo: "Técnico em Desenvolvimento de Sistemas",
    lugar: "PROZ",
    situacao: "Concluído",
  },
] as const

/** x vai do próprio gol (0) ao ataque (100); y, de uma lateral à outra. */
export type Jogador = {
  id: string
  nome: string
  numero: number
  posicao: string
  texto: string
  x: number
  y: number
}

// Front-end nas pontas, back-end na defesa.
export const TIME: Jogador[] = [
  {
    id: "git",
    nome: "Git",
    numero: 1,
    posicao: "Goleiro",
    texto: "Guarda o histórico de todos os projetos deste álbum.",
    x: 10,
    y: 50,
  },
  {
    id: "postgresql",
    nome: "PostgreSQL",
    numero: 3,
    posicao: "Zagueiro",
    texto: "Banco de dados relacional.",
    x: 28,
    y: 24,
  },
  {
    id: "django",
    nome: "Django",
    numero: 4,
    posicao: "Zagueiro",
    texto: "Back-end em Python e APIs com Django REST.",
    x: 28,
    y: 76,
  },
  {
    id: "python",
    nome: "Python",
    numero: 10,
    posicao: "Meia e capitão",
    texto: "DeskDeck, dashboard de salários e 64 problemas do Beecrowd.",
    x: 50,
    y: 50,
  },
  {
    id: "html",
    nome: "HTML e CSS",
    numero: 7,
    posicao: "Ponta",
    texto: "System Msg e este site.",
    x: 69,
    y: 17,
  },
  {
    id: "javascript",
    nome: "JavaScript",
    numero: 11,
    posicao: "Ponta",
    texto: "System Msg e este site.",
    x: 69,
    y: 83,
  },
  {
    id: "java",
    nome: "Java",
    numero: 9,
    posicao: "Centroavante",
    texto: "App Android do DeskDeck e 27 problemas do Beecrowd.",
    x: 89,
    y: 50,
  },
]

/** Só para o currículo em PDF. */
export const TECNOLOGIAS = [
  "Python",
  "Java",
  "JavaScript",
  "HTML e CSS",
  "Django",
  "Django REST",
  "PostgreSQL",
  "Git",
]

export type Projeto = {
  id: string
  nome: string
  descricao: string
  destaque: string
  tecnologias: string[]
  imagem?: string
  links: { nome: string; href: string }[]
  /** Ids do time que participam, na ordem da jogada. */
  jogada: string[]
}

export const PROJETOS: Projeto[] = [
  {
    id: "salarios",
    nome: "Salários na área de dados",
    jogada: ["git", "python"],
    descricao:
      "Dashboard que mostra quanto ganha quem trabalha com dados, por cargo, senioridade e país.",
    destaque: "133 mil registros analisados",
    tecnologias: ["Python", "Streamlit", "pandas", "Plotly"],
    imagem: salarios,
    links: [
      {
        nome: "Código",
        href: "https://github.com/Lazaro9850/imersao_dados_python",
      },
    ],
  },
  {
    id: "system-msg",
    nome: "System Msg",
    jogada: ["git", "javascript", "html"],
    descricao:
      "Chat em tempo real entre abas do navegador. O servidor original saiu do ar, então reescrevi para funcionar sem nenhum.",
    destaque: "Funciona sem servidor",
    tecnologias: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    imagem: systemMsg,
    links: [
      { nome: "Abrir", href: "https://lazaro9850.github.io/System_Msg/" },
      { nome: "Código", href: "https://github.com/Lazaro9850/System_Msg" },
    ],
  },
  {
    id: "deskdeck",
    nome: "DeskDeck",
    jogada: ["git", "python", "java"],
    descricao:
      "Transforma um tablet Android antigo em painel de mesa para o PC, com assistente de voz em português.",
    destaque: "Roda em tablets de 2012",
    tecnologias: ["Python", "Java", "Android", "PowerShell"],
    imagem: deskdeck,
    links: [{ nome: "Código", href: "https://github.com/Lazaro9850/Deskdeck" }],
  },
  {
    id: "beecrowd",
    nome: "Beecrowd",
    jogada: ["git", "python", "java"],
    descricao:
      "Problemas de lógica resolvidos em Python, parte deles também em Java, com testes automáticos a cada mudança.",
    destaque: "64 problemas em Python, 27 em Java",
    tecnologias: ["Python", "Java", "GitHub Actions"],
    links: [{ nome: "Código", href: "https://github.com/Lazaro9850/Beecrowd" }],
  },
]
