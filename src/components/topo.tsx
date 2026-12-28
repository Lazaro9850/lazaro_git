import { useEffect, useState } from "react"
import { MoonIcon, SunIcon } from "@phosphor-icons/react"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"

const SECOES = [
  { id: "projetos", nome: "Projetos" },
  { id: "sobre", nome: "Sobre" },
  { id: "contato", nome: "Contato" },
]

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
    <header className="sticky top-0 z-20 border-b bg-background">
      <div className="mx-auto flex h-18 max-w-[1320px] items-center justify-between gap-2 px-4 sm:px-8">
        <a
          href="#inicio"
          className="flex h-11 items-center titulo text-lg sm:text-xl"
        >
          Lázaro<span className="hidden sm:inline">&nbsp;Gabriel</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-3">
          <nav aria-label="Principal" className="flex">
            {SECOES.map(({ id, nome }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={atual === id ? "true" : undefined}
                className="flex h-11 items-center border-b-2 border-transparent px-2 text-sm font-medium hover:border-input aria-[current]:border-primary sm:px-3 sm:text-base"
              >
                {nome}
              </a>
            ))}
          </nav>
          <Button
            variant="tecla"
            size="icon-toque"
            aria-label="Alternar tema claro e escuro"
            onClick={() =>
              setTheme(
                document.documentElement.classList.contains("dark")
                  ? "light"
                  : "dark"
              )
            }
          >
            <MoonIcon className="dark:hidden" />
            <SunIcon className="hidden dark:block" />
          </Button>
        </div>
      </div>
    </header>
  )
}
