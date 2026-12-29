import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/** Uma página do álbum: cor de fundo inteira e emenda serrilhada. */
export function Pagina({
  id,
  titulo,
  texto,
  className,
  children,
}: {
  id: string
  titulo: string
  texto: string
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={cn(
        "serrilha overflow-x-clip px-4 pt-20 pb-28 md:px-10 md:pt-28 md:pb-36",
        className
      )}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid items-end gap-x-10 gap-y-4 md:mb-16 md:grid-cols-[auto_minmax(0,26rem)] md:justify-between">
          <h2
            id={`${id}-titulo`}
            className="titulo text-6xl md:text-8xl lg:text-9xl"
          >
            {titulo}
          </h2>
          <p className="text-lg/snug font-medium md:pb-2 md:text-xl/snug">
            {texto}
          </p>
        </div>
        {children}
      </div>
    </section>
  )
}
