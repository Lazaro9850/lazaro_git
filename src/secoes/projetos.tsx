import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowUpRightIcon, PlusIcon } from "lucide-react"
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react"

import { LinkBotao } from "@/components/link-botao"
import { PROJETOS } from "@/dados"
import { cn } from "@/lib/utils"

/** Um quadrado por desafio: os cheios também foram resolvidos em Java. */
function Desafios() {
  return (
    <div className="flex size-full flex-col justify-center gap-[6%] bg-celeste p-[7%] text-tinta">
      <p className="text-lg/tight font-extrabold">
        Cada quadrado é um desafio resolvido
      </p>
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

function Tela({ imagem }: { imagem?: string }) {
  return imagem ? (
    <img
      src={imagem}
      alt=""
      loading="lazy"
      className="size-full object-cover object-left-top"
    />
  ) : (
    <Desafios />
  )
}

export function Projetos() {
  const [ativo, setAtivo] = useState<string | null>(null)
  const secao = useRef<HTMLElement>(null)
  const previa = useRef<HTMLDivElement>(null)
  const linha = useRef<HTMLElement | null>(null)
  const mouse = useRef(0)
  const perto = useInView(secao, { once: true, margin: "800px" })
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const molaX = useSpring(x, { stiffness: 260, damping: 30 })
  const molaY = useSpring(y, { stiffness: 260, damping: 30 })
  const giro = useTransform(useVelocity(molaX), [-2500, 2500], [-9, 9], {
    clamp: true,
  })

  /** Segue o mouse de lado, mas fica abaixo ou acima da linha: nunca cobre o nome aberto. */
  const posicionar = useCallback(
    (direto = false) => {
      if (!linha.current || !previa.current) return
      const { top, bottom } = linha.current.getBoundingClientRect()
      const { offsetWidth: l, offsetHeight: h } = previa.current
      const novoX = Math.max(
        l / 2 + 16,
        Math.min(mouse.current, window.innerWidth - l / 2 - 16)
      )
      const cabeAbaixo = bottom + h <= window.innerHeight || top < h
      const novoY = cabeAbaixo ? bottom + h / 2 - 8 : top - h / 2 + 8
      if (direto) {
        molaX.jump(novoX)
        molaY.jump(novoY)
      }
      x.set(novoX)
      y.set(novoY)
    },
    [molaX, molaY, x, y]
  )

  function abrir(id: string, elemento: HTMLElement, posicao: number) {
    linha.current = elemento
    mouse.current = posicao
    posicionar(!ativo)
    setAtivo(id)
  }

  // Rolar a página com o mouse parado também move ou fecha a prévia.
  useEffect(() => {
    const conferir = () => {
      if (linha.current?.matches(":hover, :focus-within")) posicionar()
      else setAtivo(null)
    }
    window.addEventListener("scroll", conferir, { passive: true })
    return () => window.removeEventListener("scroll", conferir)
  }, [posicionar])

  return (
    // Acima do contato (z-10): a prévia do último projeto passa por cima dele.
    <section
      ref={secao}
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="relative z-20 bg-tinta px-[4vw] py-24 text-papel md:px-[3vw] lg:py-28"
    >
      <h2 id="titulo-projetos" className="mb-8 text-2xl font-bold md:text-3xl">
        Projetos que eu fiz
      </h2>
      <ul className="group">
        {PROJETOS.map(
          ({
            id,
            nome,
            descricao,
            destaque,
            detalhes,
            tecnologias,
            imagem,
            links,
          }) => (
            <li
              key={id}
              id={id}
              onPointerEnter={(evento) => {
                if (evento.pointerType === "mouse")
                  abrir(id, evento.currentTarget, evento.clientX)
              }}
              onPointerMove={(evento) => {
                mouse.current = evento.clientX
                posicionar()
              }}
              onPointerLeave={() => setAtivo(null)}
              onFocus={(evento) => {
                // Só pelo teclado: com o mouse, quem manda é o cursor.
                if (evento.target.matches(":focus-visible"))
                  abrir(id, evento.currentTarget, window.innerWidth * 0.3)
              }}
              onBlur={() => setAtivo(null)}
              className="grid scroll-mt-14 gap-x-10 gap-y-4 border-t border-papel/30 py-7 transition-opacity duration-300 last:border-b lg:scroll-mt-20 mesa:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] mesa:items-center mesa:py-6 [&:hover_h3]:mesa:translate-x-[1.5vw] mesa:group-has-[:focus-visible]:[&:not(:focus-within,:hover)]:opacity-40 mesa:group-has-[li:hover]:[&:not(:hover)]:opacity-40"
            >
              <h3 className="pb-[0.16em] text-[clamp(3.25rem,9.5vw,12rem)]/[0.95] manchete transition-transform duration-500 ease-out mesa:text-[clamp(3rem,min(9.5vw,(94vw-27.5rem)/5.2),12rem)]/[0.95]">
                {nome}
              </h3>
              <div className="overflow-hidden rounded-md mesa:hidden">
                <div className="aspect-[5/3]">
                  <Tela imagem={imagem} />
                </div>
              </div>
              <div className="text-lg/snug md:max-w-[34rem]">
                <p>{descricao}</p>
                <p className="mt-2 font-bold">{destaque}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {links.map((link, i) => (
                    <LinkBotao
                      key={link.href}
                      href={link.href}
                      variant={i < links.length - 1 ? "default" : "outline"}
                      className={cn(
                        "h-11 px-3.5 text-base font-bold",
                        i < links.length - 1
                          ? "bg-celeste text-tinta hover:bg-papel"
                          : "border-papel/60 bg-transparent text-papel hover:bg-papel hover:text-tinta"
                      )}
                    >
                      {link.nome}
                      <span className="sr-only">: {nome}</span>
                      <ArrowUpRightIcon aria-hidden="true" />
                    </LinkBotao>
                  ))}
                </div>
                <details
                  className="group/como mt-2"
                  onToggle={() => posicionar()}
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-base font-semibold underline decoration-papel/50 underline-offset-4 hover:decoration-papel [&::-webkit-details-marker]:hidden">
                    <PlusIcon
                      aria-hidden="true"
                      className="size-4 transition-transform group-open/como:rotate-45"
                    />
                    Como foi feito
                    <span className="sr-only">: {nome}</span>
                  </summary>
                  <p className="pb-2 text-base/normal">
                    {detalhes}{" "}
                    <span className="font-bold">
                      Feito com{" "}
                      {new Intl.ListFormat("pt-BR").format(tecnologias)}.
                    </span>
                  </p>
                </details>
              </div>
            </li>
          )
        )}
      </ul>

      <motion.div
        aria-hidden="true"
        style={{ x: molaX, y: molaY, rotate: giro }}
        className="pointer-events-none fixed top-0 left-0 z-20 hidden mesa:block"
      >
        <motion.div
          ref={previa}
          initial={false}
          animate={{ scale: ativo ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="relative aspect-[5/3] w-[min(30vw,60svh)] -translate-1/2 overflow-hidden rounded-md"
        >
          {perto &&
            PROJETOS.map(({ id, imagem }) => (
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
