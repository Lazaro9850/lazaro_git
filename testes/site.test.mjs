// Confere a versão gerada em dist/. Rode depois de `npm run build`.
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { test } from "node:test"

const dist = new URL("../dist/", import.meta.url)
const html = readFileSync(new URL("index.html", dist), "utf8")

test("o HTML já vem com carreira, projetos e contato", () => {
  for (const texto of ["MUPI Systems", "Unimontes", "PROZ", "Salários", "System Msg", "DeskDeck", "Beecrowd", "Enviar pelo WhatsApp", "(38) 99850-4294"])
    assert.ok(html.includes(texto), `faltou ${texto}`)
})

test("todo link interno leva a uma seção que existe", () => {
  const links = [...html.matchAll(/href="#([^"]+)"/g)].map(([, id]) => id)
  assert.ok(links.length > 5)
  for (const id of links) assert.ok(html.includes(`id="${id}"`), `#${id} não existe`)
})

test("todo arquivo citado foi publicado", () => {
  const arquivos = [...html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map(([, caminho]) => caminho)
  assert.ok(arquivos.includes("curriculo-lazaro-gabriel.pdf"))
  for (const caminho of arquivos) assert.ok(existsSync(new URL(caminho, dist)), `faltou ${caminho}`)
})

test("nenhum caminho sai da pasta do site", () => {
  assert.doesNotMatch(html, /(?:src|href)="(?:\/|file:)/)
})

test("o currículo é um PDF de uma página", () => {
  const pdf = readFileSync(new URL("curriculo-lazaro-gabriel.pdf", dist))
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-")
  assert.equal(pdf.toString("latin1").match(/\/Type \/Page\b(?!s)/g).length, 1)
})
