import { useState } from "react"

import { Tecla, Teclas, Tela } from "@/components/aparelho"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import apps from "@/img/deskdeck-apps.webp"
import jarvis from "@/img/deskdeck-jarvis.webp"
import painel from "@/img/deskdeck-painel.webp"
import processos from "@/img/deskdeck-processos.webp"

// Na ordem das abas que aparecem dentro da própria imagem.
const TELAS = [
  {
    id: "apps",
    nome: "Apps",
    imagem: apps,
    legenda:
      "Os apps da barra de tarefas do PC. Um toque no tablet abre no computador.",
  },
  {
    id: "painel",
    nome: "Painel",
    imagem: painel,
    legenda:
      "CPU, GPU, memória e rede em tempo real, com controles de música e volume.",
  },
  {
    id: "processos",
    nome: "Processos",
    imagem: processos,
    legenda:
      "Os programas que mais pesam no PC, como no Gerenciador de Tarefas.",
  },
  {
    id: "jarvis",
    nome: "Jarvis",
    imagem: jarvis,
    legenda:
      "Assistente de voz em português. Bata 5 palmas e peça para abrir um app.",
  },
]

export function Inicio() {
  const [tela, setTela] = useState("painel")
  return (
    <section
      id="inicio"
      className="mx-auto grid max-w-[1320px] items-center gap-10 overflow-x-clip px-4 pt-10 pb-20 sm:px-8 lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:overflow-x-visible lg:py-12"
    >
      <div>
        <h1 className="titulo text-[clamp(2.5rem,5.2vw,4.75rem)]">
          Faço um tablet de 2012 controlar um PC.
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg/relaxed text-muted-foreground">
          Sou o Lázaro, desenvolvedor Python e Java. Estudo Desenvolvimento de
          Sistemas e procuro uma vaga como júnior.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contato"
            className={cn(
              buttonVariants({ variant: "acao" }),
              "h-12 px-6 text-base"
            )}
          >
            Falar comigo
          </a>
          <a
            href="#projetos"
            className={cn(
              buttonVariants({ variant: "tecla" }),
              "h-12 px-6 text-base"
            )}
          >
            Ver projetos
          </a>
        </div>
      </div>

      <Tabs
        value={tela}
        onValueChange={(valor) => setTela(String(valor))}
        className="gap-5 lg:-mr-[max(5rem,calc((100vw-1320px)/2+5rem))]"
      >
        <Tela className="rounded-[1.4rem] border-[10px] shadow-[0_10px_0_var(--borda-tecla)] sm:border-[20px]">
          {TELAS.map(({ id, nome, imagem }) => (
            <TabsContent key={id} value={id} keepMounted className="relative">
              <img
                src={imagem}
                width={800}
                height={480}
                alt={`Tela ${nome} do DeskDeck`}
                fetchPriority={id === "painel" ? "high" : "low"}
                className="block h-auto w-full"
              />
              {/* As abas desenhadas na imagem também respondem ao toque. */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-[25.8%] grid h-[9%] w-[48.6%] grid-cols-4"
              >
                {TELAS.map((alvo) => (
                  <span
                    key={alvo.id}
                    className="cursor-pointer"
                    onClick={() => setTela(alvo.id)}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tela>
        <Teclas
          aria-label="Telas do DeskDeck"
          className="mt-1 grid grid-cols-2 sm:flex"
        >
          {TELAS.map(({ id, nome }) => (
            <Tecla key={id} value={id}>
              {nome}
            </Tecla>
          ))}
        </Teclas>
        <p
          aria-live="polite"
          className="min-h-[3em] max-w-[52ch] text-base/relaxed text-muted-foreground"
        >
          {TELAS.find(({ id }) => id === tela)?.legenda}
        </p>
      </Tabs>
    </section>
  )
}
