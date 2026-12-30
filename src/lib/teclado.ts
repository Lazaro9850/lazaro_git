/* Teclado em 3D com as tecnologias. Só é baixado quando a pessoa está perto dele. */

import * as T from "three"
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js"

import type { TomTecla } from "@/dados"
import { acordarSom, adormecerSom, tocar } from "@/lib/som"

type Tecla = { nome: string; tamanho: number; tom: TomTecla }

const CORES: Record<TomTecla, { tecla: string; letra: string }> = {
  claro: { tecla: "#f2f8ff", letra: "#081433" },
  celeste: { tecla: "#7cc4ff", letra: "#081433" },
  escuro: { tecla: "#0b1a45", letra: "#ffffff" },
}
const BASE = "#2450e0"
/** Altura da tecla solta, com o mouse em cima e apertada. */
const [SOLTA, TOCADA, APERTADA] = [0.5, 0.36, 0.22]

function rotulo(texto: string, tamanho: number, cor: string) {
  const tela = document.createElement("canvas")
  tela.width = 256 * tamanho
  tela.height = 256
  const x = tela.getContext("2d")!
  x.fillStyle = cor
  x.textAlign = "center"
  x.textBaseline = "middle"
  let corpo = 96
  do {
    x.font = `800 ${corpo}px "Archivo Variable"`
    corpo -= 2
  } while (x.measureText(texto).width > tela.width * 0.76)
  x.fillText(texto, tela.width / 2, 136)
  const textura = new T.CanvasTexture(tela)
  textura.colorSpace = T.SRGBColorSpace
  textura.anisotropy = 8
  return textura
}

/** Tecla com o topo menor que a base, como as de verdade. */
function forma(tamanho: number) {
  const caixa = new RoundedBoxGeometry(tamanho - 0.08, 0.62, 0.92, 6, 0.13)
  const pos = caixa.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const alto = pos.getY(i) / 0.31
    if (alto <= 0) continue
    pos.setX(i, pos.getX(i) - Math.sign(pos.getX(i)) * 0.07 * alto)
    pos.setZ(i, pos.getZ(i) * (1 - 0.15 * alto))
  }
  caixa.computeVertexNormals()
  return caixa
}

/** Devolve o controle ao navegador, para a montagem não travar a animação da tela. */
const respirar = () => new Promise((segue) => setTimeout(segue, 40))

export async function criarTeclado(
  canvas: HTMLCanvasElement,
  fileiras: Tecla[][],
  {
    calmo,
    aoApertar,
  }: { calmo: boolean; aoApertar: (nome: string | null) => void }
) {
  if (!document.createElement("canvas").getContext("webgl2")) {
    throw new Error("Sem WebGL2")
  }
  await document.fonts.load('800 80px "Archivo Variable"')
  const tela = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  tela.shadowMap.enabled = true
  tela.shadowMap.type = T.PCFShadowMap
  tela.toneMapping = T.NeutralToneMapping
  await respirar()
  const cena = new T.Scene()
  const camera = new T.PerspectiveCamera(28, 1, 0.1, 100)
  // A luz de um estúdio, mais forte em cima e na frente. Um ambiente com reflexos ficaria quase
  // igual, mas prepará-lo travava a página por até 400 ms na primeira visita.
  const estudio = new T.HemisphereLight("#fff", "#fff", 1)
  estudio.color.setScalar(3.8)
  estudio.groundColor.setScalar(0.9)
  estudio.position.set(0, 1, 1)
  cena.add(estudio)
  const sol = new T.DirectionalLight("#fff", 2)
  sol.position.set(-5, 10, 5)
  sol.castShadow = true
  sol.shadow.mapSize.set(1024, 1024)
  sol.shadow.radius = 5
  sol.shadow.bias = -0.0005
  Object.assign(sol.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 })
  cena.add(sol)

  const grupo = new T.Group()
  cena.add(grupo)
  const largura = Math.max(
    ...fileiras.map((f) => f.reduce((soma, { tamanho }) => soma + tamanho, 0))
  )
  const fundo = fileiras.length
  const base = new T.Mesh(
    new RoundedBoxGeometry(largura + 0.36, 0.62, fundo + 0.36, 6, 0.2),
    new T.MeshPhysicalMaterial({ color: BASE, roughness: 0.45, clearcoat: 0.3 })
  )
  base.castShadow = base.receiveShadow = true
  const chao = new T.Mesh(
    new T.PlaneGeometry(14, 14),
    new T.ShadowMaterial({ color: "#0c2166", opacity: 0.26 })
  )
  chao.rotation.x = -Math.PI / 2
  chao.position.y = -0.33
  chao.receiveShadow = true
  grupo.add(base, chao)

  const teclas = fileiras.flatMap((fileira, z) => {
    let x = -largura / 2
    return fileira.map(({ nome, tamanho, tom }) => {
      const cor = CORES[tom]
      const corpo = new T.Mesh(
        forma(tamanho),
        new T.MeshPhysicalMaterial({
          color: cor.tecla,
          roughness: 0.5,
          clearcoat: 0.15,
          clearcoatRoughness: 0.5,
        })
      )
      corpo.castShadow = corpo.receiveShadow = true
      const letra = new T.Mesh(
        new T.PlaneGeometry(tamanho - 0.2, (tamanho - 0.2) / tamanho),
        new T.MeshBasicMaterial({
          map: rotulo(nome, tamanho, cor.letra),
          transparent: true,
          toneMapped: false,
        })
      )
      letra.rotation.x = -Math.PI / 2
      letra.position.y = 0.315
      letra.scale.y = 0.86
      const peca = new T.Group()
      peca.add(corpo, letra)
      peca.position.set(x + tamanho / 2, SOLTA, z - (fundo - 1) / 2)
      grupo.add(peca)
      x += tamanho
      return { nome, tamanho, peca, corpo, y: SOLTA, alvo: SOLTA }
    })
  })

  function medir() {
    const l = canvas.clientWidth
    const a = canvas.clientHeight
    if (!l || !a) return
    tela.setPixelRatio(
      Math.min(devicePixelRatio, 2, Math.max(1, Math.sqrt(9e5 / (l * a))))
    )
    tela.setSize(l, a, false)
    camera.aspect = l / a
    // Afasta até o teclado inclinado caber nos dois sentidos.
    camera.position.z = Math.max(4.9, 6.1 / camera.aspect) / 0.4987 + 1.6
    camera.updateProjectionMatrix()
  }

  const raio = new T.Raycaster()
  const ponteiro = new T.Vector2()
  /** Onde o mouse está na janela, de -1 a 1: o teclado se inclina para ele. */
  const olhar = new T.Vector2()
  let sobre: (typeof teclas)[number] | undefined
  let ligado = false
  /** De 0 a 1, quanto do teclado já caiu no lugar. */
  let montado = 0
  let pedido = 0
  let inicio = 0
  let anterior = 0

  function achar(evento: PointerEvent) {
    const r = canvas.getBoundingClientRect()
    ponteiro.set(
      ((evento.clientX - r.left) / r.width) * 2 - 1,
      1 - ((evento.clientY - r.top) / r.height) * 2
    )
    raio.setFromCamera(ponteiro, camera)
    const alvo = raio.intersectObjects(teclas.map(({ corpo }) => corpo))[0]
    return teclas.find(({ corpo }) => corpo === alvo?.object)
  }
  function apertar(tecla: (typeof teclas)[number]) {
    tecla.alvo = APERTADA
    aoApertar(tecla.nome)
    tocar("apertar", tecla.tamanho)
    setTimeout(() => {
      tecla.alvo = tecla === sobre ? TOCADA : SOLTA
      tocar("soltar", tecla.tamanho)
    }, 150)
  }
  function passar(tecla: typeof sobre) {
    if (tecla === sobre) return
    if (sobre) sobre.alvo = SOLTA
    sobre = tecla
    canvas.style.cursor = tecla ? "pointer" : ""
    if (tecla) {
      tecla.alvo = TOCADA
      aoApertar(tecla.nome)
      tocar("passar", tecla.tamanho)
    }
  }
  const mover = (e: PointerEvent) => {
    if (e.pointerType === "mouse") passar(achar(e))
  }
  const sair = () => passar(undefined)
  const clicar = (e: MouseEvent) => {
    const tecla = achar(e as PointerEvent)
    if (tecla) apertar(tecla)
  }
  const seguir = (e: PointerEvent) =>
    olhar.set(
      (e.clientX / innerWidth) * 2 - 1,
      1 - (e.clientY / innerHeight) * 2
    )
  // O teclado da pessoa também aperta: a letra vale para todas que começam com ela.
  const digitar = (e: KeyboardEvent) => {
    const { target: onde, key } = e
    if (!ligado || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
    if (
      onde instanceof HTMLElement &&
      onde.closest("input,textarea,dialog,[role=dialog]")
    )
      return
    teclas
      .filter(({ nome }) => nome[0].toLowerCase() === key.toLowerCase())
      .forEach(apertar)
  }

  function quadro(ms: number) {
    if (ligado) pedido = requestAnimationFrame(quadro)
    inicio ||= ms
    const passou = Math.min(50, ms - anterior)
    anterior = ms
    const t = (ms - inicio) / 1000
    const segue = calmo ? 1 : 1 - Math.exp(-passou / 260)
    const { x, y } = calmo ? { x: 0, y: 0 } : olhar
    grupo.rotation.x += (0.82 - y * 0.1 - grupo.rotation.x) * segue
    grupo.rotation.y += (0.36 + x * 0.16 - grupo.rotation.y) * segue
    grupo.rotation.z = -0.1 + (calmo ? 0 : Math.sin(t * 0.7) * 0.015)
    teclas.forEach((tecla, i) => {
      // As teclas caem no lugar, uma por uma.
      const vez = (i / teclas.length) * 0.6
      const falta = 1 - Math.min(1, Math.max(0, (montado - vez) / 0.4))
      tecla.y += (tecla.alvo - tecla.y) * (1 - Math.exp(-passou / 45))
      tecla.peca.position.y = tecla.y + falta ** 3 * 5
      tecla.peca.visible = falta < 0.99
    })
    tela.render(cena, camera)
  }

  medir()
  grupo.rotation.set(0.82, 0.36, -0.1)
  // Prepara tudo antes de aparecer, para não travar a areia.
  await respirar()
  await tela.compileAsync(cena, camera)
  await respirar()
  tela.render(cena, camera)
  const redimensionar = new ResizeObserver(() => {
    medir()
    if (!ligado) tela.render(cena, camera)
  })
  redimensionar.observe(canvas)
  canvas.addEventListener("pointermove", mover)
  canvas.addEventListener("pointerleave", sair)
  canvas.addEventListener("click", clicar)
  window.addEventListener("pointermove", seguir)
  window.addEventListener("keydown", digitar)
  const GESTOS = ["pointerdown", "pointerup", "keydown"] as const
  const acordar = () => ligado && acordarSom()
  GESTOS.forEach((gesto) => window.addEventListener(gesto, acordar))

  return {
    /**
     * Quanto do teclado já caiu no lugar, de 0 a 1. Segue a rolagem, e em 0 para de desenhar
     * para poupar bateria.
     */
    montar(quanto: number) {
      montado = quanto
      const sim = quanto > 0
      if (sim === ligado) return
      ligado = sim
      cancelAnimationFrame(pedido)
      if (!sim) return adormecerSom()
      acordarSom()
      inicio = 0
      pedido = requestAnimationFrame(quadro)
    },
    destruir() {
      ligado = false
      cancelAnimationFrame(pedido)
      redimensionar.disconnect()
      canvas.removeEventListener("pointermove", mover)
      canvas.removeEventListener("pointerleave", sair)
      canvas.removeEventListener("click", clicar)
      window.removeEventListener("pointermove", seguir)
      window.removeEventListener("keydown", digitar)
      GESTOS.forEach((gesto) => window.removeEventListener(gesto, acordar))
      adormecerSom()
      cena.traverse((item) => {
        if (!(item instanceof T.Mesh)) return
        item.geometry.dispose()
        item.material.map?.dispose()
        item.material.dispose()
      })
      tela.dispose()
    },
  }
}
