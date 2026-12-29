/* Sons do teclado: gravações de teclas de verdade. A origem está em src/sons/ORIGEM.md. */

import apertar1 from "@/sons/apertar-1.mp3"
import apertar2 from "@/sons/apertar-2.mp3"
import apertar3 from "@/sons/apertar-3.mp3"
import apertar4 from "@/sons/apertar-4.mp3"
import espaco from "@/sons/espaco-1.mp3"
import soltar1 from "@/sons/soltar-1.mp3"
import soltar2 from "@/sons/soltar-2.mp3"
import soltar3 from "@/sons/soltar-3.mp3"

type Toque = "passar" | "apertar" | "soltar"

const APERTAR = [apertar1, apertar2, apertar3, apertar4]
const SOLTAR = [soltar1, soltar2, soltar3]
/** Passar o mouse é a subida da tecla, bem baixinha. */
const VOLUME: Record<Toque, number> = { passar: 0.35, apertar: 1, soltar: 1 }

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

const prontos = new Map<string, AudioBuffer>()
let contexto: AudioContext | undefined

async function preparar(url: string) {
  try {
    const dados = await (await fetch(url)).arrayBuffer()
    prontos.set(url, await contexto!.decodeAudioData(dados))
  } catch {
    // Este som continua saindo pelo `<audio>`.
  }
}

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
      const fundo = contexto.createBuffer(
        1,
        contexto.sampleRate,
        contexto.sampleRate
      )
      const dados = fundo.getChannelData(0)
      for (let i = 0; i < dados.length; i++)
        dados[i] = (Math.random() * 2 - 1) * 0.0002
      const fonte = contexto.createBufferSource()
      fonte.buffer = fundo
      fonte.loop = true
      fonte.connect(contexto.destination)
      fonte.start()
      for (const url of [...APERTAR, ...SOLTAR, espaco]) void preparar(url)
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
  // Sorteia a gravação e muda de leve o ritmo: nunca duas batidas idênticas.
  const opcoes =
    toque !== "apertar" ? SOLTAR : tamanho >= 4 ? [espaco] : APERTAR
  const url = opcoes[Math.floor(Math.random() * opcoes.length)]
  const ritmo = 0.97 + Math.random() * 0.06
  const buffer = prontos.get(url)
  if (contexto?.state === "running" && buffer) {
    const fonte = contexto.createBufferSource()
    fonte.buffer = buffer
    fonte.playbackRate.value = ritmo
    const volume = contexto.createGain()
    volume.gain.value = VOLUME[toque]
    fonte.connect(volume).connect(contexto.destination)
    fonte.start()
    return
  }
  // Caminho alternativo: não depende do Web Audio estar pronto.
  const audio = new Audio(url)
  audio.volume = VOLUME[toque]
  audio.playbackRate = ritmo
  audio.play().catch(() => {})
}
