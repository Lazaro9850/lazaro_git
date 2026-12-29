import { useRef, useState, type ReactNode } from "react"
import { ArrowDownIcon, FileDownIcon } from "lucide-react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"

import { Areia } from "@/components/areia"
import { LinkBotao } from "@/components/link-botao"
import { PERFIL, TECNOLOGIAS, TRAJETORIA } from "@/dados"
import { cn } from "@/lib/utils"

const NOME = "manchete absolute text-[27vw]"
const SUAVE = [0.4, 0, 0.2, 1] as const

/** Cenas: 0 é o nome, 1 a carreira e 2 as tecnologias. */
const TROCAS = [0.2, 0.62]

/** Uma cor por camada, da mais nova para a base, e quando a areia dela já assentou. */
const CAMADAS = [
  { cor: "text-tinta", atraso: 2.1 },
  { cor: "text-tinta", atraso: 1.65 },
  { cor: "text-papel", atraso: 1.2 },
]

const listar = (itens: string[]) => new Intl.ListFormat("pt-BR").format(itens)

/**
 * Parte da abertura que só aparece em algumas cenas. A rolagem escolhe a cena, mas quem
 * dita o ritmo é o relógio: um tranco na rodinha do mouse não acelera a passagem.
 */
function Cena({
  visivel,
  x = 0,
  y = 0,
  atraso = 0.6,
  saida = 1.2,
  className,
  children,
}: {
  visivel: boolean
  /** De onde vem e para onde vai, em relação ao lugar. */
  x?: string | number
  y?: string | number
  atraso?: number
  saida?: number
  className?: string
  children: ReactNode
}) {
  return (
    <motion.div
      initial={false}
      animate={
        visivel
          ? { opacity: 1, x: 0, y: 0, visibility: "visible" }
          : { opacity: 0, x, y, transitionEnd: { visibility: "hidden" } }
      }
      transition={{
        duration: visivel ? 1.4 : saida,
        delay: visivel ? atraso : 0,
        ease: SUAVE,
        visibility: { duration: 0 },
      }}
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      {children}
    </motion.div>
  )
}

/** Fica presa na tela enquanto a página rola: a foto não sai do lugar. */
export function Abertura() {
  const ref = useRef<HTMLElement>(null)
  const [cena, setCena] = useState(0)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })
  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setCena(TROCAS.filter((troca) => p >= troca).length)
  )

  return (
    <section ref={ref} id="inicio" className="relative h-[300svh]">
      <span id="carreira" className="absolute top-[72svh]" />
      <span id="tecnologias" className="absolute top-[166svh]" />
      <div className="sticky top-0 h-svh min-h-[34rem] overflow-hidden baixa:min-h-0">
        <h1 className="sr-only">{PERFIL.nome}</h1>
        <Cena visivel={cena === 0} x="-7vw">
          <p
            aria-hidden="true"
            className="animate-in duration-1500 ease-out fade-in-0 slide-in-from-left-10"
          >
            <span
              className={cn(
                NOME,
                "top-[37svh] left-[2.5vw] max-[21.99rem]:top-[40svh] larga:top-[max(5.25rem,10svh)] larga:text-[min(20.5vw,36svh)] baixa:top-17 baixa:text-[min(17vw,30svh)]"
              )}
            >
              Lázaro
            </span>
          </p>
        </Cena>

        <Areia forma={cena} />

        <Cena visivel={cena === 0} x="7vw" className="z-10">
          {/* Na frente da foto, na altura da camisa: não cobre o rosto. */}
          <p
            aria-hidden="true"
            className="animate-in duration-1500 ease-out fade-in-0 slide-in-from-right-10"
          >
            <span
              className={cn(
                NOME,
                "right-[3.5vw] bottom-[15svh] text-vermelho larga:bottom-[4svh] larga:text-[min(20.5vw,36svh)] baixa:text-[min(11vw,30svh)]"
              )}
            >
              Gabriel
            </span>
          </p>
        </Cena>

        <Cena visivel={cena === 0} y={-16} atraso={1.6} className="z-20">
          <div className="pointer-events-auto absolute inset-x-[4vw] top-18 larga:inset-x-auto larga:top-auto larga:bottom-[13svh] larga:left-[3vw] larga:w-[23vw] baixa:bottom-[4svh] baixa:w-[21rem]">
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
            className="pointer-events-auto absolute inset-x-0 bottom-0 flex h-14 items-center justify-center gap-2 bg-tinta text-lg font-bold text-papel larga:inset-x-auto larga:bottom-[3.5svh] larga:left-[3vw] larga:h-12 larga:bg-transparent larga:text-tinta larga:underline larga:decoration-2 larga:underline-offset-4 baixa:hidden"
          >
            Role para me conhecer
            <ArrowDownIcon
              aria-hidden="true"
              className="size-5 animate-bounce"
            />
          </a>
        </Cena>

        {/* Leitores de tela recebem a carreira inteira, sem depender da cena. */}
        <div className="sr-only">
          <h2>Carreira</h2>
          <ol>
            {TRAJETORIA.map(({ titulo, lugar, situacao, texto }) => (
              <li key={lugar}>
                <h3>{titulo}</h3>
                <p>
                  {lugar}. {situacao}. {texto}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Os textos ficam sobre as camadas de areia: as alturas vêm de lib/camadas. */}
        <div aria-hidden="true" className="pointer-events-none">
          <Cena visivel={cena === 1} y={-16} className="z-10">
            <div className="absolute inset-x-[4vw] top-17 larga:inset-x-[3vw] larga:top-[max(5.5rem,9svh)] baixa:top-16">
              <p className="text-xl/tight font-extrabold tracking-tight max-[21.99rem]:text-lg/tight min-[24rem]:text-[1.375rem]/tight md:text-4xl larga:text-[clamp(1.75rem,3vw,3.5rem)]/none baixa:text-xl/tight">
                Cada camada sustenta a de cima
              </p>
              <p className="mt-1 text-base/snug font-medium text-balance md:text-2xl larga:mt-3 larga:text-[clamp(1.05rem,1.35vw,1.5rem)] curta:hidden baixa:hidden">
                Embaixo, o que já concluí. No topo, o que faço hoje.
              </p>
            </div>
          </Cena>
          <div className="absolute inset-x-0 top-[23.5%] bottom-0 z-10 grid grid-rows-3 larga:top-[26%] curta:top-[17%] baixa:top-[30%]">
            {TRAJETORIA.map(({ palavra, situacao, titulo, texto }, i) => (
              <Cena
                key={palavra}
                visivel={cena === 1}
                y={-28}
                atraso={CAMADAS[i].atraso}
                saida={0.5}
                className={cn(
                  "relative inset-auto flex min-h-0 flex-col justify-center px-[4vw] pt-[2svh] larga:grid larga:grid-cols-[47fr_22fr_25fr] larga:items-center larga:gap-x-[2vw] larga:px-[3vw] baixa:grid-cols-[36fr_60fr]",
                  CAMADAS[i].cor
                )}
              >
                <p className="order-2 text-[11vw] manchete min-[24rem]:text-[13vw] larga:order-none larga:text-[min(8.1vw,18svh)] baixa:text-[min(6.3vw,18svh)]">
                  {palavra}
                </p>
                <div className="contents larga:block baixa:hidden">
                  <p className="order-1 text-sm font-bold md:text-xl larga:text-[clamp(1rem,1.15vw,1.35rem)]">
                    {situacao}
                  </p>
                  <p className="order-3 mt-1 text-lg/tight font-extrabold tracking-tight md:text-3xl larga:text-[clamp(1.25rem,1.9vw,2.25rem)]/[1.08]">
                    {titulo}
                  </p>
                </div>
                <div className="order-4">
                  <p className="hidden text-lg/tight font-extrabold tracking-tight baixa:block">
                    {titulo}
                  </p>
                  <p className="text-base/snug font-medium md:text-2xl/snug larga:text-[clamp(1.05rem,1.35vw,1.5rem)]/snug baixa:text-base/snug">
                    {texto}
                  </p>
                </div>
              </Cena>
            ))}
          </div>
        </div>

        <Cena visivel={cena === 2} y={24} atraso={1.9} className="z-10">
          <div className="absolute inset-x-[4vw] bottom-[4svh] text-base/snug font-medium md:text-2xl/snug larga:inset-x-auto larga:bottom-[6svh] larga:left-[3vw] larga:w-[29vw] larga:text-[clamp(1.05rem,1.35vw,1.5rem)]/snug baixa:bottom-[4svh] baixa:w-[45vw] baixa:text-base/snug">
            <h2 className="text-xl/tight font-extrabold tracking-tight text-balance md:text-3xl larga:text-[clamp(1.4rem,2.2vw,2.4rem)]/tight baixa:text-lg/tight">
              {listar(TECNOLOGIAS.diaADia)} são o que eu uso todo dia no
              trabalho
            </h2>
            <p className="mt-3 baixa:mt-2">
              Nos meus projetos também uso {listar(TECNOLOGIAS.nosProjetos)}.
              Com {listar(TECNOLOGIAS.desafios)}, resolvo desafios de lógica.
            </p>
            <p className="mt-2 baixa:mt-0">
              Também conheço {listar(TECNOLOGIAS.outras)}.
            </p>
          </div>
        </Cena>
      </div>
    </section>
  )
}
