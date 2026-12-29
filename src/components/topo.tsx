import { Menu, SECOES } from "@/components/menu"
import { PERFIL } from "@/dados"
import { FIGURINHAS, TOTAL, VOCE, useColadas } from "@/lib/album"
import { cn } from "@/lib/utils"

const ORDEM = [...FIGURINHAS.map(({ id }) => id), VOCE]

export function Topo() {
  const coladas = useColadas()
  return (
    <header className="sticky top-0 z-40 bg-tinta text-papel">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 md:px-10 xl:px-0">
        <a
          href="#inicio"
          className="flex h-11 items-center font-titulo text-xl"
        >
          {PERFIL.nome}
        </a>
        <nav aria-label="Principal" className="ml-auto hidden lg:flex">
          {SECOES.map(({ id, nome }) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-md px-3 py-2 font-semibold hover:bg-papel/15"
            >
              {nome}
            </a>
          ))}
        </nav>
        <p className="ml-auto flex items-center gap-2 font-semibold tabular-nums lg:ml-2">
          <span aria-hidden="true" className="hidden gap-0.5 md:flex">
            {ORDEM.map((id) => (
              <span
                key={id}
                className={cn(
                  "h-4 w-2.5 rounded-[2px] border border-papel/60 transition-colors duration-300",
                  coladas.has(id) && "border-lima bg-lima"
                )}
              />
            ))}
          </span>
          <span className="sr-only">Figurinhas coladas:</span>
          {coladas.size}/{TOTAL}
        </p>
        <Menu />
      </div>
    </header>
  )
}
