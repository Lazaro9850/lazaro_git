import type { ReactNode } from "react"
import { ArrowUpRightIcon } from "@phosphor-icons/react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Link = { nome: string; href: string }

type TextoProps = {
  titulo: string
  tecnologias: string
  links: Link[]
  children: ReactNode
  className?: string
}

/** Nome, explicação, tecnologias e links: igual em todos os projetos. */
export function TextoProjeto({
  titulo,
  tecnologias,
  links,
  children,
  className,
}: TextoProps) {
  return (
    <div className={className}>
      <h2 className="titulo text-[clamp(2rem,3.6vw,3.25rem)]">{titulo}</h2>
      <div className="mt-5 grid max-w-[54ch] gap-4 text-lg/relaxed text-muted-foreground">
        {children}
      </div>
      <p className="mt-5 font-medium">{tecnologias}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {links.map(({ nome, href }) => (
          <a
            key={href}
            href={href}
            className={cn(
              buttonVariants({ variant: "tecla", size: "toque" }),
              "text-base"
            )}
          >
            {nome}
            <ArrowUpRightIcon />
          </a>
        ))}
      </div>
    </div>
  )
}

type FaixaProps = { children: ReactNode; className?: string }

/** Centraliza o conteúdo e dá o mesmo respiro a todas as seções. */
export function Faixa({ children, className }: FaixaProps) {
  return (
    <div
      className={cn(
        "mx-auto max-w-[1320px] px-4 py-20 sm:px-8 lg:py-28",
        className
      )}
    >
      {children}
    </div>
  )
}
