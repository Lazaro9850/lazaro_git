import { Linha, Parada } from "@/components/linhas"
import { Badge } from "@/components/ui/badge"
import { TRAJETORIA } from "@/dados"

/** Cada linha para na sua etapa; a amarela segue até os projetos. */
export function Trajetoria() {
  return (
    <section
      id="trajetoria"
      aria-labelledby="titulo-trajetoria"
      className="relative"
    >
      <div className="relative pt-4 pb-10 vias md:pb-14">
        <Linha cor="projetos" via={0} />
        {TRAJETORIA.map(({ cor, via }) => (
          <Linha key={cor} cor={cor} via={via} />
        ))}
        <h2 id="titulo-trajetoria" className="text-4xl titulo md:text-6xl">
          Trajetória
        </h2>
      </div>
      <ol>
        {TRAJETORIA.map((etapa, indice) => (
          <li key={etapa.lugar} className="relative pb-14 vias md:pb-20">
            <Linha cor="projetos" via={0} />
            {TRAJETORIA.slice(indice + 1).map(({ cor, via }) => (
              <Linha key={cor} cor={cor} via={via} />
            ))}
            {/* A linha desta etapa termina na parada. */}
            <Linha
              cor={etapa.cor}
              via={etapa.via}
              className="bottom-auto h-5 md:h-6"
            />
            <Parada via={etapa.via} className="top-5 md:top-6" />
            <div className="grid gap-x-8 gap-y-2 md:grid-cols-[1fr_auto]">
              <div>
                <p className="text-muted-foreground">{etapa.tipo}</p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight text-balance md:text-4xl">
                  {etapa.titulo}
                </h3>
                <p className="mt-1.5 text-lg md:text-xl">{etapa.lugar}</p>
              </div>
              <Badge
                variant="outline"
                className="h-7 self-start px-3 text-sm md:mt-8"
              >
                {etapa.situacao}
              </Badge>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
