/* Gera o som das teclas. É só ruído filtrado: nota musical faz tecla soar como tambor. */

export const TAXA = 44100
export type Toque = "passar" | "apertar" | "soltar"

/** Um sopro de ruído em volta de uma frequência. Tempos em milésimos de segundo. */
type Sopro = {
  em: number
  hz: number
  /** Quanto maior, mais estreito em volta da frequência. */
  foco: number
  forca: number
  dura: number
}
export type Receita = Record<Toque, { volume: number; sopros: Sopro[] }>

/** Teclado comum: a tecla cede e, logo depois, bate no fundo. Curto, seco e agudo. */
export const COMUM: Receita = {
  passar: {
    volume: 0.16,
    sopros: [{ em: 0, hz: 4200, foco: 0.9, forca: 1, dura: 2.5 }],
  },
  apertar: {
    volume: 0.7,
    sopros: [
      { em: 0, hz: 5200, foco: 0.8, forca: 0.5, dura: 1.5 },
      { em: 9, hz: 2900, foco: 0.8, forca: 1, dura: 5 },
      { em: 9, hz: 5600, foco: 0.7, forca: 0.7, dura: 3 },
      { em: 10, hz: 1300, foco: 0.7, forca: 0.35, dura: 8 },
    ],
  },
  soltar: {
    volume: 0.34,
    sopros: [
      { em: 0, hz: 3800, foco: 0.8, forca: 1, dura: 3 },
      { em: 5, hz: 6200, foco: 0.7, forca: 0.5, dura: 2 },
    ],
  },
}

export function gerar(receita: Receita, toque: Toque, tamanho: number) {
  const { volume, sopros } = receita[toque]
  // Teclas maiores soam só um pouco menos agudas, como a barra de espaço.
  const grave = 1 / Math.sqrt(0.85 + tamanho * 0.15)
  const dados = new Float32Array(TAXA * 0.08)
  for (const { em, hz, foco, forca, dura } of sopros) {
    // Filtro passa-faixa comum, de segunda ordem.
    const w = (2 * Math.PI * hz * grave) / TAXA
    const alfa = Math.sin(w) / (2 * foco)
    const [b, a1, a2] = [alfa, -2 * Math.cos(w), 1 - alfa].map(
      (v) => v / (1 + alfa)
    )
    let [x1, x2, y1, y2] = [0, 0, 0, 0]
    const inicio = Math.round((em / 1000) * TAXA)
    for (let i = inicio; i < dados.length; i++) {
      const t = ((i - inicio) / TAXA) * 1000
      const x = (Math.random() * 2 - 1) * Math.exp(-t / dura)
      const y = b * x - b * x2 - a1 * y1 - a2 * y2
      ;[x2, x1, y2, y1] = [x1, x, y1, y]
      dados[i] += y * forca
    }
  }
  const pico = dados.reduce((maior, v) => Math.max(maior, Math.abs(v)), 0)
  return dados.map((v) => (v / pico) * volume)
}
