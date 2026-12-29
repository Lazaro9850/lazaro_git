// Clica de verdade nos botões da abertura. Usa o Chrome ou o Edge instalado.
import assert from "node:assert/strict"
import { after, before, test } from "node:test"
import { chromium } from "playwright-core"
import { preview } from "vite"

let servidor
let navegador

before(async () => {
  servidor = await preview({ preview: { port: 4198 } })
  navegador = await chromium
    .launch({ channel: "chrome" })
    .catch(() => chromium.launch({ channel: "msedge" }))
})

after(async () => {
  await navegador?.close()
  await servidor?.close()
})

const TELAS = {
  computador: { viewport: { width: 1366, height: 700 } },
  celular: { viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true },
  "celular deitado": { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true },
}

for (const [nome, opcoes] of Object.entries(TELAS)) {
  test(`os botões da abertura respondem no ${nome}`, async () => {
    const contexto = await navegador.newContext({ ...opcoes, reducedMotion: "reduce" })
    const pagina = await contexto.newPage()
    pagina.setDefaultTimeout(8000)
    const clicar = async (texto) => {
      await pagina.goto("http://localhost:4198/")
      await pagina.waitForTimeout(800)
      await pagina.locator("#inicio").getByRole("link", { name: texto }).click()
    }
    const chegou = (id) =>
      pagina.waitForFunction((alvo) => Math.abs(document.getElementById(alvo).getBoundingClientRect().top) < 5, id)

    await clicar("Ver projetos")
    await chegou("projetos")

    const baixado = pagina.waitForEvent("download")
    await clicar("Baixar currículo")
    assert.equal((await baixado).suggestedFilename(), "curriculo-lazaro-gabriel.pdf")

    // Com o celular deitado não cabe o convite para rolar.
    if (nome !== "celular deitado") {
      await clicar("Role para me conhecer")
      await chegou("carreira")
    }
    await contexto.close()
  })
}
