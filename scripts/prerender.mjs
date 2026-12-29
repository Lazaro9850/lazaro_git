// Grava o conteúdo no HTML: buscadores e quem está sem JavaScript também leem o site.
import { readFile, rm, writeFile } from "node:fs/promises"

const { gerar } = await import("../dist-ssr/servidor.js")
const pagina = new URL("../dist/index.html", import.meta.url)
const vazio = '<div id="root"></div>'
const html = await readFile(pagina, "utf8")
if (!html.includes(vazio)) throw new Error("index.html sem a raiz do site")
// O servidor escreve caminhos a partir da raiz; o site fica em uma subpasta.
const conteudo = gerar().replaceAll(/(src|href)="\/(?!\/)/g, '$1="./')
await writeFile(pagina, html.replace(vazio, () => `<div id="root">${conteudo}</div>`))
await rm(new URL("../dist-ssr", import.meta.url), { recursive: true })
