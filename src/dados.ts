import deskdeck from "@/img/deskdeck.webp"
import salarios from "@/img/salarios.webp"
import systemMsg from "@/img/system-msg.webp"

/* Todo o conteúdo do site e do currículo em PDF sai daqui. */

export const PERFIL = {
  nome: "Lázaro Gabriel",
  titulo: "Desenvolvedor Python e Java",
  email: "lazaropessoal9850@gmail.com",
  whatsapp:
    "https://wa.me/553898504294?text=Ol%C3%A1%2C%20vim%20do%20seu%20site!",
  linkedin: "https://www.linkedin.com/in/l%C3%A1zaro-cardoso-8513a1369/",
  github: "https://github.com/Lazaro9850",
  site: "https://lazaro9850.github.io/lazaro_git/",
}

export type Cor = "trabalho" | "faculdade" | "tecnico" | "projetos"

// Na ordem das vias, da direita para a esquerda.
export const TRAJETORIA: {
  cor: Cor
  via: number
  tipo: string
  titulo: string
  lugar: string
  situacao: string
}[] = [
  {
    cor: "trabalho",
    via: 3,
    tipo: "Trabalho",
    titulo: "Estagiário de desenvolvimento",
    lugar: "MUPI Systems",
    situacao: "Atual",
  },
  {
    cor: "faculdade",
    via: 2,
    tipo: "Graduação",
    titulo: "Sistemas de Informação",
    lugar: "Unimontes, Universidade Estadual de Montes Claros",
    situacao: "Cursando",
  },
  {
    cor: "tecnico",
    via: 1,
    tipo: "Curso técnico",
    titulo: "Técnico em Desenvolvimento de Sistemas",
    lugar: "PROZ",
    situacao: "Concluído",
  },
]

export const LINGUAGENS = [
  {
    nome: "Python",
    uso: "DeskDeck, dashboard de salários e 64 problemas do Beecrowd",
  },
  { nome: "Java", uso: "App Android do DeskDeck e 27 problemas do Beecrowd" },
  { nome: "JavaScript", uso: "System Msg e este site" },
  { nome: "HTML e CSS", uso: "System Msg e este site" },
]

export const FERRAMENTAS = ["Django", "Django REST", "PostgreSQL", "Git"]

export const FILTROS = ["Python", "Java", "React"] as const

export type Projeto = {
  nome: string
  descricao: string
  destaque: string
  tecnologias: string[]
  imagem?: string
  links: { nome: string; href: string }[]
}

export const PROJETOS: Projeto[] = [
  {
    nome: "Salários na área de dados",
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
    nome: "System Msg",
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
    nome: "DeskDeck",
    descricao:
      "Transforma um tablet Android antigo em painel de mesa para o PC, com assistente de voz em português.",
    destaque: "Roda em tablets de 2012",
    tecnologias: ["Python", "Java", "Android", "PowerShell"],
    imagem: deskdeck,
    links: [{ nome: "Código", href: "https://github.com/Lazaro9850/Deskdeck" }],
  },
  {
    nome: "Beecrowd",
    descricao:
      "Problemas de lógica resolvidos em Python, parte deles também em Java, com testes automáticos a cada mudança.",
    destaque: "64 problemas em Python, 27 em Java",
    tecnologias: ["Python", "Java", "GitHub Actions"],
    links: [{ nome: "Código", href: "https://github.com/Lazaro9850/Beecrowd" }],
  },
]
