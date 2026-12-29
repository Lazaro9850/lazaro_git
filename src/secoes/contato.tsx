import { useId, useState, type ComponentProps } from "react"
import {
  ArrowUpRightIcon,
  CopyIcon,
  FileDownIcon,
  MailIcon,
  PhoneIcon,
  SendHorizontalIcon,
} from "lucide-react"

import { LinhaAcao } from "@/components/linha-acao"
import { MENSAGEM, PERFIL, whatsapp } from "@/dados"
import rosto from "@/img/rosto.webp"
import { copiarEmail, copiarTelefone } from "@/lib/acoes"
import { cn } from "@/lib/utils"

const ASSUNTOS = [
  {
    nome: "Tenho uma vaga",
    texto: "Olá, Lázaro! Vi seu portfólio e quero falar sobre uma vaga.",
  },
  {
    nome: "Tenho um projeto",
    texto: "Olá, Lázaro! Vi seu portfólio e quero falar sobre um projeto.",
  },
]

const LINHA =
  "sm:text-xl lg:min-h-[max(3.25rem,7.4svh)] lg:text-[clamp(1.125rem,1.5vw,1.875rem)]"

/** Conversa de verdade: o que a pessoa escreve aqui abre pronto no WhatsApp dela. */
function Conversa() {
  const [mensagem, setMensagem] = useState(MENSAGEM)
  const campo = useId()

  return (
    <div className="rounded-3xl bg-papel p-4 text-tinta sm:p-6 lg:p-[clamp(1.5rem,2vw,2.5rem)]">
      <div className="flex items-end gap-3">
        <img
          src={rosto}
          alt=""
          width={176}
          height={176}
          className="size-14 shrink-0 rounded-full lg:size-[clamp(3.5rem,4.5vw,5.5rem)]"
        />
        <p className="rounded-2xl rounded-bl-sm bg-pagina px-4 py-3 text-lg/snug font-medium lg:text-[clamp(1.125rem,1.3vw,1.5rem)]/snug">
          Oi! Sobre o que você quer falar?
        </p>
      </div>

      <div
        role="group"
        aria-label="Assunto"
        className="mt-4 flex flex-wrap justify-end gap-2"
      >
        {ASSUNTOS.map(({ nome, texto }) => (
          <button
            key={nome}
            type="button"
            aria-pressed={mensagem === texto}
            onClick={() => setMensagem(texto)}
            className={cn(
              "min-h-11 rounded-full border-2 border-royal px-4 text-base font-bold transition-colors duration-300",
              mensagem === texto
                ? "bg-royal text-papel"
                : "text-royal hover:bg-pagina"
            )}
          >
            {nome}
          </button>
        ))}
      </div>

      <label htmlFor={campo} className="mt-4 block text-base font-bold">
        Sua mensagem
      </label>
      <textarea
        id={campo}
        rows={3}
        value={mensagem}
        onChange={(evento) => setMensagem(evento.target.value)}
        className="mt-1.5 block w-full resize-none rounded-2xl rounded-br-sm border-2 border-tinta bg-papel px-4 py-3 text-lg/snug font-medium outline-offset-2 outline-royal focus-visible:outline-3 lg:text-[clamp(1.125rem,1.3vw,1.5rem)]/snug"
      />
      <a
        href={whatsapp(mensagem.trim() || MENSAGEM)}
        className="group mt-3 flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-royal px-3 text-base font-extrabold text-papel transition-colors duration-300 hover:bg-tinta min-[22rem]:text-lg"
      >
        Enviar pelo WhatsApp
        <SendHorizontalIcon
          aria-hidden="true"
          className="size-5 transition-transform duration-300 group-hover:translate-x-1.5"
        />
      </a>
      <p className="mt-2.5 text-center text-base/snug font-medium">
        Abre no seu WhatsApp. Você confere antes de mandar.
      </p>
    </div>
  )
}

/** Contato com um botão ao lado que copia o texto. */
function LinhaCopiar({
  nome,
  copiar,
  ...props
}: ComponentProps<typeof LinhaAcao> & { nome: string; copiar: () => void }) {
  return (
    <div className="flex items-stretch gap-1 sm:gap-2">
      <LinhaAcao
        tom="escuro"
        className={`${LINHA} min-w-0 flex-1`}
        {...props}
      />
      <button
        type="button"
        aria-label={nome}
        onClick={copiar}
        className="flex min-w-11 items-center justify-center gap-2 border-b-2 border-papel/50 px-2 text-base font-bold transition-colors duration-300 hover:bg-papel hover:text-tinta"
      >
        <CopyIcon aria-hidden="true" className="size-5" />
        <span className="hidden sm:inline">Copiar</span>
      </button>
    </div>
  )
}

export function Contato() {
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="relative z-10 grid min-h-svh content-center gap-x-[6vw] gap-y-8 bg-royal px-[4vw] pt-24 pb-10 text-papel md:px-[3vw] lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_auto] lg:gap-y-[max(2rem,5svh)]"
    >
      <h2
        id="titulo-contato"
        className="text-[clamp(3.5rem,min(19vw,26svh),9rem)] manchete lg:self-end lg:text-[min(12vw,20svh)]"
      >
        Fale <br />
        comigo
      </h2>
      <div className="lg:row-span-2 lg:self-center">
        <Conversa />
      </div>
      <div className="lg:self-start">
        <LinhaCopiar
          href={`tel:+55${PERFIL.telefone.replace(/\D/g, "")}`}
          icone={<PhoneIcon />}
          nome="Copiar telefone"
          copiar={copiarTelefone}
        >
          {PERFIL.telefone}
        </LinhaCopiar>
        <LinhaCopiar
          href={`mailto:${PERFIL.email}`}
          icone={<MailIcon />}
          nome="Copiar e-mail"
          copiar={copiarEmail}
        >
          {PERFIL.email.split("@")[0]}
          <wbr />@{PERFIL.email.split("@")[1]}
        </LinhaCopiar>
        <LinhaAcao
          tom="escuro"
          href={PERFIL.curriculo}
          download
          icone={<FileDownIcon />}
          className={LINHA}
        >
          Baixar currículo em PDF
        </LinhaAcao>
        <div className="grid grid-cols-2 gap-x-4">
          {[
            { nome: "LinkedIn", href: PERFIL.linkedin },
            { nome: "GitHub", href: PERFIL.github },
          ].map(({ nome, href }) => (
            <LinhaAcao
              key={nome}
              tom="escuro"
              href={href}
              icone={<ArrowUpRightIcon />}
              className={LINHA}
            >
              {nome}
            </LinhaAcao>
          ))}
        </div>
      </div>
    </section>
  )
}
