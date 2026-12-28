import { CopyIcon } from "@phosphor-icons/react"

import { Faixa } from "@/components/projeto"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const EMAIL = "lazaropessoal9850@gmail.com"
const LINKS = [
  [
    "WhatsApp",
    "https://wa.me/553898504294?text=Ol%C3%A1%2C%20vim%20do%20seu%20site!",
  ],
  ["LinkedIn", "https://www.linkedin.com/in/l%C3%A1zaro-cardoso-8513a1369/"],
  ["GitHub", "https://github.com/Lazaro9850"],
]

async function copiar() {
  try {
    await navigator.clipboard.writeText(EMAIL)
    toast.add({ type: "success", title: "E-mail copiado" })
  } catch {
    toast.add({
      type: "error",
      title: "Não foi possível copiar",
      description: `Selecione o endereço: ${EMAIL}`,
    })
  }
}

export function Contato() {
  return (
    <footer
      id="contato"
      className="bg-primary text-primary-foreground [--ring:#1b1d1c]"
    >
      <Faixa>
        <h2 className="max-w-[14ch] titulo text-[clamp(2.5rem,6.5vw,5.5rem)]">
          Tem uma vaga? Me escreva.
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
          <a
            href={`mailto:${EMAIL}`}
            className="flex min-h-11 items-center text-[clamp(1.1rem,2.6vw,1.9rem)] font-semibold wrap-anywhere underline decoration-2 underline-offset-[6px] hover:decoration-4"
          >
            {EMAIL}
          </a>
          <Button
            size="toque"
            className="bg-[#1b1d1c] text-base text-white hover:bg-[#1b1d1c]/85"
            onClick={copiar}
          >
            <CopyIcon />
            Copiar e-mail
          </Button>
        </div>
        <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t-2 border-[#1b1d1c] pt-5">
          {LINKS.map(([nome, href]) => (
            <li key={nome}>
              <a
                href={href}
                className="flex h-11 items-center text-lg font-medium underline-offset-4 hover:underline"
              >
                {nome}
              </a>
            </li>
          ))}
        </ul>
      </Faixa>
    </footer>
  )
}
