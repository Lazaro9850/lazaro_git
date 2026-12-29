/* Desenha a foto e as palavras com milhares de pontos, em WebGL2. */

export type Forma = {
  pos: Float32Array
  cor: Float32Array
  /** Distância entre os pontos, em pixels. */
  passo: number
  total: number
}

const VERTICE = `#version 300 es
in vec2 a, b;
in vec3 ca, cb;
in float s;
uniform vec2 tela, mouse;
uniform vec3 z; // tamanho em a, tamanho em b, raio do mouse
uniform float entrada, muda, tempo;
out vec3 cor;
void main() {
  // Chegada: os pontos vêm de fora e montam a foto.
  float e = smoothstep(s * .5, .5 + s * .5, entrada);
  float ang = s * 251.;
  vec2 fora = a + vec2(cos(ang), sin(ang)) * tela.y * (.35 + fract(s * 97.) * .7);
  vec2 p = mix(fora, a, 1. - pow(1. - e, 3.));
  // Troca de forma, com um desvio no meio do caminho.
  float m = smoothstep(s * .45, .55 + s * .45, muda);
  p = mix(p, b, m) + vec2(cos(ang), sin(ang * 1.3)) * sin(m * 3.1416) * (50. + s * 220.) * min(1., tela.x / 1200.);
  p += vec2(sin(tempo * .9 + s * 50.), cos(tempo * .8 + s * 70.)) * .35;
  // Perto do mouse os pontos tremem: bem de leve na foto, mais forte nas palavras.
  float perto = max(0., 1. - distance(p, mouse) / z.z);
  p += vec2(cos(ang + tempo * 3.), sin(ang + tempo * 3.)) * perto * s * mix(2., 14., m);
  cor = mix(ca, cb, m);
  gl_PointSize = mix(z.x, z.y, m);
  gl_Position = vec4(p.x / tela.x * 2. - 1., 1. - p.y / tela.y * 2., 0., 1.);
}`

const FRAGMENTO = `#version 300 es
precision mediump float;
in vec3 cor;
out vec4 saida;
void main() {
  vec2 k = gl_PointCoord - .5;
  if (dot(k, k) > .25) discard;
  saida = vec4(cor, 1.);
}`

/** Transforma um desenho em pontos, numa grade regular com leve tremor. */
export function amostrar(
  largura: number,
  altura: number,
  maximo: number,
  desenhar: (x: CanvasRenderingContext2D) => void
): Forma {
  const tela = document.createElement("canvas")
  tela.width = largura
  tela.height = altura
  const x = tela.getContext("2d", { willReadFrequently: true })!
  desenhar(x)
  const { data } = x.getImageData(0, 0, largura, altura)
  let area = 0
  for (let i = 3; i < data.length; i += 4) area += data[i] / 255
  const passo = Math.max(1.3, Math.sqrt(area / maximo))
  const pontos: number[] = []
  for (let py = 0; py < altura; py += passo) {
    for (let px = 0; px < largura; px += passo) {
      const i = ((py | 0) * largura + (px | 0)) * 4
      // Nas bordas suaves, a transparência vira pontos mais espalhados.
      if (Math.random() * 255 < data[i + 3]) pontos.push(px, py, i)
    }
  }
  const total = pontos.length / 3
  const ordem = Uint32Array.from({ length: total }, (_, i) => i)
  for (let i = total - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0
    ;[ordem[i], ordem[j]] = [ordem[j], ordem[i]]
  }
  const pos = new Float32Array(total * 2)
  const cor = new Float32Array(total * 3)
  ordem.forEach((de, i) => {
    const pixel = pontos[de * 3 + 2]
    pos[i * 2] = pontos[de * 3] + Math.random() * passo * 0.4
    pos[i * 2 + 1] = pontos[de * 3 + 1] + Math.random() * passo * 0.4
    for (let c = 0; c < 3; c++) cor[i * 3 + c] = data[pixel + c] / 255
  })
  return { pos, cor, passo, total }
}

/** Repete os pontos de uma forma até chegar ao total pedido. */
function repetir(dados: Float32Array, total: number, por: number) {
  const saida = new Float32Array(total * por)
  for (let i = 0; i < saida.length; i++) saida[i] = dados[i % dados.length]
  return saida
}

export function criarDesenhista(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
  })
  if (!gl) return null
  const programa = gl.createProgram()
  for (const [tipo, fonte] of [
    [gl.VERTEX_SHADER, VERTICE],
    [gl.FRAGMENT_SHADER, FRAGMENTO],
  ] as const) {
    const shader = gl.createShader(tipo)!
    gl.shaderSource(shader, fonte)
    gl.compileShader(shader)
    gl.attachShader(programa, shader)
  }
  gl.linkProgram(programa)
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return null
  gl.useProgram(programa)
  const u = (nome: string) => gl.getUniformLocation(programa, nome)
  const [uTela, uMouse, uZ, uEntrada, uMuda, uTempo] = [
    "tela",
    "mouse",
    "z",
    "entrada",
    "muda",
    "tempo",
  ].map(u)
  const buffers = new Map<string, WebGLBuffer>()
  let total = 0
  let tamanhos = [2, 2]

  function enviar(nome: string, dados: Float32Array, por: number) {
    if (!buffers.has(nome)) buffers.set(nome, gl!.createBuffer())
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffers.get(nome)!)
    gl!.bufferData(gl!.ARRAY_BUFFER, dados, gl!.STATIC_DRAW)
    const local = gl!.getAttribLocation(programa, nome)
    gl!.enableVertexAttribArray(local)
    gl!.vertexAttribPointer(local, por, gl!.FLOAT, false, 0, 0)
  }

  return {
    medir(largura: number, altura: number) {
      const escala = Math.min(devicePixelRatio, 2)
      canvas.width = largura * escala
      canvas.height = altura * escala
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uTela, largura, altura)
    },
    formas(a: Forma, b: Forma) {
      total = Math.max(a.total, b.total)
      const escala = Math.min(devicePixelRatio, 2)
      tamanhos = [a.passo, b.passo].map((passo) =>
        Math.max(1.5, passo * 2.3 * escala)
      )
      enviar("a", repetir(a.pos, total, 2), 2)
      enviar("b", repetir(b.pos, total, 2), 2)
      enviar("ca", repetir(a.cor, total, 3), 3)
      enviar("cb", repetir(b.cor, total, 3), 3)
      enviar("s", Float32Array.from({ length: total }, Math.random), 1)
    },
    quadro(q: {
      entrada: number
      muda: number
      tempo: number
      mouse: [number, number]
      raio: number
    }) {
      gl.uniform1f(uEntrada, q.entrada)
      gl.uniform1f(uMuda, q.muda)
      gl.uniform1f(uTempo, q.tempo)
      gl.uniform2f(uMouse, ...q.mouse)
      gl.uniform3f(uZ, tamanhos[0], tamanhos[1], q.raio)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.POINTS, 0, total)
    },
  }
}
