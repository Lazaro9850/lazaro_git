import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"

import foto from "@/img/lazaro.webp"
import { contornos } from "@/lib/camadas"
import { caminho, graos, profundidade, type Palavras } from "@/lib/cobra"
import {
  amostrar,
  criarDesenhista,
  embaralhar,
  type Forma,
} from "@/lib/particulas"

const MARINHO = "#081433"
const ROYAL = "#2450e0"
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

/** Junta as palavras e a cobra em uma forma só, com a ordem misturada. */
function juntar(
  texto: Forma,
  palavras: Palavras,
  cobra: ReturnType<typeof graos>
): Forma {
  const daCobra = cobra.pos.length / 4
  const total = texto.total + daCobra
  const pos = new Float32Array(total * 4)
  const cor = new Float32Array(total * 3)
  const ordem = embaralhar(total)
  for (let i = 0; i < texto.total; i++) {
    const x = texto.pos[i * 2]
    const y = texto.pos[i * 2 + 1]
    pos.set([x, y, profundidade(palavras, x, y), 0], ordem[i] * 4)
    cor.set(texto.cor.subarray(i * 3, i * 3 + 3), ordem[i] * 3)
  }
  for (let i = 0; i < daCobra; i++) {
    const vai = ordem[texto.total + i]
    pos.set(cobra.pos.slice(i * 4, i * 4 + 4), vai * 4)
    cor.set(cobra.cor.slice(i * 3, i * 3 + 3), vai * 3)
  }
  return { pos, cor, passo: texto.passo, total }
}

/** Tempo de cada troca de forma, em milissegundos. */
const TROCA = 3000

/**
 * A mesma areia em três formas: 0 é a foto, 1 são as camadas da carreira e 2 as palavras
 * Python e Django. A troca corre sozinha: parar de rolar no meio não deixa a tela em pedaços.
 */
export function Areia({ forma }: { forma: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const alvo = useRef(forma)
  const [semWebgl, setSemWebgl] = useState(false)
  const calmo = useReducedMotion()

  useEffect(() => {
    alvo.current = forma
  }, [forma])

  useEffect(() => {
    const canvas = ref.current!
    const desenhista = criarDesenhista(canvas)
    if (!desenhista) {
      setSemWebgl(true)
      return
    }
    let largura = 0
    let centro = 0
    let volta = 1
    let comeco = 0
    let detalhe: [number, number] = [1, 1]
    let focinho = 0
    let pressa = 0
    let imagem: HTMLImageElement | null = null
    let inicio = 0
    let muda = 0
    let anterior = 0
    let visivel = true
    let pedido = 0
    let espera = 0
    let mouse: [number, number] | null = null
    const toque: [number, number, number] = [0, 0, 0]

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
      const terreno = amostrar(largura, altura, maximo, (x) => {
        for (const { cor, caminho } of contornos(largura, altura)) {
          x.fillStyle = cor
          x.fill(new Path2D(caminho))
        }
      })
      // Python e Django têm seis letras e a mesma largura: ficam uma sobre a outra, na metade
      // direita da tela. No celular ficam em cima, e o teclado embaixo.
      const barra = celular || deitado ? 56 : 72
      const area = (celular ? altura * 0.57 : altura) - barra
      const corpo = celular
        ? Math.min(largura * 0.255, area * 0.36)
        : Math.min(largura * 0.104, area * 0.42)
      const passoLinha = Math.min(corpo * 1.55, area * 0.84 - corpo * 0.92)
      const alto = passoLinha + corpo * 0.92
      const primeiro = barra + (area - alto) * 0.5
      const palavras: Palavras = {
        x: 0,
        largura: 0,
        corpo,
        topos: [primeiro, primeiro + passoLinha],
        raio: corpo * 0.108,
      }
      const texto = amostrar(largura, altura, maximo * 0.7, (x) => {
        x.font = `900 ${corpo}px "Archivo Variable"`
        x.letterSpacing = `${-0.065 * corpo}px`
        // Mede a tinta, sem os respiros das letras: a cobra se guia por ela.
        const python = x.measureText("Python")
        const django = x.measureText("Django")
        palavras.largura =
          python.actualBoundingBoxLeft + python.actualBoundingBoxRight
        palavras.x = largura * (celular ? 0.5 : 0.735) - palavras.largura / 2
        x.fillStyle = MARINHO
        x.fillText(
          "Python",
          palavras.x + python.actualBoundingBoxLeft,
          palavras.topos[0] + corpo * 0.7
        )
        x.fillStyle = ROYAL
        x.fillText(
          "Django",
          palavras.x + django.actualBoundingBoxLeft,
          palavras.topos[1] + corpo * 0.7
        )
      })
      const via = caminho(palavras, celular ? { largura } : undefined)
      volta = via.total
      // A cobra aparece já costurando as duas palavras.
      comeco = celular ? 0.5 : 0.42
      // Grãos mais finos que os das letras, para as escamas aparecerem.
      const fino = Math.max(0.9, texto.passo * 0.62)
      detalhe = [palavras.raio, fino / texto.passo]
      const cobra = graos(palavras.raio, volta * (celular ? 0.6 : 0.72), fino)
      desenhista!.medir(largura, altura)
      desenhista!.formas(
        pessoa,
        terreno,
        juntar(texto, palavras, cobra),
        via.pontos
      )
    }

    function quadro(ms: number) {
      if (visivel) pedido = requestAnimationFrame(quadro)
      inicio ||= ms
      const tempo = Math.min(50, ms - anterior)
      anterior = ms
      // Quem pula uma forma não espera as duas trocas inteiras.
      const falta = alvo.current - muda
      const passo = calmo ? 2 : (tempo / TROCA) * (Math.abs(falta) > 1 ? 2 : 1)
      muda += Math.sign(falta) * Math.min(Math.abs(falta), passo)
      // A areia segue o mouse com atraso, para o terreno subir e descer macio.
      const segue = 1 - Math.exp(-tempo / 140)
      if (mouse) {
        const puxa = toque[2] < 0.02 ? 1 : segue
        toque[0] += (mouse[0] - toque[0]) * puxa
        toque[1] += (mouse[1] - toque[1]) * puxa
      }
      toque[2] += ((mouse ? 1 : 0) - toque[2]) * segue
      // Mexer o mouse apressa a cobra. Cada volta leva uns 40 segundos.
      pressa *= Math.exp(-tempo / 900)
      if (!calmo && muda > 1)
        // Avança em impulsos, como quem se arrasta.
        focinho =
          (focinho +
            (tempo / 40000) *
              volta *
              (1 + 0.35 * Math.sin(ms / 650) + pressa * 3)) %
          volta
      desenhista!.quadro({
        cobra: [focinho + volta * comeco, volta, ...detalhe],
        entrada: calmo ? 1 : limitar((ms - inicio) / 2800),
        muda,
        tempo: calmo ? 0 : ms / 1000,
        centro,
        mouse: toque,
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
      pressa = Math.min(1, pressa + 0.04)
    }
    const sair = () => (mouse = null)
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
  if (semWebgl && forma === 1) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
      >
        {contornos(innerWidth, innerHeight, 100, 100).map(
          ({ cor, caminho }) => (
            <path key={cor} fill={cor} d={caminho} />
          )
        )}
      </svg>
    )
  }
  if (semWebgl && forma === 2) {
    return (
      <p
        aria-hidden="true"
        className="absolute inset-x-0 top-14 grid h-[45svh] content-center justify-center gap-[2vw] text-[25vw] manchete text-tinta larga:inset-y-0 larga:left-1/2 larga:h-auto larga:text-[min(12vw,38svh)]"
      >
        Python <span className="text-royal">Django</span>
      </p>
    )
  }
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
