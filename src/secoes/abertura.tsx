import { useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowDownIcon, FileDownIcon } from "lucide-react"
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"

import { Areia } from "@/components/areia"
import { Teclado } from "@/components/teclado"
import { LinhaAcao } from "@/components/linha-acao"
import { PERFIL, TECNOLOGIAS, TRAJETORIA } from "@/dados"
import { assentar, mudanca, PERCURSO } from "@/lib/rolagem"
import { cn } from "@/lib/utils"

const NOME = "manchete absolute text-[27vw]"
/** Quando cada texto da carreira aparece: logo que a areia da camada dele assenta. */
const ASSENTA = [0.8, 0.72, 0.64]

const listar = (itens: string[]) => new Intl.ListFormat("pt-BR").format(itens)

/**
 * Parte da abertura que só aparece em um trecho da mudança. Tudo sai de `muda`, que segue a
 * rolagem: subir a página desfaz na mesma medida o que descer fez.
 */
function Cena({
  muda,
  entra = [-2, -1],
  sai = [8, 9],
  de = 0,
  para = 0,
  y = 0,
  ativa,
  className,
  children,
}: {
  muda: MotionValue<number>
  entra?: [number, number]
  sai?: [number, number]
  /** Deslocamento lateral na saída, em centésimos da largura da tela. */
  para?: number
  /** Deslocamento vertical na entrada e na saída, em pixels. */
  de?: number
  y?: number
  ativa: boolean
  className?: string
  children: ReactNode
}) {
  const trechos = [...entra, ...sai]
  const opacity = useTransform(muda, trechos, [0, 1, 1, 0])
  const lado = useTransform(muda, sai, [0, para])
  const x = useMotionTemplate`${lado}vw`
  const alto = useTransform(muda, trechos, [de, 0, 0, y])
  return (
    <motion.div
      // Fora da cena, os links não recebem clique nem foco.
      inert={!ativa}
      style={{ opacity, x, y: alto }}
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      {children}
    </motion.div>
  )
}

/** Fica presa na tela enquanto a página rola: a foto não sai do lugar. */
export function Abertura() {
  const ref = useRef<HTMLElement>(null)
  const calmo = Boolean(useReducedMotion())
  /** Tela mais perto de estar pronta: só ela recebe cliques. */
  const [cena, setCena] = useState(0)
  /**
   * O teclado 3D é montado quando a página está parada, para não travar a animação. Quem
   * rola direto até ele espera a montagem lá.
   */
  const [pronto, setPronto] = useState(false)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })
  const alvo = useTransform(scrollYProgress, (p) => {
    const lugar = mudanca(p * PERCURSO)
    return calmo ? Math.round(lugar) : lugar
  })
  // Uma mola sem balanço amacia os degraus da rodinha do mouse.
  const mola = useSpring(alvo, {
    stiffness: 260,
    damping: 36,
    mass: 0.5,
    restDelta: 0.0004,
  })
  const muda = calmo ? alvo : mola
  useMotionValueEvent(muda, "change", (m) =>
    setCena(m < 0.2 ? 0 : m > 1.8 ? 2 : 1)
  )

  useEffect(() => {
    if (!calmo) return assentar(ref.current!)
  }, [calmo])

  useEffect(() => {
    if (pronto) return
    let espera = 0
    const adiar = () => {
      clearTimeout(espera)
      espera = window.setTimeout(() => setPronto(true), 3200)
    }
    adiar()
    const parar = muda.on("change", adiar)
    return () => {
      clearTimeout(espera)
      parar()
    }
  }, [muda, pronto])

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative"
      style={{ height: `${PERCURSO + 100}svh` }}
    >
      <span id="carreira" className="absolute top-[126svh]" />
      <span id="tecnologias" className="absolute top-[270svh]" />
      <div className="sticky top-0 h-svh min-h-[34rem] overflow-hidden baixa:min-h-0">
        <h1 className="sr-only">{PERFIL.nome}</h1>
        <Cena muda={muda} ativa={cena === 0} sai={[0, 0.5]} para={-48}>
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

        <Areia muda={muda} forma={cena} />

        <Cena
          muda={muda}
          ativa={cena === 0}
          sai={[0, 0.5]}
          para={48}
          className="z-10"
        >
          {/* Na frente da foto, na altura da camisa: não cobre o rosto. */}
          <p
            aria-hidden="true"
            className="animate-in duration-1500 ease-out fade-in-0 slide-in-from-right-10"
          >
            <span
              className={cn(
                NOME,
                "right-[3.5vw] bottom-[15svh] text-royal larga:bottom-[4svh] larga:text-[min(20.5vw,36svh)] baixa:text-[min(11vw,30svh)]"
              )}
            >
              Gabriel
            </span>
          </p>
        </Cena>

        <Cena
          muda={muda}
          ativa={cena === 0}
          sai={[0, 0.2]}
          y={-24}
          className="z-20"
        >
          <div className="pointer-events-auto absolute inset-x-[4vw] top-18 larga:inset-x-auto larga:top-auto larga:bottom-[13svh] larga:left-[3vw] larga:w-[21vw] baixa:bottom-[4svh] baixa:w-[21rem]">
            <p className="text-xl/tight font-extrabold tracking-tight text-balance md:text-3xl larga:text-[clamp(1.25rem,1.9vw,2rem)]/tight">
              {PERFIL.titulo}
            </p>
            <p className="mt-1 max-w-[34ch] text-lg/snug font-medium md:text-2xl/snug larga:mt-2 larga:text-[clamp(1.05rem,1.35vw,1.4rem)]/snug">
              {PERFIL.resumo}
            </p>
            <div className="mt-2 grid grid-cols-[0.9fr_1.1fr] gap-x-2 min-[22rem]:gap-x-3 larga:mt-4 larga:grid-cols-1 baixa:mt-1 baixa:grid-cols-[0.85fr_1.15fr]">
              <LinhaAcao
                href="#projetos"
                icone={<ArrowDownIcon />}
                className="larga:text-[clamp(1.125rem,1.4vw,1.5rem)] baixa:text-base"
              >
                Ver projetos
              </LinhaAcao>
              <LinhaAcao
                id="baixar"
                href={PERFIL.curriculo}
                download
                icone={<FileDownIcon />}
                className="larga:text-[clamp(1.125rem,1.4vw,1.5rem)] baixa:text-base"
              >
                Baixar currículo
              </LinhaAcao>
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
          <Cena
            muda={muda}
            ativa={cena === 1}
            entra={[0.82, 0.97]}
            sai={[1.02, 1.16]}
            de={-16}
            y={-16}
            className="z-10"
          >
            <div className="absolute inset-x-[4vw] top-17 larga:inset-x-[3vw] larga:top-[max(5.5rem,9svh)] baixa:top-16">
              <p className="text-[6.8vw]/none font-extrabold tracking-tight md:text-5xl larga:text-[min(4vw,7.5svh)] baixa:text-2xl">
                Minha carreira até aqui
              </p>
            </div>
          </Cena>
          <div className="absolute inset-x-0 top-[20%] bottom-0 z-10 grid grid-rows-3 larga:top-[26%] curta:top-[17%] baixa:top-[30%]">
            {TRAJETORIA.map(({ palavra, situacao, titulo, texto }, i) => (
              <Cena
                key={palavra}
                muda={muda}
                ativa={cena === 1}
                entra={[ASSENTA[i], ASSENTA[i] + 0.17]}
                sai={[1.02, 1.16]}
                de={-28}
                y={-28}
                className="relative inset-auto flex min-h-0 flex-col justify-center px-[4vw] pt-[2svh] text-papel larga:grid larga:grid-cols-[47fr_22fr_25fr] larga:items-center larga:gap-x-[2vw] larga:px-[3vw] baixa:grid-cols-[36fr_60fr]"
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

        {/* No celular, a cobra passa por trás do teclado. */}
        <Cena
          muda={muda}
          ativa={cena === 2}
          entra={[1.6, 1.85]}
          de={24}
          className="z-10"
        >
          <Teclado
            perto={pronto || cena === 2}
            muda={muda}
            className="absolute inset-x-0 bottom-[3svh] h-[41svh] larga:right-auto larga:bottom-[8svh] larga:h-[78svh] larga:w-[50vw] baixa:bottom-[3svh] baixa:h-[80svh]"
          />
        </Cena>

        {/* O mesmo conteúdo, para leitores de tela. */}
        <div className="sr-only">
          <h2>Tecnologias</h2>
          <p>
            No dia a dia, {listar(TECNOLOGIAS.diaADia)}. Também{" "}
            {listar([
              ...TECNOLOGIAS.nosProjetos,
              ...TECNOLOGIAS.desafios,
              ...TECNOLOGIAS.outras,
            ])}
            .
          </p>
        </div>
      </div>
    </section>
  )
}
