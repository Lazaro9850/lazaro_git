import { useRef } from "react"
import { ArrowDownIcon, FileDownIcon } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

import { Retrato } from "@/components/retrato"
import { LinkBotao } from "@/components/link-botao"
import { PERFIL, TECNOLOGIAS, TRAJETORIA } from "@/dados"
import { cn } from "@/lib/utils"

const NOME =
  "manchete absolute text-[27vw] larga:text-[min(20.5vw,36svh)] baixa:text-[min(17vw,30svh)]"

const listar = (itens: string[]) => new Intl.ListFormat("pt-BR").format(itens)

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
  const primeiro = useTransform(p, [0.05, 0.22], ["0vw", `${-saida}vw`])
  const segundo = useTransform(p, [0.05, 0.22], ["0vw", `${saida}vw`])
  const resumo = useTransform(p, [0.04, 0.09], [1, 0])
  // Invisível também não pode receber clique.
  const visivel = useTransform(resumo, (n) => (n ? "visible" : "hidden"))
  const carreira = useTransform(p, [0.17, 0.22, 0.54, 0.58], [0, 1, 1, 0])
  const subida = useTransform(p, [0.17, 0.22], [40, 0])
  const tecnologias = useTransform(p, [0.62, 0.66], [0, 1])

  return (
    <section ref={ref} id="inicio" className="relative h-[300svh]">
      <span id="carreira" className="absolute top-[76svh]" />
      <span id="tecnologias" className="absolute top-[170svh]" />
      <div className="sticky top-0 h-svh min-h-[34rem] overflow-hidden baixa:min-h-0">
        <h1>
          <motion.span
            style={{ x: primeiro, opacity: calmo ? resumo : 1 }}
            className={cn(
              NOME,
              "top-[37svh] left-[2.5vw] max-[21.99rem]:top-[40svh] larga:top-[max(5.25rem,10svh)] baixa:top-17"
            )}
          >
            Lázaro
          </motion.span>{" "}
          {/* Na frente da foto, na altura da camisa: não cobre o rosto. */}
          <motion.span
            style={{ x: segundo, opacity: calmo ? resumo : 1 }}
            className={cn(
              NOME,
              "right-[3.5vw] bottom-[15svh] z-10 text-vermelho larga:bottom-[4svh] baixa:text-[min(11vw,30svh)]"
            )}
          >
            Gabriel
          </motion.span>
        </h1>

        <Retrato progresso={p} />

        <motion.div style={{ opacity: resumo, visibility: visivel }}>
          <div className="absolute inset-x-[4vw] top-18 z-10 larga:inset-x-auto larga:top-auto larga:bottom-[13svh] larga:left-[3vw] larga:w-[23vw] baixa:bottom-[4svh] baixa:w-[21rem]">
            <p className="text-xl/tight font-extrabold tracking-tight text-balance md:text-3xl larga:text-[clamp(1.25rem,1.9vw,2rem)]/tight">
              {PERFIL.titulo}
            </p>
            <p className="mt-1 max-w-[34ch] text-lg/snug font-medium md:text-2xl/snug larga:mt-2 larga:text-[clamp(1.05rem,1.35vw,1.4rem)]/snug">
              {PERFIL.resumo}
            </p>
            <div className="mt-3 flex gap-2 larga:mt-5 larga:flex-col larga:items-start baixa:mt-2 baixa:flex-row">
              <LinkBotao
                href="#projetos"
                className="h-12 px-3 text-base font-bold min-[22rem]:px-4"
              >
                Ver projetos
              </LinkBotao>
              <LinkBotao
                id="baixar"
                href={PERFIL.curriculo}
                download
                variant="outline"
                className="h-12 border-2 border-tinta bg-transparent px-3 text-base font-bold hover:bg-papel min-[22rem]:px-4"
              >
                <FileDownIcon className="max-[21.99rem]:hidden" />
                Baixar currículo
              </LinkBotao>
            </div>
          </div>
          <a
            href="#carreira"
            className="absolute inset-x-0 bottom-0 z-10 flex h-14 items-center justify-center gap-2 bg-tinta text-lg font-bold text-papel larga:inset-x-auto larga:bottom-[3.5svh] larga:left-[3vw] larga:h-12 larga:bg-transparent larga:text-tinta larga:underline larga:decoration-2 larga:underline-offset-4 baixa:hidden"
          >
            Role para me conhecer
            <ArrowDownIcon
              aria-hidden="true"
              className="size-5 animate-bounce"
            />
          </a>
        </motion.div>

        <motion.div
          style={{ opacity: carreira, y: subida }}
          className="pointer-events-none absolute inset-0"
        >
          <h2 className="sr-only">Carreira</h2>
          <ol className="grid gap-2.5 px-[4vw] pt-17 min-[24rem]:gap-3.5 min-[24rem]:pt-20 larga:block larga:p-0 baixa:grid baixa:gap-2 baixa:px-[3vw] baixa:pt-18">
            {TRAJETORIA.map(({ id, titulo, frase }, i) => (
              <li
                key={id}
                className={cn(
                  "larga:absolute larga:w-[23vw] baixa:static baixa:w-[52vw]",
                  [
                    "larga:top-[34svh] larga:left-[3vw]",
                    "larga:top-[20svh] larga:right-[3vw]",
                    "larga:top-[56svh] larga:right-[3vw]",
                  ][i]
                )}
              >
                <h3 className="text-xl/[1.05] font-extrabold tracking-tight text-balance md:text-3xl larga:text-[clamp(1.6rem,2.7vw,3rem)]/[1] baixa:text-xl/tight">
                  {titulo}
                </h3>
                <p className="mt-1 text-base/snug font-medium text-balance min-[24rem]:text-lg/snug md:text-xl larga:mt-3 larga:text-[clamp(1.1rem,1.45vw,1.5rem)]/snug baixa:mt-0 baixa:text-base/snug">
                  {frase}
                </p>
              </li>
            ))}
          </ol>
        </motion.div>

        <motion.div
          style={{ opacity: tecnologias }}
          className="pointer-events-none absolute inset-0"
        >
          <h2 className="sr-only">Tecnologias: Python e Java</h2>
          <div className="absolute inset-x-[4vw] bottom-[5svh] text-lg/snug font-medium md:text-2xl/snug larga:inset-x-auto larga:bottom-[6svh] larga:left-[3vw] larga:w-[31vw] larga:text-[clamp(1.1rem,1.5vw,1.6rem)]/snug baixa:w-[45vw] baixa:text-base/snug">
            <p className="text-xl/tight font-extrabold tracking-tight md:text-3xl larga:text-[clamp(1.4rem,2.2vw,2.4rem)]/tight baixa:text-lg/tight">
              São as linguagens que mais uso para dar instruções ao computador.
            </p>
            <p className="mt-3">
              Nos projetos também aparecem{" "}
              {listar(TECNOLOGIAS.nosProjetos.slice(2))}.
            </p>
            <p>Outras: {listar(TECNOLOGIAS.outras)}.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
