import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { SpeakerHighIcon, SpeakerXIcon } from "@phosphor-icons/react"

import { Tela } from "@/components/aparelho"
import { Faixa, TextoProjeto } from "@/components/projeto"
import { Button } from "@/components/ui/button"

const ATRASO = 0.35 // tempo que o pulso leva para atravessar o cabo

const MEDIDAS = [
  ["Tablet", "Android 4.1 e 390 MB de RAM"],
  ["Uso de CPU no PC", "cerca de 0,01%"],
  ["Uso de memória no PC", "cerca de 70 MB"],
]

/** Um toque no tablet percorre o cabo e muda o volume do PC. */
function Simulador() {
  const [volume, setVolume] = useState(40)
  const [mudo, setMudo] = useState(false)
  const [toques, setToques] = useState(0)
  const parado = useReducedMotion()

  function tocar(acao: () => void) {
    setToques((n) => n + 1)
    acao()
  }
  function mudar(passo: number) {
    setMudo(false)
    setVolume((v) => Math.min(100, Math.max(0, v + passo)))
  }

  const nivel = mudo ? 0 : volume
  const demora = parado ? 0 : ATRASO

  return (
    <div className="grid items-center md:grid-cols-[minmax(0,1fr)_minmax(80px,0.5fr)_minmax(0,1.25fr)]">
      <div>
        <p className="mb-3 font-medium">No tablet</p>
        <Tela className="grid grid-cols-3 gap-2 p-3">
          <Button
            variant="secondary"
            className="h-24 flex-col text-sm sm:text-base"
            onClick={() => tocar(() => mudar(-10))}
          >
            <span aria-hidden="true" className="text-2xl leading-none">
              −
            </span>
            <span className="sr-only">Diminuir</span> Volume
          </Button>
          <Button
            variant="secondary"
            className="h-24 flex-col text-sm sm:text-base"
            onClick={() => tocar(() => mudar(10))}
          >
            <span aria-hidden="true" className="text-2xl leading-none">
              +
            </span>
            <span className="sr-only">Aumentar</span> Volume
          </Button>
          <Button
            variant="secondary"
            aria-pressed={mudo}
            className="h-24 flex-col text-sm aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:text-base"
            onClick={() => tocar(() => setMudo((m) => !m))}
          >
            <SpeakerXIcon className="size-6" />
            Mudo
          </Button>
        </Tela>
      </div>

      {/* Cabo: vertical no celular, horizontal no computador */}
      <div
        aria-hidden="true"
        className="relative mx-auto h-16 w-2 bg-[var(--moldura)] md:mt-9 md:h-2 md:w-full"
      >
        {toques > 0 && !parado && (
          <div key={toques} className="absolute inset-0">
            <motion.span
              className="absolute left-1/2 size-4 -translate-1/2 rounded-full bg-primary md:hidden"
              initial={{ top: "0%" }}
              animate={{ top: "100%", opacity: [1, 1, 0] }}
              transition={{ duration: ATRASO, ease: "linear" }}
            />
            <motion.span
              className="absolute top-1/2 hidden size-4 -translate-1/2 rounded-full bg-primary md:block"
              initial={{ left: "0%" }}
              animate={{ left: "100%", opacity: [1, 1, 0] }}
              transition={{ duration: ATRASO, ease: "linear" }}
            />
          </div>
        )}
      </div>

      <div>
        <p className="mb-3 font-medium">No PC</p>
        <Tela className="flex h-[136px] items-center gap-4 px-5 sm:px-7">
          {mudo ? (
            <SpeakerXIcon className="size-8 shrink-0" />
          ) : (
            <SpeakerHighIcon className="size-8 shrink-0" />
          )}
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full origin-left bg-primary"
              initial={false}
              animate={{ scaleX: nivel / 100 }}
              transition={{ delay: demora, duration: parado ? 0 : 0.2 }}
            />
          </div>
          <span className="w-[3ch] text-right text-3xl font-bold tabular-nums">
            {nivel}
          </span>
          <span role="status" className="sr-only">
            {mudo ? "PC sem som" : `Volume do PC em ${volume}`}
          </span>
        </Tela>
      </div>
    </div>
  )
}

export function DeskDeck() {
  return (
    <section className="border-y bg-secondary dark:bg-[#232726]">
      <Faixa>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <TextoProjeto
            titulo="DeskDeck"
            tecnologias="Python, Java, Android, PowerShell"
            links={[
              {
                nome: "Ver o código",
                href: "https://github.com/Lazaro9850/Deskdeck",
              },
            ]}
          >
            <p>
              Um tablet Android antigo vira painel de mesa para o PC, com
              assistente de voz em português. A conversa entre os dois passa só
              pelo cabo USB, sem nuvem e sem root.
            </p>
          </TextoProjeto>
          <dl className="self-end">
            {MEDIDAS.map(([nome, valor]) => (
              <div key={nome} className="border-t border-input py-4">
                <dt className="text-muted-foreground">{nome}</dt>
                <dd className="mt-0.5 text-xl font-semibold">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-16">
          <h3 className="mb-6 text-xl font-semibold">
            Toque no volume e acompanhe o cabo.
          </h3>
          <Simulador />
        </div>
      </Faixa>
    </section>
  )
}
