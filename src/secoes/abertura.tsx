import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

import { Retrato } from "@/components/retrato"
import { PERFIL, TRAJETORIA } from "@/dados"
import { cn } from "@/lib/utils"

const NOME = "manchete absolute text-[27vw] lg:text-[min(20.5vw,36svh)]"

/** Fica presa na tela enquanto a página rola: a foto não sai do lugar. */
export function Abertura() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })

  // Com animações reduzidas, o nome some no lugar em vez de atravessar a tela.
  const calmo = useReducedMotion()
  const saida = calmo ? 0 : 110
  const primeiro = useTransform(p, [0.08, 0.3], ["0vw", `${-saida}vw`])
  const segundo = useTransform(p, [0.08, 0.3], ["0vw", `${saida}vw`])
  const resumo = useTransform(p, [0.06, 0.14], [1, 0])
  const carreira = useTransform(p, [0.24, 0.32, 0.54, 0.6], [0, 1, 1, 0])
  const subida = useTransform(p, [0.24, 0.32], [40, 0])
  const tecnologias = useTransform(p, [0.74, 0.8], [0, 1])

  return (
    <section ref={ref} id="inicio" className="relative h-[400svh]">
      <span id="carreira" className="absolute top-[126svh]" />
      <span id="tecnologias" className="absolute top-[278svh]" />
      <div className="sticky top-0 h-svh min-h-[34rem] overflow-hidden">
        <h1>
          <motion.span
            style={{ x: primeiro, opacity: calmo ? resumo : 1 }}
            className={cn(
              NOME,
              "top-[13svh] left-[2.5vw] lg:top-[max(5.25rem,10svh)]"
            )}
          >
            Lázaro
          </motion.span>{" "}
          {/* Na frente da foto, na altura da camisa: não cobre o rosto. */}
          <motion.span
            style={{ x: segundo, opacity: calmo ? resumo : 1 }}
            className={cn(
              NOME,
              "right-[3.5vw] bottom-[15svh] z-10 text-vermelho lg:bottom-[4svh]"
            )}
          >
            Gabriel
          </motion.span>
        </h1>

        <Retrato progresso={p} />

        <motion.p
          style={{ opacity: resumo }}
          className="absolute inset-x-0 bottom-0 z-10 bg-tinta px-[3.5vw] py-4 text-lg/snug font-semibold text-papel lg:inset-x-auto lg:bottom-[5svh] lg:left-[3vw] lg:max-w-[24vw] lg:bg-transparent lg:p-0 lg:text-[clamp(1.125rem,1.6vw,1.6rem)]/snug lg:text-tinta"
        >
          {PERFIL.titulo}, estagiário na MUPI Systems.
        </motion.p>

        <motion.div
          style={{ opacity: carreira, y: subida }}
          className="absolute inset-0"
        >
          <h2 className="sr-only">Carreira</h2>
          <ol className="grid gap-3.5 px-[4vw] pt-20 lg:block lg:p-0">
            {TRAJETORIA.map(({ id, tipo, titulo, lugar, situacao }, i) => (
              <li
                key={id}
                className={cn(
                  "lg:absolute lg:w-[23vw]",
                  [
                    "lg:top-[34svh] lg:left-[3vw]",
                    "lg:top-[20svh] lg:right-[3vw]",
                    "lg:top-[56svh] lg:right-[3vw]",
                  ][i]
                )}
              >
                <h3 className="text-xl/[1.05] font-extrabold tracking-tight text-balance md:text-3xl lg:text-[clamp(1.6rem,2.7vw,3rem)]/[1]">
                  {titulo}
                </h3>
                <p className="mt-1 text-base/snug font-medium md:text-xl lg:mt-3 lg:text-[clamp(1rem,1.3vw,1.3rem)]/snug">
                  {lugar.split(",")[0]}. {tipo}, {situacao.toLowerCase()}.
                </p>
              </li>
            ))}
          </ol>
        </motion.div>

        <motion.div
          style={{ opacity: tecnologias }}
          className="absolute inset-0"
        >
          <h2 className="sr-only">Tecnologias: Python e Java</h2>
          <p className="absolute bottom-[7svh] left-[4vw] text-xl/snug font-semibold lg:left-[3vw] lg:text-[clamp(1.25rem,2vw,2.1rem)]/snug">
            Também uso JavaScript, <br />
            HTML e CSS, Django, <br />
            PostgreSQL e Git.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
