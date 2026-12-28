import { useEffect, useState } from "react"
import {
  BriefcaseIcon,
  CodeIcon,
  CopyIcon,
  FileDownIcon,
  FolderIcon,
  GitBranchIcon,
  MailIcon,
  SearchIcon,
  SunMoonIcon,
  UserIcon,
} from "lucide-react"

import { useTheme } from "@/components/theme-provider"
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
import { Kbd } from "@/components/ui/kbd"
import { PERFIL } from "@/dados"
import { alternarTema, copiarEmail } from "@/lib/acoes"

export const SECOES = [
  { id: "trajetoria", nome: "Trajetória", icone: BriefcaseIcon },
  { id: "linguagens", nome: "Linguagens", icone: CodeIcon },
  { id: "projetos", nome: "Projetos", icone: FolderIcon },
  { id: "contato", nome: "Contato", icone: MailIcon },
]

/** Menu de comandos: Ctrl+K no computador, e o menu de navegação no celular. */
export function Menu() {
  const [aberto, setAberto] = useState(false)
  const { setTheme } = useTheme()

  useEffect(() => {
    const aoTeclar = (evento: KeyboardEvent) => {
      if (
        evento.key.toLowerCase() === "k" &&
        (evento.ctrlKey || evento.metaKey)
      ) {
        evento.preventDefault()
        setAberto((atual) => !atual)
      }
    }
    window.addEventListener("keydown", aoTeclar)
    return () => window.removeEventListener("keydown", aoTeclar)
  }, [])

  function executar(acao: () => void) {
    setAberto(false)
    // Espera o menu fechar e devolver a rolagem para a página.
    setTimeout(acao, 150)
  }

  return (
    <>
      <Button
        variant="outline"
        className="h-11 gap-2 px-3 md:h-9"
        onClick={() => setAberto(true)}
      >
        <SearchIcon />
        <span className="md:hidden">Menu</span>
        <span className="hidden md:inline">Buscar</span>
        <Kbd className="hidden md:inline-flex">Ctrl K</Kbd>
      </Button>
      <CommandDialog
        open={aberto}
        onOpenChange={setAberto}
        title="Menu"
        description="Vá para uma seção ou escolha uma ação"
      >
        <Command>
          <CommandInput placeholder="Para onde quer ir?" />
          <CommandList className="max-h-96">
            <CommandEmpty>Nada encontrado.</CommandEmpty>
            <CommandGroup heading="Seções">
              {SECOES.map(({ id, nome, icone: Icone }) => (
                <CommandItem
                  key={id}
                  className="py-2.5"
                  onSelect={() => executar(() => (window.location.hash = id))}
                >
                  <Icone />
                  {nome}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Ações">
              <CommandItem
                className="py-2.5"
                onSelect={() => executar(() => window.print())}
              >
                <FileDownIcon />
                Salvar currículo em PDF
              </CommandItem>
              <CommandItem
                className="py-2.5"
                onSelect={() => executar(copiarEmail)}
              >
                <CopyIcon />
                Copiar e-mail
              </CommandItem>
              <CommandItem
                className="py-2.5"
                onSelect={() => executar(() => alternarTema(setTheme))}
              >
                <SunMoonIcon />
                Trocar tema claro e escuro
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Perfis">
              <CommandItem
                className="py-2.5"
                onSelect={() => window.location.assign(PERFIL.github)}
              >
                <GitBranchIcon />
                GitHub
              </CommandItem>
              <CommandItem
                className="py-2.5"
                onSelect={() => window.location.assign(PERFIL.linkedin)}
              >
                <UserIcon />
                LinkedIn
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
