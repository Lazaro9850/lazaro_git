/* Liga a rolagem da abertura às três telas: 0 é a foto, 1 a carreira e 2 as tecnologias. */

/**
 * Trechos da rolagem, em centésimos da altura da tela. Entre um número e o outro da mesma
 * troca a tela muda junto com a página; fora deles fica parada e pronta para ler.
 */
export const TROCAS = [
  { de: 4, ate: 104 },
  { de: 150, ate: 250 },
]
/** Quanto a abertura rola antes de soltar a próxima seção. */
export const PERCURSO = 292

/** De 0 a 2, em que ponto da mudança a tela está. */
export const mudanca = (lugar: number) =>
  TROCAS.reduce(
    (soma, { de, ate }) =>
      soma + Math.min(1, Math.max(0, (lugar - de) / (ate - de))),
    0
  )

/** Folga para parar dentro da tela pronta, e não na beirada dela. */
const FOLGA = 5
/** Tempo parado no meio de uma troca antes de a página seguir sozinha, em ms. */
const ESPERA = 450

/**
 * Ninguém fica preso em uma tela pela metade: quem para no meio de uma troca é levado até a
 * tela mais próxima, de preferência no sentido em que ia. Qualquer gesto interrompe.
 */
export function assentar(secao: HTMLElement) {
  let espera = 0
  let ultimo = scrollY
  let sentido = 1
  let tocando = false

  function levar() {
    if (tocando) return
    const altura = (secao.offsetHeight - innerHeight) / PERCURSO
    const topo = secao.offsetTop
    const lugar = (scrollY - topo) / altura
    const troca = TROCAS.find(({ de, ate }) => lugar > de && lugar < ate)
    if (!troca) return
    const feito = (lugar - troca.de) / (troca.ate - troca.de)
    const segue = feito > (sentido > 0 ? 0.3 : 0.7)
    const destino = segue ? troca.ate + FOLGA : Math.max(0, troca.de - FOLGA)
    scrollTo({ top: topo + destino * altura, behavior: "smooth" })
  }
  const adiar = () => {
    clearTimeout(espera)
    espera = window.setTimeout(levar, ESPERA)
  }
  const rolar = () => {
    if (scrollY !== ultimo) sentido = Math.sign(scrollY - ultimo)
    ultimo = scrollY
    adiar()
  }
  const encostar = () => {
    tocando = true
    clearTimeout(espera)
  }
  const soltar = () => {
    tocando = false
    adiar()
  }
  const gestos = new AbortController()
  const opcoes = { passive: true, signal: gestos.signal }
  addEventListener("scroll", rolar, opcoes)
  addEventListener("wheel", adiar, opcoes)
  addEventListener("touchstart", encostar, opcoes)
  addEventListener("touchend", soltar, opcoes)
  addEventListener("touchcancel", soltar, opcoes)
  // Segurar a barra de rolagem ou o botão do mouse também conta como gesto.
  addEventListener("mousedown", encostar, opcoes)
  addEventListener("mouseup", soltar, opcoes)
  // A página pode abrir já no meio de uma troca.
  adiar()
  return () => {
    clearTimeout(espera)
    gestos.abort()
  }
}
