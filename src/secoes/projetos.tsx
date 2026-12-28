import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRightIcon } from "lucide-react"

import { Parada, Secao } from "@/components/linhas"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { FILTROS, PROJETOS } from "@/dados"
import { cn } from "@/lib/utils"

/** Um quadrado por problema resolvido: os preenchidos também foram feitos em Java. */
function Problemas() {
  return (
    <div className="flex aspect-[16/10] flex-col justify-center gap-4 p-5 sm:p-7">
      <div
        role="img"
        aria-label="64 problemas resolvidos em Python, 27 deles também em Java"
        className="grid grid-cols-16 gap-1 sm:gap-1.5"
      >
        {Array.from({ length: 64 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "aspect-square rounded-[3px] border-2 border-foreground",
              i < 27 && "bg-foreground"
            )}
          />
        ))}
      </div>
      <p aria-hidden="true" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-[3px] border-2 border-foreground bg-foreground" />
          Python e Java
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-[3px] border-2 border-foreground" />
          Só Python
        </span>
      </p>
    </div>
  )
}

export function Projetos() {
  const [filtro, setFiltro] = useState("Todos")
  const visiveis = PROJETOS.filter(
    ({ tecnologias }) => filtro === "Todos" || tecnologias.includes(filtro)
  )
  return (
    <Secao id="projetos" titulo="Projetos">
      <ToggleGroup
        aria-label="Filtrar projetos por tecnologia"
        variant="outline"
        spacing={1.5}
        className="mt-8 flex-wrap"
        value={[filtro]}
        onValueChange={([valor]) => setFiltro(valor ?? "Todos")}
      >
        {["Todos", ...FILTROS].map((nome) => (
          <ToggleGroupItem
            key={nome}
            value={nome}
            className="h-11 px-4 text-base aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background md:h-10"
          >
            {nome}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p role="status" className="sr-only">
        {visiveis.length} projetos
      </p>
      <ul className="mt-10 grid gap-12 md:gap-16">
        <AnimatePresence initial={false} mode="popLayout">
          {visiveis.map(
            ({ nome, descricao, destaque, tecnologias, imagem, links }) => (
              <motion.li
                key={nome}
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative grid items-center gap-6 lg:grid-cols-2 lg:gap-12"
              >
                {/* A lista começa depois das vias: volta até a linha amarela. */}
                <div className="absolute top-6 -left-[calc(var(--passo)*4+1.25rem)] md:-left-[calc(var(--passo)*4+3rem)]">
                  <Parada via={0} />
                </div>
                <div className="overflow-hidden rounded-xl border bg-muted">
                  {imagem ? (
                    <img
                      src={imagem}
                      alt={`Tela do projeto ${nome}`}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-left-top"
                    />
                  ) : (
                    <Problemas />
                  )}
                </div>
                <div>
                  <h3 className="text-3xl font-bold tracking-tight">{nome}</h3>
                  <p className="mt-3 max-w-[48ch] text-lg/relaxed text-muted-foreground">
                    {descricao}
                  </p>
                  <p className="mt-3 font-semibold">{destaque}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tecnologias.map((tecnologia) => (
                      <Badge
                        key={tecnologia}
                        variant="secondary"
                        className="h-7 px-2.5 text-sm"
                      >
                        {tecnologia}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-2">
                    {links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        aria-label={`${link.nome} do projeto ${nome}`}
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "h-11 px-4 text-base"
                        )}
                      >
                        {link.nome}
                        <ArrowUpRightIcon />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.li>
            )
          )}
        </AnimatePresence>
      </ul>
    </Secao>
  )
}
