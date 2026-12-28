import type { ReactNode } from "react"

import type { Cor } from "@/dados"
import { cn } from "@/lib/utils"

const FUNDO: Record<Cor, string> = {
  trabalho: "bg-trabalho",
  faculdade: "bg-faculdade",
  tecnico: "bg-tecnico",
  projetos: "bg-projetos",
}

/** Trecho vertical de uma linha do mapa, na via indicada (0 é a da esquerda). */
export function Linha({
  cor,
  via,
  className,
}: {
  cor: Cor
  via: number
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("absolute inset-y-0 w-(--linha)", FUNDO[cor], className)}
      style={{ left: `calc(var(--passo) * ${via})` }}
    />
  )
}

/** Parada: círculo sobre a linha. */
export function Parada({
  via,
  className,
}: {
  via: number
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute z-10 size-5 -translate-1/2 rounded-full border-4 border-foreground bg-background md:size-8 md:border-[6px]",
        className
      )}
      style={{ left: `calc(var(--passo) * ${via} + var(--linha) / 2)` }}
    />
  )
}

/** Seção cortada pela linha amarela, a dos projetos. */
export function Secao({
  id,
  titulo,
  children,
}: {
  id: string
  titulo: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`titulo-${id}`}
      className="relative py-16 vias md:py-24"
    >
      <Linha cor="projetos" via={0} />
      <h2 id={`titulo-${id}`} className="text-4xl titulo md:text-6xl">
        {titulo}
      </h2>
      {children}
    </section>
  )
}
