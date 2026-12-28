import { ArrowUpRightIcon, CopyIcon } from "lucide-react"

import { Linha, Parada } from "@/components/linhas"
import { Button } from "@/components/ui/button"
import { PERFIL } from "@/dados"
import { copiarEmail } from "@/lib/acoes"

const LINKS = [
  { nome: "WhatsApp", href: PERFIL.whatsapp },
  { nome: "LinkedIn", href: PERFIL.linkedin },
  { nome: "GitHub", href: PERFIL.github },
]

/** Fim da linha amarela. */
export function Contato() {
  return (
    <footer
      id="contato"
      className="relative pt-12 pb-20 vias md:pt-16 md:pb-28"
    >
      <Linha cor="projetos" via={0} className="bottom-auto h-16 md:h-24" />
      <Parada via={0} className="top-16 md:top-24" />
      <h2 className="text-5xl titulo md:text-8xl">Vamos conversar</h2>
      <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
        <a
          href={`mailto:${PERFIL.email}`}
          className="flex min-h-11 items-center text-[clamp(1rem,3vw,1.75rem)] font-semibold wrap-anywhere underline decoration-projetos decoration-4 underline-offset-8 hover:decoration-foreground"
        >
          {PERFIL.email}
        </a>
        <Button
          variant="outline"
          className="h-11 px-4 text-base"
          onClick={copiarEmail}
        >
          <CopyIcon />
          Copiar
        </Button>
      </div>
      <ul className="mt-10 grid border-t sm:grid-cols-3 sm:gap-4 sm:border-t-0">
        {LINKS.map(({ nome, href }) => (
          <li key={nome}>
            <a
              href={href}
              className="flex h-16 items-center justify-between border-b text-lg font-semibold hover:border-foreground sm:border-t sm:border-b-0"
            >
              {nome}
              <ArrowUpRightIcon className="size-5 text-muted-foreground" />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
