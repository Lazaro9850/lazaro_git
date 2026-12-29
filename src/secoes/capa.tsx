import { useRef } from "react"
import { ArrowDownIcon, FileDownIcon } from "lucide-react"

import { Pacotinho } from "@/components/pacotinho"
import { Button, buttonVariants } from "@/components/ui/button"
import { PERFIL } from "@/dados"
import { cn } from "@/lib/utils"

export function Capa() {
  const ref = useRef<HTMLElement>(null)
  return (
    <section
      ref={ref}
      id="inicio"
      className="overflow-x-clip px-4 pt-10 pb-20 [--raio-x:50%] raios md:px-10 lg:[--raio-x:72%]"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <h1 className="titulo text-[clamp(4.25rem,10.5vw,9.500rem)] text-papel [text-shadow:0.045em_0.045em_0_#1d0f3a]">
            Lázaro Gabriel
          </h1>
          <p className="mt-6 max-w-[34ch] text-xl/snug font-semibold md:text-2xl/snug">
            {PERFIL.titulo}. Estagiário na MUPI Systems, estudante de Sistemas
            de Informação na Unimontes e técnico pela PROZ.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#carreira"
              className={cn(buttonVariants(), "h-12 px-5 text-base font-bold")}
            >
              Folhear o álbum
              <ArrowDownIcon />
            </a>
            <Button
              variant="outline"
              className="h-12 border-0 px-5 text-base font-bold"
              onClick={() => window.print()}
            >
              <FileDownIcon />
              Currículo em PDF
            </Button>
          </div>
        </div>
        <Pacotinho limites={ref} />
      </div>
    </section>
  )
}
