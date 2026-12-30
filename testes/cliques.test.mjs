// Clica de verdade nos botões da abertura. Usa o Chrome ou o Edge instalado.
import assert from "node:assert/strict"
import { after, before, test } from "node:test"
import { chromium } from "playwright-core"
import { preview } from "vite"

let servidor
let navegador

before(async () => {
  servidor = await preview({ preview: { port: 4198 } })
  // Sem placa de vídeo, como no GitHub Actions, o 3D roda no processador.
  const args = ["--enable-unsafe-swiftshader"]
  navegador = await chromium
    .launch({ channel: "chrome", args })
    .catch(() => chromium.launch({ channel: "msedge", args }))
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

test("todas as teclas do teclado respondem ao mouse", async () => {
  const pagina = await navegador.newPage({
    viewport: { width: 1366, height: 700 },
    reducedMotion: "reduce",
  })
  await pagina.goto("http://localhost:4198/")
  await pagina.waitForTimeout(800)
  await pagina.evaluate(() => scrollTo({ top: innerHeight * 2.7, behavior: "instant" }))
  // Os links da primeira tela somem de verdade: não ficam invisíveis por cima.
  await pagina.waitForFunction(
    () => [...document.querySelectorAll("#inicio a")].every((e) => e.closest("[inert]"))
  )
  const teclado = pagina.locator("#inicio canvas:not([role=img])")
  const { x, y, width, height } = await teclado.boundingBox()
  // Espera o teclado ficar pronto: a tecla do meio passa a responder.
  for (let i = 0; i < 60; i++) {
    await pagina.mouse.move(x + width * 0.5, y + height * (0.45 + (i % 2) * 0.05))
    await pagina.waitForTimeout(500)
    if (await teclado.evaluate((e) => e.style.cursor)) break
  }
  const vistas = new Set()
  for (let i = 1; i < 16; i++) {
    for (let j = 1; j < 16; j++) {
      await pagina.mouse.move(x + (width * i) / 16, y + (height * j) / 16)
      const nome = await pagina.evaluate(async () => {
        await new Promise(requestAnimationFrame)
        return document.querySelector("#inicio canvas:not([role=img]) + div p strong")?.textContent
      })
      if (nome) vistas.add(nome)
    }
  }
  assert.equal(vistas.size, 10, [...vistas].join(" "))
  await pagina.close()
})

test("a mensagem escrita vai para o WhatsApp", async () => {
  const pagina = await navegador.newPage({ reducedMotion: "reduce" })
  pagina.setDefaultTimeout(8000)
  await pagina.goto("http://localhost:4198/#contato")
  await pagina.waitForTimeout(800)
  const enviar = pagina.getByRole("link", { name: "Enviar pelo WhatsApp" })
  const destino = async () => new URL(await enviar.getAttribute("href"))
  assert.equal((await destino()).pathname, "/5538998504294")
  await pagina.getByRole("button", { name: "Tenho uma vaga" }).click()
  assert.match((await destino()).searchParams.get("text"), /vaga/)
  await pagina.getByLabel("Sua mensagem").fill("Oi & tudo bem?")
  assert.equal((await destino()).searchParams.get("text"), "Oi & tudo bem?")
  await pagina.close()
})

test("o modo escuro do sistema não muda as cores", async () => {
  const cores = async (colorScheme) => {
    const pagina = await navegador.newPage({ colorScheme, reducedMotion: "reduce" })
    await pagina.goto("http://localhost:4198/")
    await pagina.waitForTimeout(800)
    const lista = await pagina.evaluate(() =>
      [...document.querySelectorAll("#site *")].map((e) => {
        const { color, backgroundColor, borderColor } = getComputedStyle(e)
        return [color, backgroundColor, borderColor].join()
      })
    )
    await pagina.close()
    return lista
  }
  assert.deepEqual(await cores("dark"), await cores("light"))
})

test("a prévia do último projeto não fica atrás do contato", async () => {
  const pagina = await navegador.newPage({
    viewport: { width: 1366, height: 700 },
    reducedMotion: "reduce",
  })
  await pagina.goto("http://localhost:4198/")
  await pagina.waitForTimeout(800)
  // A linha no alto da tela faz a prévia abrir para baixo, em cima do contato.
  await pagina.evaluate(() => {
    const linha = document.querySelector("#projetos li:last-child")
    scrollTo({ top: linha.getBoundingClientRect().top + scrollY - 80, behavior: "instant" })
  })
  await pagina.mouse.move(800, 120)
  await pagina.mouse.move(805, 125)
  await pagina.waitForTimeout(1200)
  const { alcanca, aparece } = await pagina.evaluate(() => {
    const previa = document.querySelector("#projetos > div[aria-hidden]")
    // A prévia ignora o mouse; aqui precisa responder para saber quem está na frente.
    previa.style.pointerEvents = "auto"
    const { left, bottom, width } = previa.firstElementChild.getBoundingClientRect()
    return {
      alcanca: bottom > document.getElementById("contato").getBoundingClientRect().top + 20,
      aparece: previa.contains(document.elementFromPoint(left + width / 2, bottom - 15)),
    }
  })
  assert.ok(alcanca, "a prévia deveria chegar até o contato")
  assert.ok(aparece, "o contato está cobrindo a prévia")
  await pagina.close()
})
