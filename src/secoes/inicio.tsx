import { useLayoutEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { FileDownIcon } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { PERFIL, type Cor } from "@/dados"
import foto from "@/img/lazaro.jpg"
import { cn } from "@/lib/utils"

const CORES: Cor[] = ["projetos", "tecnico", "faculdade", "trabalho"]
const RAIO = 28

type Mapa = {
  largura: number
  altura: number
  linha: number
  caminhos: string[]
}

/**
 * Desenha as quatro linhas: descem por trás da foto, viram para a esquerda e
 * seguem para a coluna das vias, onde a trajetória continua.
 */
function useMapa() {
  const area = useRef<HTMLElement>(null)
  const retrato = useRef<HTMLImageElement>(null)
  const [mapa, setMapa] = useState<Mapa | null>(null)

  useLayoutEffect(() => {
    const secao = area.current
    if (!secao) return

    const medir = () => {
      const a = secao.getBoundingClientRect()
      const r = retrato.current!.getBoundingClientRect()
      const estilo = getComputedStyle(document.documentElement)
      const linha = parseFloat(estilo.getPropertyValue("--linha"))
      const passo = parseFloat(estilo.getPropertyValue("--passo"))
      const meio = r.left - a.left + r.width / 2
      const base = r.bottom - a.top + 32
      const empilhado = r.width > a.width * 0.6
      // No celular a foto vem depois do texto, e as linhas nascem atrás dela.
      const inicio = empilhado ? r.top - a.top + r.height / 2 : 0

      const caminhos = CORES.map((_, i) => {
        const x = meio + (i - 1.5) * passo
        const y = base + i * passo
        const via = i * passo + linha / 2
        const dentro = RAIO + i * passo
        const fora = RAIO + (3 - i) * passo
        return [
          `M ${x} ${inicio}`,
          `V ${y - dentro}`,
          `A ${dentro} ${dentro} 0 0 1 ${x - dentro} ${y}`,
          `H ${via + fora}`,
          `A ${fora} ${fora} 0 0 0 ${via} ${y + fora}`,
          `V ${a.height + 1}`,
        ].join(" ")
      })
      setMapa({ largura: a.width, altura: a.height, linha, caminhos })
    }

    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(secao)
    return () => observador.disconnect()
  }, [])

  return { area, retrato, mapa }
}

export function Inicio() {
  const { area, retrato, mapa } = useMapa()
  const parado = useReducedMotion()
  return (
    <section
      id="inicio"
      ref={area}
      className="relative grid items-center gap-10 pt-12 pb-44 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:gap-14 md:pt-16 md:pb-52"
    >
      {mapa && (
        <svg
          aria-hidden="true"
          width={mapa.largura}
          height={mapa.altura}
          className="pointer-events-none absolute inset-0 overflow-visible"
        >
          {mapa.caminhos.map((d, i) => (
            <motion.path
              key={CORES[i]}
              d={d}
              fill="none"
              stroke={`var(--${CORES[i]})`}
              strokeWidth={mapa.linha}
              initial={parado ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 1.1,
                delay: i * 0.06,
                ease: [0.65, 0, 0.35, 1],
              }}
            />
          ))}
        </svg>
      )}
      <div className="relative">
        <h1 className="text-[clamp(3.25rem,9.5vw,7.5rem)] titulo font-black!">
          Lázaro Gabriel
        </h1>
        <p className="mt-5 text-2xl font-semibold tracking-tight md:text-3xl">
          {PERFIL.titulo}
        </p>
        <p className="mt-4 max-w-[52ch] text-lg/relaxed text-muted-foreground">
          Sou estagiário de desenvolvimento na{" "}
          <strong className="font-semibold text-foreground">
            MUPI Systems
          </strong>{" "}
          e curso Sistemas de Informação na{" "}
          <strong className="font-semibold text-foreground">Unimontes</strong>.
          Também sou técnico em Desenvolvimento de Sistemas pela{" "}
          <strong className="font-semibold text-foreground">PROZ</strong>.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            className="h-12 px-5 text-base"
            onClick={() => window.print()}
          >
            <FileDownIcon />
            Salvar currículo em PDF
          </Button>
          <a
            href="#contato"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-12 px-5 text-base"
            )}
          >
            Falar comigo
          </a>
        </div>
      </div>
      <img
        ref={retrato}
        src={foto}
        width={775}
        height={1272}
        fetchPriority="high"
        alt="Lázaro sorrindo em frente ao espelho, de camisa branca e com o paletó no ombro"
        className="relative aspect-[4/5] w-full rounded-xl object-cover object-[50%_60%]"
      />
    </section>
  )
}
