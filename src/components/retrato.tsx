import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"

import foto from "@/img/lazaro.webp"
import { amostrar, criarDesenhista } from "@/lib/particulas"

const PRETO = "#0a0a0a"
const VERMELHO = "#ff2e12"
const limitar = (n: number) => Math.min(1, Math.max(0, n))

/** Espera a fonte e a foto: as duas são desenhadas em pontos. */
async function carregar() {
  const imagem = new Image()
  imagem.src = foto
  await Promise.all([
    imagem.decode(),
    document.fonts.load('900 100px "Archivo Variable"', "Python"),
  ])
  return imagem
}

/** Tempo da troca entre a foto e as palavras, em milissegundos. */
const TROCA = 3200

/**
 * Foto feita de pontos, sempre parada no mesmo lugar da tela.
 * Com `palavras`, os pontos viram Python e Django. A troca corre sozinha:
 * parar de rolar no meio não deixa a tela em pedaços.
 */
export function Retrato({ palavras }: { palavras: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const alvo = useRef(palavras)
  const [semWebgl, setSemWebgl] = useState(false)
  const calmo = useReducedMotion()

  useEffect(() => {
    alvo.current = palavras
  }, [palavras])

  useEffect(() => {
    const canvas = ref.current!
    const desenhista = criarDesenhista(canvas)
    if (!desenhista) {
      setSemWebgl(true)
      return
    }
    let largura = 0
    let centro = 0
    let imagem: HTMLImageElement | null = null
    let inicio = 0
    let muda = 0
    let anterior = 0
    let visivel = true
    let pedido = 0
    let espera = 0
    let mouse: [number, number] = [-9999, -9999]

    function montar() {
      if (!imagem) return
      largura = canvas.clientWidth
      const altura = canvas.clientHeight
      const deitado = altura < 480 && largura > altura
      const celular = largura < 1024 && !deitado
      const maximo = celular ? 80000 : 170000
      const pessoa = amostrar(largura, altura, maximo, (x) => {
        const h = Math.min(
          altura * (celular ? (altura < 700 ? 0.54 : 0.57) : 0.8),
          // No computador sobra uma coluna de texto de cada lado.
          (largura * (celular || deitado ? 1.12 : 0.42)) / (696 / 893)
        )
        const l = (h * 696) / 893
        // Com o celular deitado, a foto vai para a direita e o texto fica ao lado.
        centro = largura * (deitado ? 0.74 : 0.5)
        const esquerda = centro - l / 2
        x.imageSmoothingQuality = "high"
        x.drawImage(imagem!, esquerda, altura - h, l, h)
        // As laterais, onde a foto original acaba, se desfazem em pontos.
        x.globalCompositeOperation = "destination-in"
        const borda = x.createLinearGradient(esquerda, 0, esquerda + l, 0)
        borda.addColorStop(0, "#0000")
        borda.addColorStop(0.09, "#000")
        borda.addColorStop(0.9, "#000")
        borda.addColorStop(1, "#0000")
        x.fillStyle = borda
        x.fillRect(0, 0, largura, altura)
      })
      const texto = amostrar(largura, altura, maximo, (x) => {
        const corpo = celular
          ? largura * 0.25
          : Math.min(largura * (deitado ? 0.12 : 0.175), altura * 0.33)
        x.font = `900 ${corpo}px "Archivo Variable"`
        x.letterSpacing = `${-0.065 * corpo}px`
        x.fillStyle = PRETO
        x.fillText(
          "Python",
          largura * 0.025,
          altura * (celular ? 0.2 : deitado ? 0.17 : 0.14) + corpo * 0.72
        )
        x.fillStyle = VERMELHO
        const django = x.measureText("Django").width
        x.fillText(
          "Django",
          largura * 0.96 - django,
          altura * (celular ? 0.5 : 0.89)
        )
      })
      desenhista!.medir(largura, altura)
      desenhista!.formas(pessoa, texto)
    }

    function quadro(ms: number) {
      if (visivel) pedido = requestAnimationFrame(quadro)
      inicio ||= ms
      const passou = alvo.current
      const passo = calmo ? 1 : Math.min(50, ms - anterior) / TROCA
      anterior = ms
      muda = limitar(muda + (passou ? passo : -passo))
      desenhista!.quadro({
        entrada: calmo ? 1 : limitar((ms - inicio) / 2800),
        muda,
        tempo: calmo ? 0 : ms / 1000,
        centro,
        mouse,
        raio: calmo ? 1 : largura < 1024 ? 70 : 120,
      })
    }

    let ativo = true
    carregar().then((pronta) => {
      if (!ativo) return
      imagem = pronta
      montar()
      pedido = requestAnimationFrame(quadro)
    })

    const mover = (evento: PointerEvent) => {
      const { left, top } = canvas.getBoundingClientRect()
      mouse = [evento.clientX - left, evento.clientY - top]
    }
    const sair = () => (mouse = [-9999, -9999])
    const redimensionar = new ResizeObserver(() => {
      clearTimeout(espera)
      espera = window.setTimeout(montar, 150)
    })
    // Fora da tela, para de desenhar e poupa bateria.
    const observador = new IntersectionObserver(([{ isIntersecting }]) => {
      const voltou = isIntersecting && !visivel
      visivel = isIntersecting
      if (voltou && imagem) pedido = requestAnimationFrame(quadro)
    })
    redimensionar.observe(canvas)
    observador.observe(canvas)
    window.addEventListener("pointermove", mover)
    window.addEventListener("pointerup", sair)
    document.documentElement.addEventListener("pointerleave", sair)
    return () => {
      ativo = false
      visivel = false
      cancelAnimationFrame(pedido)
      clearTimeout(espera)
      redimensionar.disconnect()
      observador.disconnect()
      window.removeEventListener("pointermove", mover)
      window.removeEventListener("pointerup", sair)
      document.documentElement.removeEventListener("pointerleave", sair)
    }
  }, [calmo])

  const descricao =
    "Lázaro Gabriel de camisa branca, com o paletó no ombro, tirando uma foto no espelho"
  if (semWebgl) {
    return (
      <img
        src={foto}
        alt={descricao}
        className="pointer-events-none absolute bottom-0 left-1/2 h-[57%] max-w-none -translate-x-1/2 lg:h-[80%] baixa:left-[74%]"
      />
    )
  }
  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={descricao}
      className="pointer-events-none absolute inset-0 size-full"
    />
  )
}
