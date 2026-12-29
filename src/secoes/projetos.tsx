import { ArrowUpRightIcon } from "lucide-react"

import { Espaco } from "@/components/figurinha"
import { Pagina } from "@/components/pagina"
import { buttonVariants } from "@/components/ui/button"
import { PROJETOS } from "@/dados"
import { cn } from "@/lib/utils"

// Tamanhos e alturas diferentes, como numa página de álbum montada à mão.
const LUGARES = [
  { giro: -1.8, className: "lg:col-span-7" },
  { giro: 2.5, className: "lg:col-span-5 lg:mt-40" },
  { giro: 2, className: "lg:col-span-5 lg:mt-10" },
  { giro: -2, className: "lg:col-span-7 lg:mt-24" },
]

export function Projetos() {
  return (
    <Pagina
      id="projetos"
      titulo="Projetos"
      texto="Quatro figurinhas grandes. Todas com o código aberto no GitHub."
      className="bg-ceu"
    >
      <ul className="grid gap-x-14 gap-y-16 lg:grid-cols-12">
        {PROJETOS.map(
          ({ id, nome, descricao, destaque, tecnologias, links }, i) => (
            <li
              key={id}
              id={id}
              className={cn("scroll-mt-20", LUGARES[i].className)}
            >
              <Espaco
                id={id}
                alt={`Tela do projeto ${nome}`}
                giro={LUGARES[i].giro}
              />
              <h3 className="mt-9 titulo text-4xl md:text-5xl">{nome}</h3>
              <p className="mt-3 max-w-[46ch] text-lg/snug">
                {descricao} <strong className="font-bold">{destaque}.</strong>
              </p>
              <p className="mt-2 text-lg/snug">{tecnologias.join(", ")}</p>
              <div className="mt-5 flex gap-2">
                {links.map((link, n) => (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-label={`${link.nome} do projeto ${nome}`}
                    className={cn(
                      buttonVariants({
                        variant: n === 0 ? "default" : "outline",
                      }),
                      "h-11 px-4 text-base font-bold"
                    )}
                  >
                    {link.nome}
                    <ArrowUpRightIcon />
                  </a>
                ))}
              </div>
            </li>
          )
        )}
      </ul>
    </Pagina>
  )
}
