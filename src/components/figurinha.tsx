import { useEffect, useRef, type PointerEvent, type ReactNode } from "react"
import { motion, useInView } from "motion/react"

import { Arte } from "@/components/arte"
import { colar, figurinha, useColadas } from "@/lib/album"
import { cn } from "@/lib/utils"

/** Inclina a figurinha e move o metalizado conforme o mouse. */
function inclinar(evento: PointerEvent<HTMLElement>) {
  if (evento.pointerType !== "mouse") return
  const alvo = evento.currentTarget
  const { left, top, width, height } = alvo.getBoundingClientRect()
  const x = (evento.clientX - left) / width
  const y = (evento.clientY - top) / height
  alvo.style.setProperty("--ry", `${(x - 0.5) * 22}deg`)
  alvo.style.setProperty("--rx", `${(0.5 - y) * 22}deg`)
  alvo.style.setProperty("--mx", `${x * 100}%`)
  alvo.style.setProperty("--my", `${y * 100}%`)
}

function endireitar({ currentTarget }: PointerEvent<HTMLElement>) {
  for (const nome of ["--rx", "--ry", "--mx", "--my"]) {
    currentTarget.style.removeProperty(nome)
  }
}

type CartaoProps = {
  nome: string
  codigo: string
  especial?: boolean
  paisagem?: boolean
  children: ReactNode
}

/** O papel da figurinha: borda branca, desenho e nome embaixo. */
export function Cartao({
  nome,
  codigo,
  especial,
  paisagem,
  children,
}: CartaoProps) {
  return (
    <div
      onPointerMove={inclinar}
      onPointerLeave={endireitar}
      className="@container w-full [perspective:900px]"
    >
      <div
        className={cn(
          "relative flex [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] flex-col rounded-[3cqw] bg-papel p-[3.5cqw] text-tinta shadow-[0_1px_2px_#1d0f3a40,0_10px_24px_-8px_#1d0f3a66] transition-transform duration-200 ease-out",
          paisagem ? "aspect-[7/5] p-[2.2cqw]" : "aspect-[5/7]"
        )}
      >
        <div
          className={cn(
            "relative min-h-0 flex-1 overflow-hidden rounded-[1.5cqw]",
            especial && codigo !== "LAZ 1" && "metalizado"
          )}
        >
          {children}
        </div>
        <div
          className={cn(
            "flex items-baseline justify-between gap-[2cqw] leading-none font-extrabold",
            paisagem ? "pt-[2.2cqw] text-[4cqw]" : "pt-[3.5cqw] text-[7.5cqw]"
          )}
        >
          <span className="truncate pb-[0.15em]">{nome}</span>
          <span className="shrink-0 text-[0.72em] font-semibold tabular-nums">
            {codigo}
          </span>
        </div>
      </div>
    </div>
  )
}

/** Cartão pronto de uma figurinha do catálogo. */
export function CartaoDe({ id, alt }: { id: string; alt?: string }) {
  const { nome, codigo, especial, paisagem } = figurinha(id)
  return (
    <Cartao nome={nome} codigo={codigo} especial={especial} paisagem={paisagem}>
      <Arte id={id} alt={alt} />
    </Cartao>
  )
}

/** O espaço vazio do álbum. A figurinha se cola quando ele entra na tela. */
export function Espaco({
  id,
  alt,
  giro = 0,
  atraso = 0,
  className,
}: {
  id: string
  alt?: string
  giro?: number
  atraso?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const naTela = useInView(ref, { once: true, amount: 0.45 })
  const colada = useColadas().has(id)
  const { nome, codigo, paisagem } = figurinha(id)

  useEffect(() => {
    if (!naTela) return
    const espera = setTimeout(() => colar(id), atraso * 1000)
    return () => clearTimeout(espera)
  }, [naTela, id, atraso])

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className={cn(
          "flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-tinta/45 text-center",
          paisagem ? "aspect-[7/5]" : "aspect-[5/7]"
        )}
      >
        <span className="font-bold">{codigo}</span>
        <span>{nome}</span>
      </div>
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={
          colada
            ? { opacity: 1, y: 0, scale: 1, rotate: giro }
            : { opacity: 0, y: -70, scale: 1.25, rotate: giro + 14 }
        }
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 21,
          opacity: { duration: 0.15 },
        }}
      >
        <CartaoDe id={id} alt={alt} />
        {colada && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 feixe rounded-xl"
          />
        )}
      </motion.div>
    </div>
  )
}
