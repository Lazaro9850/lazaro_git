import { useEffect, useRef, useState, type RefObject } from "react"
import { AnimatePresence, motion } from "motion/react"
import { PackageOpenIcon } from "lucide-react"

import { CartaoDe } from "@/components/figurinha"
import { Button } from "@/components/ui/button"
import { FIGURINHAS, figurinha } from "@/lib/album"

const PRIMEIRAS = ["mupi", "python", "lazaro", "java", "unimontes"]

// Leque: a do meio fica por cima.
const LEQUE = [
  { x: "-112%", y: "14%", rotate: -17, zIndex: 1 },
  { x: "-58%", y: "-6%", rotate: -8, zIndex: 2 },
  { x: "0%", y: "2%", rotate: 2, zIndex: 3 },
  { x: "58%", y: "-7%", rotate: 9, zIndex: 2 },
  { x: "112%", y: "13%", rotate: 17, zIndex: 1 },
]

function sortear() {
  const resto = FIGURINHAS.map(({ id }) => id)
  return LEQUE.map(
    () => resto.splice(Math.floor(Math.random() * resto.length), 1)[0]
  )
}

function resumir(repetidas: number) {
  if (repetidas === 0) return "Todas novas!"
  if (repetidas === 5) return "Todas repetidas. Acontece."
  return repetidas === 1 ? "Veio 1 repetida." : `Vieram ${repetidas} repetidas.`
}

/** Envelope metálico: a tira de cima rasga e o resto cai. */
function Envelope() {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 m-auto flex h-fit w-[46%] flex-col drop-shadow-[0_18px_24px_#1d0f3a66]"
      initial={{ y: -420, rotate: -10 }}
      animate={{ y: 0, rotate: -4 }}
      exit={{
        y: 620,
        rotate: 12,
        opacity: 0,
        transition: { duration: 0.55, delay: 0.18, ease: "easeIn" },
      }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      <motion.div
        className="h-11 shrink-0 bg-[repeating-linear-gradient(90deg,#c9c2dc_0_3px,#eae6f5_3px_7px)] [mask:conic-gradient(from_135deg_at_top,#000_90deg,#0000_0)_50%_0/16px_8px_repeat-x,linear-gradient(#000_0_0)_0_8px/100%_100%_no-repeat]"
        exit={{
          x: 220,
          y: -120,
          rotate: 50,
          opacity: 0,
          transition: { duration: 0.4 },
        }}
      />
      <div className="@container relative flex aspect-[5/6] flex-col items-center justify-center overflow-hidden bg-tinta text-papel">
        <div className="absolute inset-0 bg-[repeating-conic-gradient(from_0deg_at_50%_46%,#1d0f3a_0_10deg,#3a2070_10deg_20deg)]" />
        <div className="metalizado absolute inset-0" />
        <span className="relative -rotate-6 text-center font-titulo text-[23cqw] leading-[0.85] text-lima">
          Lázaro
        </span>
        <span className="relative mt-[7cqw] rounded-full bg-tomate px-[5cqw] py-[2cqw] text-[7.5cqw] leading-none font-extrabold text-tinta">
          5 figurinhas
        </span>
      </div>
      <div className="h-8 shrink-0 bg-[repeating-linear-gradient(90deg,#c9c2dc_0_3px,#eae6f5_3px_7px)] [mask:conic-gradient(from_-45deg_at_bottom,#000_90deg,#0000_0)_50%_100%/16px_8px_repeat-x,linear-gradient(#000_0_0)_0_-8px/100%_100%_no-repeat]" />
    </motion.div>
  )
}

export function Pacotinho({
  limites,
}: {
  limites: RefObject<HTMLElement | null>
}) {
  const [cartas, setCartas] = useState(PRIMEIRAS)
  const [aberto, setAberto] = useState(false)
  const [vistas, setVistas] = useState(() => new Set(PRIMEIRAS))
  const [aviso, setAviso] = useState("")
  const arrastou = useRef(false)

  // O pacotinho chega, espera um instante e abre sozinho.
  useEffect(() => {
    if (aberto) return
    const espera = setTimeout(() => setAberto(true), 1100)
    return () => clearTimeout(espera)
  }, [aberto])

  function abrirOutro() {
    const novas = sortear()
    setAviso(resumir(novas.filter((id) => vistas.has(id)).length))
    setVistas(new Set([...vistas, ...novas]))
    setCartas(novas)
    setAberto(false)
  }

  return (
    <div>
      <div className="relative mx-auto flex aspect-[10/9] w-full max-w-[40rem] items-center justify-center">
        <AnimatePresence>
          {!aberto && <Envelope key="envelope" />}
        </AnimatePresence>
        <AnimatePresence>
          {aberto &&
            cartas.map((id, i) => {
              const { secao, paisagem } = figurinha(id)
              return (
                <motion.div
                  key={id}
                  className={paisagem ? "absolute w-[42%]" : "absolute w-[31%]"}
                  style={{ zIndex: LEQUE[i].zIndex }}
                  initial={{
                    x: "0%",
                    y: "25%",
                    rotate: 0,
                    scale: 0.6,
                    opacity: 0,
                  }}
                  animate={{ ...LEQUE[i], scale: 1, opacity: 1 }}
                  exit={{ y: "60%", opacity: 0, transition: { duration: 0.2 } }}
                  transition={{
                    type: "spring",
                    stiffness: 170,
                    damping: 17,
                    delay: 0.12 + i * 0.06,
                  }}
                >
                  <motion.a
                    href={`#${secao}`}
                    draggable={false}
                    drag
                    dragConstraints={limites}
                    dragElastic={0.15}
                    dragMomentum={false}
                    whileHover={{ y: -12 }}
                    whileDrag={{ scale: 1.08, zIndex: 20 }}
                    onPointerDown={() => (arrastou.current = false)}
                    onDragStart={() => (arrastou.current = true)}
                    onClick={(evento) => {
                      // detail 0 é o teclado, que nunca arrasta.
                      if (arrastou.current && evento.detail > 0)
                        evento.preventDefault()
                    }}
                    className="block cursor-grab touch-pan-y rounded-xl active:cursor-grabbing"
                  >
                    <CartaoDe id={id} />
                    <span className="sr-only">Ver no álbum</span>
                  </motion.a>
                </motion.div>
              )
            })}
        </AnimatePresence>
      </div>
      <div className="flex min-h-11 flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <Button
          variant="ghost"
          disabled={!aberto}
          className="h-11 px-4 text-base font-bold hover:bg-tinta/10"
          onClick={abrirOutro}
        >
          <PackageOpenIcon />
          Abrir outro pacotinho
        </Button>
        <p role="status" className="font-medium empty:hidden">
          {aberto ? aviso : ""}
        </p>
      </div>
    </div>
  )
}
