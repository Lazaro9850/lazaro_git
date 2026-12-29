/* A cobra que costura as palavras Python e Django: o caminho, o corpo e quem fica na frente. */

/** Pontos do caminho. O mesmo número está no shader, em particulas.ts. */
export const PASSOS = 96

const DORSO = [79, 172, 255]
const FLANCO = [190, 228, 255]
const MANCHA = [18, 48, 140]
const BORDA = [236, 247, 255]
const NOITE = [8, 20, 51]

/**
 * Partes de cada palavra, em fração da largura, que ficam na frente da cobra.
 * Nas letras com miolo aberto a troca acontece no miolo: ela entra por ele.
 */
const NA_FRENTE = [
  [
    [0.2, 0.35],
    [0.465, 0.64],
    [0.735, 0.828],
  ],
  [
    [0, 0.1],
    [0.205, 0.275],
    [0.465, 0.635],
    [0.82, 0.91],
  ],
]

export type Palavras = {
  /** Começo e largura das palavras, que têm o mesmo tamanho. */
  x: number
  largura: number
  /** Tamanho da letra. */
  corpo: number
  /** Topo das maiúsculas de Python e de Django. */
  topos: [number, number]
  /** Metade da grossura da cobra. */
  raio: number
}

/** De -1 (na frente da cobra) a 1 (atrás dela). */
export function profundidade(
  { x, largura, corpo, topos }: Palavras,
  px: number,
  py: number
) {
  const palavra = py < topos[1] - corpo * 0.08 ? 0 : 1
  const parte = (px - x) / largura
  return NA_FRENTE[palavra].some(([de, ate]) => parte >= de && parte < ate)
    ? -0.5
    : 0.5
}

function curva(a: number, b: number, c: number, d: number, t: number) {
  return (
    0.5 *
    (2 * b +
      (c - a) * t +
      (2 * a - 5 * b + 4 * c - d) * t * t +
      (3 * b - a - 3 * c + d) * t * t * t)
  )
}

type Ponto = [number, number]

/**
 * Volta fechada que passa pelas duas palavras. No computador, contorna as laterais. No celular
 * (`tela`), entra pelo topo, desce em S e sai pela esquerda, por trás do teclado: a volta para cima é fora da tela.
 */
export function caminho(
  { x, largura, corpo, topos, raio }: Palavras,
  tela?: { largura: number }
) {
  const lado = Math.min(largura * 0.17, x - raio * 1.8)
  const [p, d] = topos
  const meio = (p + d) / 2 + corpo * 0.45
  const python: Ponto[] = [
    [x + largura * 0.06, p + corpo * 0.6],
    [x + largura * 0.22, p + corpo * 0.5],
    [x + largura * 0.4, p + corpo * 0.37],
    [x + largura * 0.56, p + corpo * 0.53],
    [x + largura * 0.735, p + corpo * 0.43],
    [x + largura * 0.91, p + corpo * 0.36],
  ]
  const django: Ponto[] = [
    [x + largura * 0.91, d + corpo * 0.43],
    [x + largura * 0.73, d + corpo * 0.33],
    [x + largura * 0.55, d + corpo * 0.52],
    [x + largura * 0.37, d + corpo * 0.38],
    [x + largura * 0.24, d + corpo * 0.5],
    [x + largura * 0.1, d + corpo * 0.36],
  ]
  const nos: Ponto[] = []
  if (tela) {
    const l = tela.largura
    const cima = p - corpo * 0.55
    const baixo = d + corpo * 1.5
    const direita = l - raio * 1.6
    nos.push(
      [l * 0.16, -raio * 5],
      [l * 0.2, cima - corpo * 0.5],
      [l * 0.45, cima],
      [l * 0.72, cima - corpo * 0.25],
      [direita, cima + corpo * 0.35],
      ...python.reverse(),
      [x - lado, meio],
      ...django.reverse(),
      [direita, d + corpo * 0.9],
      [l * 0.72, baixo],
      [l * 0.45, baixo - corpo * 0.15],
      [l * 0.22, baixo + corpo * 0.15],
      [l * 0.08, baixo + corpo * 0.9],
      [-raio * 8, baixo + corpo * 1.5],
      [-raio * 12, d],
      [-raio * 8, -raio * 8]
    )
  } else {
    nos.push(
      [x - lado, meio],
      [x - lado * 0.55, p + corpo * 0.68],
      ...python,
      [x + largura + lado * 0.6, p + corpo * 0.5],
      [x + largura + lado, meio],
      [x + largura + lado * 0.55, d + corpo * 0.36],
      ...django,
      [x - lado * 0.55, d + corpo * 0.42]
    )
  }
  const fino: Ponto[] = []
  nos.forEach((_, i) => {
    const [a, b, c, e] = [-1, 0, 1, 2].map(
      (k) => nos[(i + k + nos.length) % nos.length]
    )
    for (let k = 0; k < 40; k++) {
      const t = k / 40
      fino.push([
        curva(a[0], b[0], c[0], e[0], t),
        curva(a[1], b[1], c[1], e[1], t),
      ])
    }
  })
  // Refaz com distâncias iguais, para a velocidade ser constante.
  const soma = [0]
  fino.forEach(([ax, ay], i) => {
    const [bx, by] = fino[(i + 1) % fino.length]
    soma.push(soma[i] + Math.hypot(bx - ax, by - ay))
  })
  const total = soma[fino.length]
  const pontos = new Float32Array(PASSOS * 2)
  let k = 0
  for (let i = 0; i < PASSOS; i++) {
    const alvo = (i / PASSOS) * total
    while (soma[k + 1] < alvo) k++
    const f = (alvo - soma[k]) / (soma[k + 1] - soma[k] || 1)
    const a = fino[k]
    const b = fino[(k + 1) % fino.length]
    pontos[i * 2] = a[0] + (b[0] - a[0]) * f
    pontos[i * 2 + 1] = a[1] + (b[1] - a[1]) * f
  }
  return { pontos, total }
}

const entre = (a: number, b: number, t: number) => a + (b - a) * t
const suave = (t: number) => {
  const c = Math.min(1, Math.max(0, t))
  return c * c * (3 - 2 * c)
}
const mistura = (a: number[], b: number[], t: number) =>
  a.map((v, i) => entre(v, b[i], t))
/** Número sempre igual para a mesma entrada, de 0 a 1. */
const sorte = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453
  return v - Math.floor(v)
}

/** Contorno da cabeça vista de cima: focinho curto, mandíbula larga e pescoço fino. */
const CABECA = [
  [0, 0],
  [0.12, 0.5],
  [0.6, 0.86],
  [1.6, 1.2],
  [2.9, 1.62],
  [3.7, 1.5],
  [5, 0.9],
  [6.4, 0.8],
]

/** Metade da largura do corpo a uma distância do focinho, tudo em raios. */
function grossura(d: number, comprimento: number) {
  const k = CABECA.findIndex(([ate]) => d < ate)
  if (k > 0) {
    const [[d0, m0], [d1, m1]] = [CABECA[k - 1], CABECA[k]]
    const t = (d - d0) / (d1 - d0)
    return entre(m0, m1, k === 1 ? Math.sqrt(t) : k > 4 ? suave(t) : t)
  }
  // Engrossa até o meio e afina devagar até a ponta do rabo.
  const barriga = 0.8 + 0.32 * suave((d - 6.4) / (comprimento * 0.3))
  const cauda = Math.min(1, (comprimento - d) / (comprimento * 0.5)) ** 0.85
  return barriga * cauda
}

/** Cor de um ponto do corpo. `rel` vai de -1 a 1, de um lado ao outro. */
function cor(d: number, rel: number, meia: number, escama: number) {
  const fora = Math.abs(rel)
  const lado = fora * meia
  let tom = mistura(DORSO, FLANCO, suave((fora - 0.35) / 0.5))
  let liso = 0
  if (d < 5.6) {
    // Cabeça lisa, para os olhos aparecerem: um de cada lado, com brilho.
    liso = 1 - suave((d - 3.6) / 2)
    const olho = Math.hypot(d - 1.75, lado - 0.8)
    if (Math.hypot(d - 1.63, lado - 0.72) < 0.11) return BORDA
    if (olho < 0.29) return NOITE
    if (olho < 0.42) return BORDA
    if (Math.hypot(d - 0.42, lado - 0.26) < 0.09) return NOITE
    // Ponta de flecha no alto da cabeça.
    const flecha = d > 2.4 ? Math.min(0.62, (d - 2.4) * 0.36) : 0
    if (lado < flecha && d < 5) tom = MANCHA
  } else {
    // Manchas de píton no dorso, cada uma um pouco diferente.
    const passo = 3.3
    const n = Math.floor((d - 5.6) / passo)
    const centro = 5.6 + (n + 0.5 + (sorte(n) - 0.5) * 0.16) * passo
    const torta = (sorte(n + 50) - 0.5) * 0.7 * rel
    const perto = Math.hypot(
      (d - centro + torta) / (1.02 + sorte(n + 9) * 0.22),
      fora / 0.76
    )
    if (perto < 0.94) tom = MANCHA
    else if (perto < 1.14) tom = BORDA
  }
  // Escamas em losango, discretas: o vinco é só um pouco mais escuro.
  const u = (d + rel * meia) / escama
  const v = (d - rel * meia) / escama
  const [fu, fv] = [u - Math.floor(u), v - Math.floor(v)]
  const vinco = Math.min(fu, 1 - fu, fv, 1 - fv)
  const luz = entre(vinco < 0.14 ? 0.84 : 1.02, 1, liso)
  return tom.map((c) => Math.min(255, c * luz))
}

/**
 * Grãos da cobra. Em vez de um lugar na tela, cada um guarda a distância até o focinho,
 * o quanto fica para o lado e a posição entre as bordas: o shader põe o corpo em cima do
 * caminho e calcula a luz.
 */
export function graos(raio: number, comprimento: number, passo: number) {
  const pos: number[] = []
  const cores: number[] = []
  const p = passo / raio
  const fim = comprimento / raio
  const escama = Math.max(0.55, p * 5)
  for (let d = 0; d < fim; d += p) {
    const meia = grossura(d, fim)
    for (let lado = -meia; lado <= meia; lado += p) {
      const l = Math.min(meia, lado + Math.random() * p * 0.5)
      const rel = meia ? l / meia : 0
      pos.push((d + Math.random() * p * 0.5) * raio, l * raio, rel, 1)
      cores.push(...cor(d, rel, meia, escama).map((c) => c / 255))
    }
  }
  // Língua, com a ponta aberta em duas. Só aparece de vez em quando.
  for (let d = 0; d < 1.7; d += p * 0.5) {
    for (const lado of [-1, 1]) {
      pos.push(-d * raio, lado * Math.max(0.04, (d - 1) * 0.5) * raio, 0, 2)
      cores.push(...NOITE.map((c) => c / 255))
    }
  }
  return { pos, cor: cores }
}
