import { Topo } from "@/components/topo"
import { Capa } from "@/secoes/capa"
import { Carreira } from "@/secoes/carreira"
import { Curriculo } from "@/secoes/curriculo"
import { Escalacao } from "@/secoes/escalacao"
import { FaltaVoce } from "@/secoes/falta-voce"
import { Projetos } from "@/secoes/projetos"

export default function App() {
  return (
    <>
      <div className="print:hidden">
        <a
          href="#carreira"
          className="fixed top-2 left-2 z-50 -translate-y-20 rounded-md bg-lima px-4 py-3 font-semibold focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <Topo />
        <main>
          <Capa />
          <Carreira />
          <Escalacao />
          <Projetos />
          <FaltaVoce />
        </main>
      </div>
      <Curriculo />
    </>
  )
}
