import { ArrowUpRightIcon, CopyIcon, FileDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PERFIL } from "@/dados"
import { copiarEmail } from "@/lib/acoes"

const LINKS = [
  {
    nome: "WhatsApp",
    href: `${PERFIL.whatsapp}?text=${encodeURIComponent("Olá, Lázaro! Vi seu portfólio e quero conversar.")}`,
  },
  { nome: "LinkedIn", href: PERFIL.linkedin },
  { nome: "GitHub", href: PERFIL.github },
]

export function Contato() {
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="relative z-10 flex min-h-svh flex-col justify-between gap-16 bg-vermelho px-[4vw] pt-28 pb-8 text-tinta md:px-[3vw] md:pt-32"
    >
      <h2
        id="titulo-contato"
        className="text-[clamp(3.75rem,17vw,20rem)]/[0.82] manchete"
      >
        Vamos <br />
        conversar?
      </h2>
      <div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={`mailto:${PERFIL.email}`}
            className="text-[clamp(1.2rem,3.2vw,3.5rem)] font-extrabold tracking-tight underline decoration-[0.08em] underline-offset-[0.18em] hover:decoration-papel"
          >
            {PERFIL.email}
          </a>
          <Button
            className="h-11 px-4 text-base font-bold"
            onClick={copiarEmail}
          >
            <CopyIcon />
            Copiar
          </Button>
        </div>
        <ul className="mt-10 grid border-t-2 border-tinta sm:grid-cols-4 sm:gap-6 sm:border-t-0">
          {LINKS.map(({ nome, href }) => (
            <li key={nome}>
              <a
                href={href}
                className="flex h-16 items-center justify-between border-b-2 border-tinta text-xl font-bold hover:border-papel sm:border-t-2 sm:border-b-0"
              >
                {nome}
                <ArrowUpRightIcon aria-hidden="true" className="size-5" />
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex h-16 w-full items-center justify-between border-b-2 border-tinta text-xl font-bold hover:border-papel sm:border-t-2 sm:border-b-0"
            >
              Currículo em PDF
              <FileDownIcon aria-hidden="true" className="size-5" />
            </button>
          </li>
        </ul>
      </div>
    </section>
  )
}
