import { useId, useState, type FormEvent } from "react"
import { AnimatePresence, motion } from "motion/react"
import { CopyIcon, MailIcon, MessageCircleIcon } from "lucide-react"

import { Cartao } from "@/components/figurinha"
import { Pagina } from "@/components/pagina"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PERFIL } from "@/dados"
import { copiarEmail } from "@/lib/acoes"
import { VOCE, colar, useColadas } from "@/lib/album"
import { cn } from "@/lib/utils"

const CORES = [
  { nome: "Lima", valor: "#d6f24a" },
  { nome: "Tomate", valor: "#ff5436" },
  { nome: "Chiclete", valor: "#ffb8dc" },
  { nome: "Céu", valor: "#a9dcff" },
]

const PAPEIS = Array.from({ length: 36 }, (_, i) => ({
  x: Math.cos(i * 2.4) * (140 + ((i * 53) % 190)),
  y: Math.sin(i * 2.4) * (140 + ((i * 53) % 190)) - 60,
  giro: (i * 97) % 360,
  cor: CORES[i % CORES.length].valor,
}))

function Confete() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 z-10"
    >
      {PAPEIS.map(({ x, y, giro, cor }, i) => (
        <motion.span
          key={i}
          className="absolute h-4 w-2.5 rounded-[2px]"
          style={{ background: cor }}
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{
            x,
            y: [0, y, y + 180],
            rotate: giro * 3,
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        />
      ))}
    </div>
  )
}

function iniciais(nome: string) {
  const partes = nome.trim().split(/\s+/)
  return [partes[0], partes.length > 1 ? partes.at(-1)! : ""]
    .map((parte) => [...parte][0] ?? "")
    .join("")
    .toUpperCase()
}

export function FaltaVoce() {
  const [nome, setNome] = useState("")
  const [empresa, setEmpresa] = useState("")
  const [cor, setCor] = useState(CORES[0].valor)
  const [erro, setErro] = useState(false)
  const colada = useColadas().has(VOCE)
  const campoNome = useId()
  const campoEmpresa = useId()

  const quem = nome.trim()
  const apresentacao = quem
    ? `Oi, Lázaro! Aqui é ${quem}${empresa.trim() ? `, ${empresa.trim()}` : ""}. Vi seu álbum de figurinhas e quero conversar.`
    : "Oi, Lázaro! Vi seu álbum de figurinhas e quero conversar."
  const texto = encodeURIComponent(apresentacao)

  function enviar(evento: FormEvent) {
    evento.preventDefault()
    if (!quem) {
      setErro(true)
      document.getElementById(campoNome)?.focus()
      return
    }
    colar(VOCE)
  }

  return (
    <Pagina
      id="contato"
      titulo="Falta você"
      texto="Todo álbum tem uma figurinha difícil. A deste é a sua: faça, cole e me chame para conversar."
      className="bg-tinta pb-16 text-papel md:pb-20"
    >
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-24">
        <div className="relative mx-auto w-full max-w-80">
          <div
            aria-hidden="true"
            className="aspect-[5/7] rounded-xl border-2 border-dashed border-papel/60"
          />
          <motion.div
            className="absolute inset-0"
            initial={false}
            animate={
              colada
                ? { y: 0, scale: 1, rotate: -3 }
                : { y: -22, scale: 1.04, rotate: 6 }
            }
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <Cartao nome={quem || "Seu nome"} codigo="VC 1" especial>
              <div
                className="flex size-full items-center justify-center text-tinta transition-colors"
                style={{ background: cor }}
              >
                <div className="absolute inset-0 reticula" />
                <span
                  className={cn(
                    "relative font-titulo leading-none",
                    iniciais(nome).length > 1 ? "text-[42cqw]" : "text-[64cqw]"
                  )}
                >
                  {iniciais(nome) || "?"}
                </span>
                {empresa.trim() && (
                  <span className="absolute inset-x-0 bottom-[5cqw] truncate px-[5cqw] text-center text-[7cqw] font-bold">
                    {empresa}
                  </span>
                )}
              </div>
            </Cartao>
          </motion.div>
          <AnimatePresence>{colada && <Confete />}</AnimatePresence>
        </div>

        <div>
          <form onSubmit={enviar} noValidate className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={campoNome}
                  className="mb-2 block text-lg font-semibold"
                >
                  Seu nome
                </label>
                <Input
                  id={campoNome}
                  value={nome}
                  maxLength={24}
                  autoComplete="name"
                  aria-invalid={erro}
                  aria-describedby={erro ? `${campoNome}-erro` : undefined}
                  className="h-12 border-0 bg-papel px-4 text-lg text-tinta md:text-lg"
                  onChange={(evento) => {
                    setNome(evento.target.value)
                    setErro(false)
                  }}
                />
                {erro && (
                  <p
                    id={`${campoNome}-erro`}
                    className="mt-2 font-medium text-lima"
                  >
                    Escreva seu nome para fazer a figurinha.
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor={campoEmpresa}
                  className="mb-2 block text-lg font-semibold"
                >
                  Empresa (opcional)
                </label>
                <Input
                  id={campoEmpresa}
                  value={empresa}
                  maxLength={24}
                  autoComplete="organization"
                  className="h-12 border-0 bg-papel px-4 text-lg text-tinta md:text-lg"
                  onChange={(evento) => setEmpresa(evento.target.value)}
                />
              </div>
            </div>
            <fieldset>
              <legend className="mb-2 text-lg font-semibold">
                Cor do fundo
              </legend>
              <div className="flex gap-3">
                {CORES.map((opcao) => (
                  <label
                    key={opcao.valor}
                    className="size-11 cursor-pointer rounded-lg border-4 border-transparent outline-offset-2 has-checked:border-papel has-focus-visible:outline-3 has-focus-visible:outline-lima"
                    style={{
                      background: opcao.valor,
                      backgroundClip: "padding-box",
                    }}
                  >
                    <input
                      type="radio"
                      name="cor"
                      className="sr-only"
                      checked={cor === opcao.valor}
                      onChange={() => setCor(opcao.valor)}
                    />
                    <span className="sr-only">{opcao.nome}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {!colada && (
              <Button
                type="submit"
                className="h-13 justify-self-start bg-lima px-6 text-lg font-bold text-tinta hover:bg-lima/85"
              >
                Colar minha figurinha
              </Button>
            )}
          </form>
          <div role="status">
            {colada && (
              <p className="mt-8 titulo text-4xl text-lima md:text-5xl">
                Álbum completo!
              </p>
            )}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`${PERFIL.whatsapp}?text=${texto}`}
              className={cn(
                buttonVariants(),
                "h-12 px-5 text-base font-bold",
                colada
                  ? "bg-lima text-tinta hover:bg-lima/85"
                  : "bg-papel text-tinta hover:bg-papel/85"
              )}
            >
              <MessageCircleIcon />
              Chamar no WhatsApp
            </a>
            <a
              href={`mailto:${PERFIL.email}?subject=${encodeURIComponent("Vi seu portfólio")}&body=${texto}`}
              className={cn(
                buttonVariants(),
                "h-12 bg-papel px-5 text-base font-bold text-tinta hover:bg-papel/85"
              )}
            >
              <MailIcon />
              Mandar e-mail
            </a>
          </div>
        </div>
      </div>
      <footer className="mt-24 flex flex-wrap items-center gap-x-8 gap-y-2 border-t-2 border-papel/30 pt-6 text-lg font-semibold">
        <Button
          variant="ghost"
          className="-ml-3 h-11 px-3 text-lg font-semibold hover:bg-papel/15 hover:text-papel"
          onClick={copiarEmail}
        >
          <CopyIcon />
          <span className="truncate">{PERFIL.email}</span>
        </Button>
        <a
          href={PERFIL.linkedin}
          className="flex h-11 items-center underline-offset-4 hover:underline"
        >
          LinkedIn
        </a>
        <a
          href={PERFIL.github}
          className="flex h-11 items-center underline-offset-4 hover:underline"
        >
          GitHub
        </a>
      </footer>
    </Pagina>
  )
}
