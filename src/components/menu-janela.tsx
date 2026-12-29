import {
  BriefcaseIcon,
  CodeIcon,
  CopyIcon,
  FileDownIcon,
  FolderIcon,
  GitBranchIcon,
  HouseIcon,
  MailIcon,
  MessageCircleIcon,
  UserIcon,
  XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  MENSAGEM,
  whatsapp,
  PERFIL,
  PROJETOS,
  SECOES,
  TECNOLOGIAS,
} from "@/dados"
import { copiarEmail } from "@/lib/acoes"

const ICONES = {
  inicio: HouseIcon,
  carreira: BriefcaseIcon,
  tecnologias: CodeIcon,
  projetos: FolderIcon,
  contato: MailIcon,
}

/** Outros jeitos de procurar a mesma coisa. */
const APELIDOS: Partial<Record<keyof typeof ICONES, string[]>> = {
  inicio: ["inicio", "topo", "voltar"],
  carreira: ["estágio", "estagio", "faculdade", "trabalho"],
  tecnologias: Object.values(TECNOLOGIAS).flat(),
}

const ITEM = "min-h-11 text-base"

export default function MenuJanela({
  aberto,
  mudar,
}: {
  aberto: boolean
  mudar: (aberto: boolean) => void
}) {
  function executar(acao: () => void) {
    mudar(false)
    // Espera o menu fechar e devolver a rolagem para a página.
    setTimeout(acao, 150)
  }
  const irPara = (id: string) =>
    executar(() => {
      // Repetir a mesma seção não muda o endereço, então rola direto.
      document.getElementById(id)?.scrollIntoView()
      history.replaceState(null, "", `#${id}`)
    })
  const abrir = (href: string) => executar(() => window.location.assign(href))

  return (
    <CommandDialog
      open={aberto}
      onOpenChange={mudar}
      title="Menu"
      description="Vá para uma parte da página ou escolha uma ação"
      className="top-16 lg:top-24 baixa:top-2"
    >
      <Command>
        <CommandInput placeholder="Procurar na página" className="text-base" />
        <CommandList className="max-h-[min(34rem,calc(100svh-13rem))] baixa:max-h-[calc(100svh-8rem)]">
          <CommandEmpty className="text-base">Nada encontrado.</CommandEmpty>
          <CommandGroup heading="Ir para">
            {SECOES.map(({ id, nome }) => {
              const Icone = ICONES[id]
              return (
                <CommandItem
                  key={id}
                  keywords={APELIDOS[id]}
                  className={ITEM}
                  onSelect={() => irPara(id)}
                >
                  <Icone />
                  {nome}
                </CommandItem>
              )
            })}
          </CommandGroup>
          <CommandGroup heading="Falar comigo">
            <CommandItem
              keywords={["zap", "telefone", "mensagem"]}
              className={ITEM}
              onSelect={() => abrir(whatsapp(MENSAGEM))}
            >
              <MessageCircleIcon />
              WhatsApp
            </CommandItem>
            <CommandItem
              keywords={["email"]}
              className={ITEM}
              onSelect={() => executar(copiarEmail)}
            >
              <CopyIcon />
              Copiar e-mail
            </CommandItem>
            <CommandItem
              className={ITEM}
              onSelect={() => abrir(PERFIL.linkedin)}
            >
              <UserIcon />
              LinkedIn
            </CommandItem>
            <CommandItem className={ITEM} onSelect={() => abrir(PERFIL.github)}>
              <GitBranchIcon />
              GitHub
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Currículo">
            <CommandItem
              keywords={["curriculo", "cv"]}
              className={ITEM}
              onSelect={() =>
                executar(() => document.getElementById("baixar")?.click())
              }
            >
              <FileDownIcon />
              Baixar currículo em PDF
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Projetos">
            {PROJETOS.map(({ id, nome, tecnologias }) => (
              <CommandItem
                key={id}
                value={nome}
                // Procurar por uma tecnologia também encontra o projeto.
                keywords={tecnologias}
                className={ITEM}
                onSelect={() => irPara(id)}
              >
                <FolderIcon />
                {nome}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
        <Button
          variant="secondary"
          className="m-1 h-11 text-base font-bold"
          onClick={() => mudar(false)}
        >
          <XIcon />
          Fechar
        </Button>
      </Command>
    </CommandDialog>
  )
}
