import {
  ArrowUpRightIcon,
  CopyIcon,
  FileDownIcon,
  MessageCircleIcon,
} from "lucide-react"

import { LinkBotao } from "@/components/link-botao"
import { Button } from "@/components/ui/button"
import { PERFIL } from "@/dados"
import { copiarEmail } from "@/lib/acoes"

const GRANDE = "h-14 w-full px-5 text-lg font-bold sm:w-auto [&_svg]:size-5!"
const LINHA =
  "text-[clamp(1.2rem,2.6vw,2.75rem)]/tight font-extrabold tracking-tight underline decoration-[0.08em] underline-offset-[0.18em] hover:decoration-papel"

export function Contato() {
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="relative z-10 flex min-h-svh flex-col justify-center gap-12 bg-celeste px-[4vw] pt-24 pb-8 text-tinta md:px-[3vw] lg:justify-between lg:gap-10"
    >
      <h2
        id="titulo-contato"
        className="text-[clamp(3.25rem,min(17vw,28svh),20rem)]/[0.82] manchete"
      >
        Vamos <br />
        conversar?
      </h2>
      <div>
        <div className="flex flex-wrap gap-3">
          <LinkBotao href={PERFIL.whatsapp} className={GRANDE}>
            <MessageCircleIcon />
            Falar pelo WhatsApp
          </LinkBotao>
          <LinkBotao
            href={PERFIL.curriculo}
            download
            variant="outline"
            className={`${GRANDE} border-2 border-tinta bg-transparent hover:bg-papel`}
          >
            <FileDownIcon />
            Baixar currículo em PDF
          </LinkBotao>
        </div>
        <a
          href={`tel:+55${PERFIL.telefone.replace(/\D/g, "")}`}
          className={`${LINHA} mt-8 inline-block`}
        >
          {PERFIL.telefone}
        </a>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a href={`mailto:${PERFIL.email}`} className={LINHA}>
            {PERFIL.email}
          </a>
          <Button
            variant="outline"
            className="h-11 border-2 border-tinta bg-transparent px-4 text-base font-bold hover:bg-papel"
            onClick={copiarEmail}
          >
            <CopyIcon />
            Copiar e-mail
          </Button>
        </div>
        <ul className="mt-6 flex gap-8 border-t-2 border-tinta pt-3">
          {[
            { nome: "LinkedIn", href: PERFIL.linkedin },
            { nome: "GitHub", href: PERFIL.github },
          ].map(({ nome, href }) => (
            <li key={nome}>
              <a
                href={href}
                className="flex min-h-11 items-center gap-1.5 text-lg font-bold underline-offset-4 hover:underline"
              >
                {nome}
                <ArrowUpRightIcon aria-hidden="true" className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
