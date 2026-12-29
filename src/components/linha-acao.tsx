import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"

const TONS = {
  claro: {
    linha: "border-tinta",
    fundo: "bg-tinta",
    texto: "group-hover:text-papel",
    icone: "bg-tinta text-papel group-hover:bg-papel group-hover:text-tinta",
  },
  escuro: {
    linha: "border-papel/50",
    fundo: "bg-papel",
    texto: "group-hover:text-tinta",
    icone: "bg-papel text-royal group-hover:bg-royal group-hover:text-papel",
  },
}

/** Link em forma de linha, com um círculo que mostra para onde ele leva. A cor entra com o mouse. */
export function LinhaAcao({
  icone,
  tom = "claro",
  className,
  children,
  ...props
}: ComponentProps<"a"> & { icone: ReactNode; tom?: keyof typeof TONS }) {
  const cores = TONS[tom]
  return (
    <a
      className={cn(
        "group relative flex min-h-13 items-center justify-between gap-2 overflow-hidden border-b-2 py-1.5 text-[0.9375rem]/tight font-extrabold tracking-tight min-[22rem]:text-base/tight",
        cores.linha,
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100",
          cores.fundo
        )}
      />
      <span
        className={cn(
          "relative min-w-0 transition-[translate,color] duration-500 ease-out group-hover:translate-x-3",
          cores.texto
        )}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative grid size-7 shrink-0 place-items-center rounded-full transition-[translate,background-color,color] duration-500 ease-out group-hover:-translate-x-2 min-[22rem]:size-8 min-[24rem]:size-9 [&_svg]:size-5",
          cores.icone
        )}
      >
        {icone}
      </span>
    </a>
  )
}
