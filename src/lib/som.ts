/* Sons do teclado, feitos na hora com Web Audio: nenhum arquivo é baixado. */

const CHAVE = "som-do-teclado"
let contexto: AudioContext | undefined
let chiado: AudioBuffer | undefined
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

/** O navegador só libera som depois do primeiro clique, toque ou tecla na página. */
function preparar() {
  if (!somLigado() || navigator.userActivation?.hasBeenActive === false)
    return null
  contexto ??= new AudioContext()
  if (contexto.state === "suspended") void contexto.resume()
  if (!chiado) {
    chiado = contexto.createBuffer(
      1,
      contexto.sampleRate * 0.1,
      contexto.sampleRate
    )
    const dados = chiado.getChannelData(0)
    for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1
  }
  return { x: contexto, chiado }
}

/** Estalo: um sopro de ruído bem curto em volta de uma frequência. */
function estalo(frequencia: number, volume: number, duracao: number) {
  const som = preparar()
  if (!som) return
  const { x, chiado } = som
  const fonte = x.createBufferSource()
  fonte.buffer = chiado
  const filtro = x.createBiquadFilter()
  filtro.type = "bandpass"
  filtro.frequency.value = frequencia * (0.95 + Math.random() * 0.1)
  filtro.Q.value = 1.4
  const forca = x.createGain()
  forca.gain.setValueAtTime(volume, x.currentTime)
  forca.gain.exponentialRampToValueAtTime(0.0001, x.currentTime + duracao)
  fonte.connect(filtro).connect(forca).connect(x.destination)
  fonte.start()
  fonte.stop(x.currentTime + duracao)
}

/** Batida: o corpo grave da tecla encostando na base. */
function batida(frequencia: number, volume: number) {
  const som = preparar()
  if (!som) return
  const { x } = som
  const onda = x.createOscillator()
  onda.type = "triangle"
  onda.frequency.setValueAtTime(frequencia, x.currentTime)
  onda.frequency.exponentialRampToValueAtTime(
    frequencia * 0.55,
    x.currentTime + 0.07
  )
  const forca = x.createGain()
  forca.gain.setValueAtTime(volume, x.currentTime)
  forca.gain.exponentialRampToValueAtTime(0.0001, x.currentTime + 0.09)
  onda.connect(forca).connect(x.destination)
  onda.start()
  onda.stop(x.currentTime + 0.1)
}

/** Teclas maiores soam mais graves, como a barra de espaço. */
const grave = (tamanho: number) => 1 / Math.sqrt(0.7 + tamanho * 0.3)

export const TOQUES = {
  passar: (tamanho: number) => estalo(3400 * grave(tamanho), 0.09, 0.022),
  apertar: (tamanho: number) => {
    estalo(1900 * grave(tamanho), 0.5, 0.035)
    batida(210 * grave(tamanho), 0.35)
  },
  soltar: (tamanho: number) => estalo(2700 * grave(tamanho), 0.2, 0.025),
}
