import { useEffect, useRef, useState } from "react"
import { ArrowUpRightIcon } from "lucide-react"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react"

import { PROJETOS } from "@/dados"
import { cn } from "@/lib/utils"

/** Um quadrado por problema: os cheios também foram resolvidos em Java. */
function Problemas() {
  return (
    <div className="flex size-full flex-col justify-center gap-[6%] bg-vermelho p-[7%] text-tinta">
      <div className="grid grid-cols-16 gap-1">
        {Array.from({ length: 64 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "aspect-[4/5] border-2 border-tinta",
              i < 27 && "bg-tinta"
            )}
          />
        ))}
      </div>
      <p className="flex justify-between text-base font-bold">
        <span>27 em Python e Java</span>
        <span>37 só em Python</span>
      </p>
    </div>
  )
}

/** Segue o mouse sem cobrir o texto da direita (22rem) nem sair da tela. */
function posicionar(x: number) {
  const meia = window.innerWidth * 0.15
  const limite = window.innerWidth * 0.97 - 352 - 24 - meia
  return Math.max(meia + 16, Math.min(x + meia * 0.6, limite))
}

function Tela({ imagem }: { imagem?: string }) {
  return imagem ? (
    <img
      src={imagem}
      alt=""
      className="size-full object-cover object-left-top"
    />
  ) : (
    <Problemas />
  )
}

export function Projetos() {
  const [ativo, setAtivo] = useState<string | null>(null)
  const lista = useRef<HTMLUListElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const molaX = useSpring(x, { stiffness: 260, damping: 30 })
  const molaY = useSpring(y, { stiffness: 260, damping: 30 })
  const giro = useTransform(useVelocity(molaX), [-2500, 2500], [-9, 9], {
    clamp: true,
  })

  // Rolar a página com o mouse parado também troca o projeto.
  useEffect(() => {
    const conferir = () => {
      if (!lista.current?.matches(":hover")) setAtivo(null)
    }
    window.addEventListener("scroll", conferir, { passive: true })
    return () => window.removeEventListener("scroll", conferir)
  }, [])

  return (
    <section
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="relative z-10 bg-tinta px-[4vw] py-28 text-papel md:px-[3vw] md:py-36"
    >
      <h2 id="titulo-projetos" className="mb-8 text-2xl font-bold md:text-3xl">
        Projetos
      </h2>
      <ul
        ref={lista}
        className="group"
        onPointerMove={(evento) => {
          x.set(posicionar(evento.clientX))
          y.set(evento.clientY)
        }}
        onPointerLeave={() => setAtivo(null)}
      >
        {PROJETOS.map(({ id, nome, descricao, tecnologias, imagem, links }) => (
          <li key={id} className="border-t border-papel/30 last:border-b">
            <a
              href={links[0].href}
              onPointerEnter={(evento) => {
                if (evento.pointerType !== "mouse") return
                if (!ativo) {
                  molaX.jump(posicionar(evento.clientX))
                  molaY.jump(evento.clientY)
                }
                setAtivo(id)
              }}
              className="grid gap-x-10 gap-y-4 py-7 transition-opacity duration-300 mesa:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] mesa:items-center mesa:py-[1.6vw] [&:hover_h3]:mesa:translate-x-[1.5vw] mesa:group-has-[a:hover]:[&:not(:hover)]:opacity-35"
            >
              <h3 className="pb-[0.16em] text-[clamp(3.25rem,10vw,12rem)]/[0.95] manchete transition-transform duration-500 ease-out">
                {nome === "Salários na área de dados" ? "Salários" : nome}
              </h3>
              <div className="overflow-hidden rounded-md mesa:hidden">
                <div className="aspect-[16/10]">
                  <Tela imagem={imagem} />
                </div>
              </div>
              <div className="text-lg/snug">
                <p>{descricao}</p>
                <p className="mt-2 flex items-center gap-2 font-bold">
                  {tecnologias.join(", ")}
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="size-5 shrink-0 text-vermelho"
                  />
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <motion.div
        aria-hidden="true"
        style={{ x: molaX, y: molaY, rotate: giro }}
        className="pointer-events-none fixed top-0 left-0 z-20 hidden mesa:block"
      >
        <motion.div
          initial={false}
          animate={{ scale: ativo ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="relative aspect-[16/10] w-[30vw] -translate-1/2 overflow-hidden rounded-md"
        >
          {PROJETOS.map(({ id, imagem }) => (
            <div
              key={id}
              className={cn(
                "absolute inset-0 transition-opacity duration-200",
                ativo !== id && "opacity-0"
              )}
            >
              <Tela imagem={imagem} />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
