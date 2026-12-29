import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import { ArrowDownIcon } from "lucide-react"

import { Camisa } from "@/components/arte"
import { Pagina } from "@/components/pagina"
import { buttonVariants } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { PROJETOS, TIME } from "@/dados"
import { colar, useColadas } from "@/lib/album"
import { cn } from "@/lib/utils"

/** Linhas do gramado e da jogada, no campo deitado ou em pé. */
function Campo({ emPe, jogada }: { emPe?: boolean; jogada: string[] }) {
  const ponto = (x: number, y: number) =>
    emPe ? `${y},${100 - x}` : `${x},${y}`
  const passes = jogada
    .map((id) => TIME.find((j) => j.id === id)!)
    .map(({ x, y }) => ponto(x, y))
    .join(" ")
  const area = (de: number, ate: number, alto: number) =>
    [
      ponto(de, 50 - alto),
      ponto(ate, 50 - alto),
      ponto(ate, 50 + alto),
      ponto(de, 50 + alto),
    ].join(" ")
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={cn(
        "absolute inset-0 size-full",
        emPe ? "md:hidden" : "hidden md:block"
      )}
    >
      <g
        fill="none"
        stroke="#fff"
        strokeOpacity=".7"
        strokeWidth="3"
        className="[&>*]:[vector-effect:non-scaling-stroke]"
      >
        <polyline points={`${ponto(50, 0)} ${ponto(50, 100)}`} />
        <polyline points={area(0, 15, 28)} />
        <polyline points={area(100, 85, 28)} />
        <ellipse cx="50" cy="50" rx={emPe ? 17 : 9.5} ry={emPe ? 11 : 17} />
      </g>
      {passes && (
        <polyline
          key={passes}
          points={passes}
          fill="none"
          stroke="#d6f24a"
          strokeWidth="6"
          strokeDasharray="12 9"
          vectorEffect="non-scaling-stroke"
          className="animate-in duration-300 fade-in"
        />
      )}
    </svg>
  )
}

export function Escalacao() {
  const [escolhido, setEscolhido] = useState("python")
  const campo = useRef<HTMLDivElement>(null)
  const naTela = useInView(campo, { once: true, amount: 0.3 })
  const coladas = useColadas()

  // O time entra em campo um por um, do gol ao ataque.
  useEffect(() => {
    if (!naTela) return
    const esperas = TIME.map(({ id }, i) =>
      setTimeout(() => colar(id), i * 110)
    )
    return () => esperas.forEach(clearTimeout)
  }, [naTela])

  const projeto = PROJETOS.find(({ id }) => id === escolhido)
  const jogador = TIME.find(({ id }) => id === escolhido)
  const emJogo = projeto?.jogada ?? [escolhido]

  return (
    <Pagina
      id="escalacao"
      titulo="Escalação"
      texto="Back-end na defesa, front-end nas pontas e Python de camisa 10. Toque em um jogador ou veja uma jogada."
      className="bg-campo text-papel"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10">
        <div
          ref={campo}
          className="relative aspect-[5/8] rounded-lg border-[3px] border-papel/70 bg-[repeating-linear-gradient(0deg,#0c7a41_0_10%,#0a6e3a_10%_20%)] md:aspect-[16/10] md:bg-[repeating-linear-gradient(90deg,#0c7a41_0_10%,#0a6e3a_10%_20%)]"
        >
          <Campo jogada={projeto?.jogada ?? []} />
          <Campo emPe jogada={projeto?.jogada ?? []} />
          {TIME.map(({ id, nome, numero, x, y }) => {
            const apagado = projeto && !emJogo.includes(id)
            return (
              <div
                key={id}
                style={
                  {
                    "--x": `${x}%`,
                    "--y": `${y}%`,
                    "--cima": `${100 - x}%`,
                  } as React.CSSProperties
                }
                className="absolute top-(--cima) left-(--y) w-[24%] -translate-1/2 md:top-(--y) md:left-(--x) md:w-[13%]"
              >
                <motion.button
                  type="button"
                  aria-pressed={escolhido === id}
                  onClick={() => setEscolhido(id)}
                  initial={false}
                  animate={
                    coladas.has(id)
                      ? {
                          scale: emJogo.includes(id) ? 1.14 : 1,
                          opacity: 1,
                          y: 0,
                        }
                      : { scale: 1.6, opacity: 0, y: -50 }
                  }
                  whileHover={{ rotate: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="block w-full rounded-xl outline-offset-4 drop-shadow-[0_6px_6px_#00000055] focus-visible:outline-3 focus-visible:outline-lima"
                >
                  <Camisa
                    numero={numero}
                    goleiro={numero === 1}
                    capitao={numero === 10}
                    className={cn(
                      "w-full transition-opacity",
                      apagado && "opacity-50"
                    )}
                  />
                  <span className="mx-auto block w-fit rounded-md bg-tinta px-2 py-0.5 text-sm font-bold whitespace-nowrap md:text-base">
                    {nome}
                    <span className="sr-only">, camisa {numero}</span>
                  </span>
                </motion.button>
              </div>
            )
          })}
        </div>

        <div className="flex flex-col gap-6">
          <div
            aria-live="polite"
            className="rounded-xl bg-papel p-6 text-tinta lg:min-h-64"
          >
            {jogador && (
              <>
                <p className="text-lg">
                  {jogador.posicao}, camisa {jogador.numero}
                </p>
                <h3 className="mt-2 titulo text-5xl">{jogador.nome}</h3>
                <p className="mt-4 text-lg/snug">{jogador.texto}</p>
              </>
            )}
            {projeto && (
              <>
                <p className="text-lg">Jogada do projeto</p>
                <h3 className="mt-2 titulo text-4xl">{projeto.nome}</h3>
                <p className="mt-4 text-lg/snug">
                  {projeto.tecnologias.join(", ")}.
                </p>
                <a
                  href={`#${projeto.id}`}
                  className={cn(
                    buttonVariants(),
                    "mt-5 h-11 px-4 text-base font-bold"
                  )}
                >
                  Ver o projeto
                  <ArrowDownIcon />
                </a>
              </>
            )}
          </div>
          <div>
            <p id="jogadas" className="mb-3 text-lg font-bold">
              Jogadas
            </p>
            <ToggleGroup
              aria-labelledby="jogadas"
              spacing={2}
              className="flex-wrap"
              value={projeto ? [projeto.id] : []}
              onValueChange={([valor]) => setEscolhido(valor ?? "python")}
            >
              {PROJETOS.map(({ id, nome }) => (
                <ToggleGroupItem
                  key={id}
                  value={id}
                  className="h-11 border-2 border-papel px-3.5 text-base font-semibold hover:bg-papel/15 hover:text-papel aria-pressed:border-lima aria-pressed:bg-lima aria-pressed:text-tinta"
                >
                  {nome}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </div>
      </div>
    </Pagina>
  )
}
