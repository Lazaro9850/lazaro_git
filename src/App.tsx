import { Beecrowd } from "@/components/beecrowd"
import { Contato } from "@/components/contato"
import { DeskDeck } from "@/components/deskdeck"
import { Inicio } from "@/components/inicio"
import { Salarios } from "@/components/salarios"
import { Sobre } from "@/components/sobre"
import { SystemMsg } from "@/components/system-msg"
import { Topo } from "@/components/topo"

export default function App() {
  return (
    <div className="overflow-x-clip">
      <a
        href="#projetos"
        className="fixed top-2 left-2 z-50 -translate-y-20 rounded-md bg-foreground px-4 py-3 text-background focus:translate-y-0"
      >
        Pular para os projetos
      </a>
      <Topo />
      <main>
        <Inicio />
        <div id="projetos">
          <DeskDeck />
          <Salarios />
          <SystemMsg />
          <Beecrowd />
        </div>
        <Sobre />
      </main>
      <Contato />
    </div>
  )
}
