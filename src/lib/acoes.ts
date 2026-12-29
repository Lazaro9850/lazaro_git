import { toast } from "@/components/ui/toast"
import { PERFIL } from "@/dados"

export async function copiarEmail() {
  try {
    await navigator.clipboard.writeText(PERFIL.email)
    toast.add({ type: "success", title: "E-mail copiado" })
  } catch {
    toast.add({
      type: "error",
      title: "Não foi possível copiar",
      description: `Selecione o endereço: ${PERFIL.email}`,
    })
  }
}
