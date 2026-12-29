import { useRef, useState, type ReactNode } from "react"
import { ArrowDownIcon, FileDownIcon } from "lucide-react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"

import { LinkBotao } from "@/components/link-botao"
import { Retrato } from "@/components/retrato"
import { PERFIL, TECNOLOGIAS, TRAJETORIA } from "@/dados"
import { cn } from "@/lib/utils"

const NOME = "manchete absolute text-[27vw]"
const SUAVE = [0.4, 0, 0.2, 1] as const

/** Cenas: 0 é o nome, 1 a 3 a carreira e 4 as tecnologias. */
const TROCAS = [0.1, 0.33, 0.55, 0.77]
const TECNOLOGIA = TROCAS.length

const listar = (itens: string[]) => new Intl.ListFormat("pt-BR").format(itens)

/**
 * Parte da abertura que só aparece em algumas cenas. A rolagem escolhe a cena, mas quem
 * dita o ritmo é o relógio: um tranco na rodinha do mouse não acelera a passagem.
 */
function Cena({
  visivel,
  x = 0,
  y = 0,
  className,
  children,
}: {
  visivel: boolean
  /** De onde vem e para onde vai, em relação ao lugar. */
  x?: string | number
  y?: string | number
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
        duration: visivel ? 1.4 : 1.2,
        delay: visivel ? 0.6 : 0,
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
  const naCarreira = cena > 0 && cena < TECNOLOGIA

  return (
    <section ref={ref} id="inicio" className="relative h-[380svh]">
      <span id="carreira" className="absolute top-[60svh]" />
      <span id="unimontes" className="absolute top-[123svh]" />
      <span id="proz" className="absolute top-[185svh]" />
      <span id="tecnologias" className="absolute top-[248svh]" />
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

        {/* O lugar em letras gigantes, atrás da foto. */}
        {TRAJETORIA.map(({ id, palavra }, i) => (
          <Cena key={id} visivel={cena === i + 1} y={cena > i + 1 ? -50 : 50}>
            <p
              aria-hidden="true"
              className={cn(
                "[@media(max-height:43rem)]:max-larga:bottom-[50svh] absolute inset-x-0 bottom-[53svh] text-center manchete larga:top-[max(5rem,10svh)] larga:bottom-auto baixa:top-17 baixa:left-[2.5vw] baixa:text-left",
                palavra.length > 5
                  ? "text-[18vw] larga:text-[min(18vw,40svh)] baixa:text-[min(11vw,30svh)]"
                  : "[@media(max-height:43rem)]:max-larga:text-[20vw] text-[32vw] larga:text-[min(30vw,44svh)] baixa:text-[min(17vw,30svh)]"
              )}
            >
              {palavra}
            </p>
          </Cena>
        ))}

        <Retrato palavras={cena === TECNOLOGIA} />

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

        <Cena visivel={cena === 0} y={-16} className="z-20">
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
            {TRAJETORIA.map(({ id, titulo, lugar, situacao, texto }) => (
              <li key={id}>
                <h3>{titulo}</h3>
                <p>
                  {lugar}. {situacao}. {texto}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {TRAJETORIA.map(({ id, situacao, titulo, destaque, texto }, i) => (
          <Cena
            key={id}
            visivel={cena === i + 1}
            y={cena > i + 1 ? -24 : 24}
            className="z-10"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-[4vw] top-18 larga:inset-x-[3vw] larga:top-[51svh] larga:flex larga:justify-between baixa:top-[calc(4.25rem+27svh)] baixa:right-auto baixa:block baixa:w-[52vw]"
            >
              <div className="larga:w-[25vw] baixa:w-auto">
                <p className="inline-block rounded-md bg-tinta px-2.5 py-1 text-base font-bold text-papel larga:text-[clamp(1rem,1.15vw,1.25rem)] baixa:text-sm">
                  {situacao}
                </p>
                <p className="mt-2 text-xl/[1.05] font-extrabold tracking-tight text-balance min-[24rem]:text-2xl/[1.05] md:text-4xl larga:mt-4 larga:text-[clamp(1.6rem,2.9vw,3.25rem)]/[1] baixa:mt-1 baixa:text-xl/tight">
                  {titulo}
                </p>
              </div>
              <div className="mt-1.5 larga:mt-0 larga:w-[25vw] baixa:mt-1 baixa:w-auto">
                <p className="hidden text-[clamp(1.35rem,2vw,2.25rem)]/[1.1] font-extrabold tracking-tight text-balance larga:block baixa:hidden">
                  {destaque}
                </p>
                <p className="text-base/snug font-medium md:text-xl/snug larga:mt-3 larga:text-[clamp(1.05rem,1.35vw,1.5rem)]/snug baixa:mt-0 baixa:text-base/snug">
                  {texto}
                </p>
              </div>
            </div>
          </Cena>
        ))}

        {/* As três etapas sempre à vista: quem tem pressa não precisa passar por todas. */}
        <Cena visivel={naCarreira} y={40} className="z-10">
          <nav
            aria-label="Etapas da carreira"
            className="pointer-events-auto absolute inset-x-0 bottom-0 grid grid-cols-[1.25fr_1fr_0.75fr] bg-tinta text-papel sm:grid-cols-3"
          >
            {TRAJETORIA.map(({ id, aba, situacao }, i) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={cena === i + 1 ? "step" : undefined}
                className="relative flex min-h-14 flex-col justify-center px-[4vw] py-2 text-base/tight font-bold larga:min-h-18 larga:px-[3vw] larga:text-lg/tight baixa:min-h-11"
              >
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: cena === i + 1 ? 1 : 0 }}
                  transition={{ duration: 0.9, ease: SUAVE }}
                  className="absolute inset-x-0 top-0 h-1.5 origin-left bg-vermelho"
                />
                {aba}
                <span className="hidden text-base/tight font-medium text-papel/80 sm:block baixa:hidden">
                  {situacao}
                </span>
              </a>
            ))}
          </nav>
        </Cena>

        <Cena visivel={cena === TECNOLOGIA} y={24} className="z-10">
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
