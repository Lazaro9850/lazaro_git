import { useEffect, useState } from "react"
import { MoonIcon, SunIcon } from "lucide-react"

import { Menu, SECOES } from "@/components/menu"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { PERFIL } from "@/dados"
import { alternarTema } from "@/lib/acoes"

/** Descobre qual seção está passando pelo meio da tela. */
function useSecaoAtual() {
  const [atual, setAtual] = useState("")
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { target, isIntersecting } of entradas) {
          if (isIntersecting) setAtual(target.id)
          else setAtual((id) => (id === target.id ? "" : id))
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    )
    for (const { id } of SECOES) {
      const secao = document.getElementById(id)
      if (secao) observador.observe(secao)
    }
    return () => observador.disconnect()
  }, [])
  return atual
}

export function Topo() {
  const atual = useSecaoAtual()
  const { setTheme } = useTheme()
  return (
    <header className="sticky top-0 z-30 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 md:px-8">
        <a
          href="#inicio"
          className="flex h-11 items-center text-lg font-extrabold tracking-tight"
        >
          {PERFIL.nome}
        </a>
        <nav aria-label="Principal" className="hidden md:flex">
          {SECOES.map(({ id, nome }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={atual === id ? "true" : undefined}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground aria-[current]:bg-muted aria-[current]:text-foreground"
            >
              {nome}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <Menu />
          <Button
            variant="ghost"
            size="icon"
            className="size-11 md:size-9"
            aria-label="Alternar tema claro e escuro"
            onClick={() => alternarTema(setTheme)}
          >
            <MoonIcon className="dark:hidden" />
            <SunIcon className="hidden dark:block" />
          </Button>
        </div>
      </div>
    </header>
  )
}
