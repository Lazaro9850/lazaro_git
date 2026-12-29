import { lazy, Suspense, useEffect, useState } from "react"
import { MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

// Só é baixado quando alguém abre o menu.
const carregar = () => import("@/components/menu-janela")
const Janela = lazy(carregar)

/** Botão do menu, que também abre com Ctrl+K. */
export function Menu() {
  const [aberto, setAberto] = useState(false)
  const [usado, setUsado] = useState(false)

  useEffect(() => {
    const aoTeclar = (evento: KeyboardEvent) => {
      if (
        evento.key.toLowerCase() === "k" &&
        (evento.ctrlKey || evento.metaKey)
      ) {
        evento.preventDefault()
        setUsado(true)
        setAberto((atual) => !atual)
      }
    }
    window.addEventListener("keydown", aoTeclar)
    return () => window.removeEventListener("keydown", aoTeclar)
  }, [])

  return (
    <>
      <Button
        variant="ghost"
        aria-haspopup="dialog"
        className="h-12 gap-2 px-3 text-lg font-bold text-papel hover:bg-papel/15 hover:text-papel lg:h-10 lg:text-base"
        onPointerEnter={carregar}
        onFocus={carregar}
        onClick={() => {
          setUsado(true)
          setAberto(true)
        }}
      >
        <MenuIcon className="size-5" />
        Menu
      </Button>
      {usado && (
        <Suspense>
          <Janela aberto={aberto} mudar={setAberto} />
        </Suspense>
      )}
    </>
  )
}
