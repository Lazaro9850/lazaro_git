/* Sons do teclado, feitos na hora: nenhum arquivo é baixado. */

import { COMUM, gerar, TAXA, type Toque } from "@/lib/estalos"

const CHAVE = "som-do-teclado"
let ligado: boolean | undefined
const ouvintes = new Set<() => void>()

/** Lembra da escolha. Sem acesso ao armazenamento, vale só para esta visita. */
export function somLigado() {
  if (ligado === undefined) {
    try {
      ligado = localStorage.getItem(CHAVE) !== "desligado"
    } catch {
      ligado = true
    }
  }
  return ligado
}

export function ligarSom(sim: boolean) {
  ligado = sim
  try {
    localStorage.setItem(CHAVE, sim ? "ligado" : "desligado")
  } catch {
    // Continua valendo para esta visita.
  }
  ouvintes.forEach((avisar) => avisar())
}

export function ouvirSom(avisar: () => void) {
  ouvintes.add(avisar)
  return () => void ouvintes.delete(avisar)
}

/** O mesmo som como arquivo WAV, para tocar em um `<audio>`. */
function arquivo(dados: Float32Array) {
  const wav = new DataView(new ArrayBuffer(44 + dados.length * 2))
  const texto = (onde: number, t: string) =>
    [...t].forEach((c, i) => wav.setUint8(onde + i, c.charCodeAt(0)))
  texto(0, "RIFF")
  wav.setUint32(4, 36 + dados.length * 2, true)
  texto(8, "WAVEfmt ")
  wav.setUint32(16, 16, true)
  wav.setUint16(20, 1, true)
  wav.setUint16(22, 1, true)
  wav.setUint32(24, TAXA, true)
  wav.setUint32(28, TAXA * 2, true)
  wav.setUint16(32, 2, true)
  wav.setUint16(34, 16, true)
  texto(36, "data")
  wav.setUint32(40, dados.length * 2, true)
  dados.forEach((v, i) => wav.setInt16(44 + i * 2, v * 32767, true))
  return URL.createObjectURL(new Blob([wav], { type: "audio/wav" }))
}

type Pronto = {
  dados: Float32Array<ArrayBuffer>
  url?: string
  buffer?: AudioBuffer
}
const prontos = new Map<string, Pronto>()
let contexto: AudioContext | undefined

/**
 * Liga o áudio. O navegador só deixa depois do primeiro clique, toque ou tecla na página,
 * então vale chamar em todo gesto: assim o primeiro som não atrasa.
 */
export function acordarSom() {
  if (!somLigado() || navigator.userActivation?.hasBeenActive === false) return
  try {
    if (!contexto) {
      contexto = new AudioContext({ latencyHint: "interactive" })
      // Adaptadores USB e fones sem fio dormem no silêncio e engolem sons curtos. Um chiado
      // muito abaixo do que se ouve mantém a saída acordada.
      const fundo = contexto.createBuffer(1, TAXA, TAXA)
      const dados = fundo.getChannelData(0)
      for (let i = 0; i < dados.length; i++)
        dados[i] = (Math.random() * 2 - 1) * 0.0002
      const fonte = contexto.createBufferSource()
      fonte.buffer = fundo
      fonte.loop = true
      fonte.connect(contexto.destination)
      fonte.start()
    }
    if (contexto.state !== "running") contexto.resume().catch(() => {})
  } catch {
    // Sem Web Audio, os sons saem pelo `<audio>`.
  }
}

/** Longe do teclado, solta a saída de áudio para poupar bateria. */
export function adormecerSom() {
  contexto?.suspend().catch(() => {})
}

export function tocar(toque: Toque, tamanho: number) {
  if (!somLigado() || navigator.userActivation?.hasBeenActive === false) return
  acordarSom()
  const chave = `${toque}${tamanho}`
  let som = prontos.get(chave)
  if (!som) prontos.set(chave, (som = { dados: gerar(COMUM, toque, tamanho) }))
  // Nunca duas batidas idênticas.
  const ritmo = 0.96 + Math.random() * 0.08
  if (contexto?.state === "running") {
    if (!som.buffer) {
      som.buffer = contexto.createBuffer(1, som.dados.length, TAXA)
      som.buffer.copyToChannel(som.dados, 0)
    }
    const fonte = contexto.createBufferSource()
    fonte.buffer = som.buffer
    fonte.playbackRate.value = ritmo
    fonte.connect(contexto.destination)
    fonte.start()
    return
  }
  // Caminho alternativo: não depende do Web Audio estar pronto.
  const audio = new Audio((som.url ??= arquivo(som.dados)))
  audio.playbackRate = ritmo
  audio.play().catch(() => {})
}
