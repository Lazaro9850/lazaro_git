import { Menu } from "@/components/menu"
import { PERFIL, SECOES } from "@/dados"

/** No celular, uma barra fixa que não cobre o conteúdo; no computador, uma caixa no canto. */
export function Topo() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between bg-tinta pr-1 pl-[4vw] text-papel lg:inset-x-auto lg:top-4 lg:right-4 lg:h-auto lg:rounded-xl lg:p-1 lg:ring-1 lg:ring-papel/20">
      <a href="#inicio" className="py-3 text-lg font-bold lg:hidden">
        {PERFIL.nome}
      </a>
      <nav aria-label="Principal" className="hidden lg:flex">
        {SECOES.map(({ id, nome }) => (
          <a
            key={id}
            href={`#${id}`}
            className="rounded-lg px-3 py-2 font-semibold hover:bg-papel/15"
          >
            {nome}
          </a>
        ))}
      </nav>
      <Menu />
    </header>
  )
}
