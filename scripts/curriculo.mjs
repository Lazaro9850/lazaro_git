// Imprime o currículo do site em public/. Precisa do Chrome ou do Edge e de `npm run build` antes.
import { execFile } from "node:child_process"
import { copyFileSync, existsSync, mkdtempSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { preview } from "vite"

const NOME = "curriculo-lazaro-gabriel.pdf"
const navegador = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find((caminho) => caminho && existsSync(caminho))
if (!navegador) throw new Error("Chrome não encontrado: informe o caminho em CHROME")

const servidor = await preview({ preview: { port: 4199 } })
const perfil = mkdtempSync(join(tmpdir(), "curriculo-"))
const destino = resolve("public", NOME)
// O navegador roda em outro processo, para o servidor continuar respondendo.
await new Promise((pronto, falhou) =>
  execFile(
    navegador,
    [
      "--headless=new",
      `--user-data-dir=${perfil}`,
      "--no-pdf-header-footer",
      "--virtual-time-budget=4000",
      `--print-to-pdf=${destino}`,
      "http://localhost:4199/",
    ],
    { timeout: 40000 },
    (erro) => (erro ? falhou(erro) : pronto())
  )
)
copyFileSync(destino, resolve("dist", NOME))
await servidor.close()
console.log("Currículo salvo em public/" + NOME)
process.exit(0)
