import { Topo } from "@/components/topo"
import { Abertura } from "@/secoes/abertura"
import { Contato } from "@/secoes/contato"
import { Curriculo } from "@/secoes/curriculo"
import { Projetos } from "@/secoes/projetos"

export default function App() {
  return (
    <>
      <div id="site" className="print:hidden">
        <a
          href="#projetos"
          className="fixed top-2 left-2 z-50 -translate-y-20 rounded-md bg-tinta px-4 py-3 font-semibold text-papel focus:translate-y-0"
        >
          Pular para os projetos
        </a>
        <Topo />
        <main>
          <Abertura />
          <Projetos />
          <Contato />
        </main>
      </div>
      <Curriculo />
    </>
  )
}
