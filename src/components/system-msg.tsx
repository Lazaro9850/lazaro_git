import { useEffect, useRef, useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { PaperPlaneRightIcon } from "@phosphor-icons/react"

import { Tela } from "@/components/aparelho"
import { Faixa, TextoProjeto } from "@/components/projeto"
import { Button } from "@/components/ui/button"

type Mensagem = { id: number; aba: number; texto: string }

const INICIAIS: Mensagem[] = [
  { id: 1, aba: 1, texto: "O que eu escrevo aqui..." },
  { id: 2, aba: 2, texto: "...aparece aqui na hora." },
]

type JanelaProps = {
  aba: number
  mensagens: Mensagem[]
  aoEnviar: (aba: number, texto: string) => void
}

function Janela({ aba, mensagens, aoEnviar }: JanelaProps) {
  const [texto, setTexto] = useState("")
  const lista = useRef<HTMLUListElement>(null)

  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight })
  }, [mensagens])

  function enviar(evento: FormEvent) {
    evento.preventDefault()
    if (!texto.trim()) return
    aoEnviar(aba, texto.trim())
    setTexto("")
  }

  return (
    <Tela className="flex h-[360px] flex-col">
      <h3 className="border-b px-4 py-3 font-semibold">Aba {aba}</h3>
      <ul
        ref={lista}
        tabIndex={0}
        aria-label={`Mensagens da aba ${aba}`}
        className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-4"
      >
        {mensagens.map((msg) => (
          <motion.li
            key={msg.id}
            initial={msg.id > INICIAIS.length ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className={
              "w-fit max-w-[85%] rounded-md px-3.5 py-2 wrap-anywhere first:mt-auto " +
              (msg.aba === aba
                ? "self-end bg-primary text-primary-foreground"
                : "bg-secondary")
            }
          >
            <span className="sr-only">Aba {msg.aba}: </span>
            {msg.texto}
          </motion.li>
        ))}
      </ul>
      <form onSubmit={enviar} className="flex gap-2 p-3 pt-0">
        <input
          value={texto}
          maxLength={100}
          autoComplete="off"
          aria-label={`Escrever na aba ${aba}`}
          placeholder="Escreva aqui"
          onChange={(evento) => setTexto(evento.target.value)}
          className="h-11 min-w-0 flex-1 rounded-md border bg-card px-3.5 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button
          type="submit"
          size="icon-toque"
          aria-label={`Enviar da aba ${aba}`}
        >
          <PaperPlaneRightIcon weight="fill" />
        </Button>
      </form>
    </Tela>
  )
}

export function SystemMsg() {
  const [mensagens, setMensagens] = useState(INICIAIS)

  function enviar(aba: number, texto: string) {
    setMensagens((atuais) => [
      ...atuais.slice(-19),
      { id: atuais[atuais.length - 1].id + 1, aba, texto },
    ])
  }

  return (
    <section className="border-t">
      <Faixa>
        <TextoProjeto
          titulo="Um chat sem servidor"
          tecnologias="React, TypeScript, Tailwind CSS, shadcn/ui"
          links={[
            {
              nome: "Abrir o System Msg",
              href: "https://lazaro9850.github.io/System_Msg/",
            },
            {
              nome: "Ver o código",
              href: "https://github.com/Lazaro9850/System_Msg",
            },
          ]}
        >
          <p>
            O System Msg dependia do servidor de um professor. O servidor saiu
            do ar, e eu reescrevi o chat para as abas do navegador conversarem
            direto entre si.
          </p>
        </TextoProjeto>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Janela aba={1} mensagens={mensagens} aoEnviar={enviar} />
          <Janela aba={2} mensagens={mensagens} aoEnviar={enviar} />
        </div>
        <p className="mt-4 text-muted-foreground">
          Esta é uma amostra. No projeto, cada janela é uma aba de verdade.
        </p>
      </Faixa>
    </section>
  )
}
