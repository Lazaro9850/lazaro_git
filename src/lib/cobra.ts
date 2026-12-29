/* A cobra que costura as palavras Python e Django: o caminho, o corpo e quem fica na frente. */

/** Pontos do caminho. O mesmo número está no shader, em particulas.ts. */
export const PASSOS = 96

const CORPO = [58, 160, 247]
const ESCAMA = [234, 245, 255]
const CONTORNO = [12, 33, 102]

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
 * (`tela`), entra pelo topo, desce em S e sai por baixo: a volta para cima é fora da tela.
 */
export function caminho(
  { x, largura, corpo, topos, raio }: Palavras,
  tela?: { largura: number; altura: number }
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
    const { largura: l, altura: a } = tela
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
      [l * 0.22, baixo + corpo * 0.4],
      [l * 0.16, a + raio * 5],
      [-raio * 8, a + raio * 5],
      [-raio * 8, -raio * 5]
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

/** Metade da largura do corpo a uma distância do focinho, tudo em raios. */
function grossura(d: number, comprimento: number) {
  const cabeca =
    Math.abs(d - 1.9) < 1.9 ? 1.5 * Math.sqrt(1 - ((d - 1.9) / 1.9) ** 2) : 0
  const pescoco =
    d > 1.5 ? 0.72 + 0.28 * Math.min(1, Math.max(0, (d - 3) / 6)) : 0
  const cauda = Math.min(1, (comprimento - d) / (comprimento * 0.42)) ** 0.7
  return Math.max(cabeca, pescoco * cauda)
}

function cor(d: number, lado: number, meia: number) {
  // Olhos, um de cada lado da cabeça.
  const olho = Math.hypot(d - 1.55, Math.abs(lado) - 0.78)
  if (olho < 0.2) return CONTORNO
  if (olho < 0.4) return [255, 255, 255]
  if (Math.abs(lado) > meia - Math.min(0.2, meia * 0.3)) return CONTORNO
  if (d < 4) return CORPO
  const fase = Math.abs(((d - 4) % 3) - 1.5) / 1.5
  return fase + Math.abs(lado) / (meia * 0.72) < 0.8 ? ESCAMA : CORPO
}

/**
 * Grãos da cobra. Em vez de um lugar na tela, cada um guarda a distância até o focinho e
 * o quanto fica para o lado: o shader põe o corpo em cima do caminho.
 */
export function graos(raio: number, comprimento: number, passo: number) {
  const pos: number[] = []
  const cores: number[] = []
  const p = passo / raio
  const fim = comprimento / raio
  for (let d = 0; d < fim; d += p) {
    const meia = grossura(d, fim)
    for (let lado = -meia; lado < meia; lado += p) {
      const l = lado + Math.random() * p * 0.4
      pos.push((d + Math.random() * p * 0.4) * raio, l * raio, 0, 1)
      cores.push(...cor(d, l, meia).map((c) => c / 255))
    }
  }
  // Língua, com a ponta aberta em duas. Só aparece de vez em quando.
  for (let d = 0; d < 1.7; d += p * 0.5) {
    for (const lado of [-1, 1]) {
      pos.push(-d * raio, lado * Math.max(0.04, (d - 1) * 0.5) * raio, 0, 2)
      cores.push(...CONTORNO.map((c) => c / 255))
    }
  }
  return { pos, cor: cores }
}
