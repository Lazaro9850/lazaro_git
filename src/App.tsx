import { Contato } from "@/secoes/contato"
import { Curriculo } from "@/secoes/curriculo"
import { Inicio } from "@/secoes/inicio"
import { Linguagens } from "@/secoes/linguagens"
import { Projetos } from "@/secoes/projetos"
import { Topo } from "@/secoes/topo"
import { Trajetoria } from "@/secoes/trajetoria"

export default function App() {
  return (
    <>
      <div className="print:hidden">
        <a
          href="#trajetoria"
          className="fixed top-2 left-2 z-50 -translate-y-20 rounded-md bg-foreground px-4 py-3 text-background focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <Topo />
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <main>
            <Inicio />
            <Trajetoria />
            <Linguagens />
            <Projetos />
          </main>
          <Contato />
        </div>
      </div>
      <Curriculo />
    </>
  )
}
