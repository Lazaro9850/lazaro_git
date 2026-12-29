import { toast } from "@/components/ui/toast"
import { PERFIL } from "@/dados"

async function copiar(nome: string, texto: string) {
  try {
    await navigator.clipboard.writeText(texto)
    toast.add({ type: "success", title: `${nome} copiado` })
  } catch {
    toast.add({
      type: "error",
      title: "Não foi possível copiar",
      description: `Selecione o texto: ${texto}`,
    })
  }
}

export const copiarEmail = () => copiar("E-mail", PERFIL.email)
export const copiarTelefone = () => copiar("Telefone", PERFIL.telefone)
