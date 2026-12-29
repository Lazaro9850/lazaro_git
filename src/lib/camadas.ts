/* Terreno da carreira: três camadas com o topo ondulado, como dunas. */

/** Do azul royale ao mais fundo: a letra branca se lê bem nas três. */
export const CORES = ["#2b60ee", "#1a3fb8", "#0c2166"]

/**
 * Onde começa a primeira camada, em parte da altura, e a força das ondas.
 * Os textos da abertura usam os mesmos inícios, nas mesmas telas.
 */
export function medidas(largura: number, altura: number) {
  if (altura < 480 && largura > altura) return { inicio: 0.3, onda: 0.012 }
  if (largura >= 1024) return { inicio: 0.26, onda: 0.021 }
  if (altura <= 688) return { inicio: 0.17, onda: 0.01 }
  return { inicio: 0.2, onda: 0.012 }
}

/** Contorno de cada camada, do topo ondulado até o fim da tela, pronto para um `path`. */
export function contornos(
  larguraTela: number,
  alturaTela: number,
  largura = larguraTela,
  altura = alturaTela
) {
  const { inicio, onda } = medidas(larguraTela, alturaTela)
  return CORES.map((cor, camada) => {
    const pontos = Array.from({ length: 61 }, (_, i) => {
      const x = i / 60
      const curva =
        Math.sin(x * 5.2 + camada * 2.1) + 0.5 * Math.sin(x * 11 + camada * 4)
      const y = inicio + (camada * (1 - inicio)) / 3 + curva * onda
      return `${x * largura} ${y * altura}`
    })
    return {
      cor,
      caminho: `M${pontos.join("L")}L${largura} ${altura}L0 ${altura}Z`,
    }
  })
}
