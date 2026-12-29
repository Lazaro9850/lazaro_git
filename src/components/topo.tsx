import { Menu, SECOES } from "@/components/menu"

export function Topo() {
  return (
    <header className="fixed top-3 right-3 z-40 flex items-center rounded-xl bg-tinta p-1 text-papel ring-1 ring-papel/20 md:top-4 md:right-4">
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
