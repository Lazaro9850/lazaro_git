/* Desenha a foto, as camadas e as palavras com os mesmos pontos, em WebGL2. */

import { PASSOS } from "@/lib/cobra"

export type Forma = {
  pos: Float32Array
  cor: Float32Array
  /** Distância entre os pontos, em pixels. */
  passo: number
  total: number
}

const VERTICE = `#version 300 es
in vec2 a, b; // foto, camadas
in vec4 c; // palavras: x, y e profundidade; cobra (w > 0): distância do focinho, lado e lado de -1 a 1
in vec3 ca, cb, cc;
in float s;
uniform vec2 tela;
uniform vec3 mouse; // posição e força, de 0 a 1
uniform vec4 z; // tamanho do ponto em a, b e c, raio do mouse
uniform float entrada, muda, tempo, solto, centro; // muda vai de 0 (foto) a 2 (palavras)
uniform vec2 via[${PASSOS}]; // caminho da cobra, em volta fechada
uniform vec4 cobra; // onde está o focinho, tamanho da volta, raio e tamanho dos grãos
uniform float sombra; // 1 quando só a sombra da cobra é desenhada
out vec4 cor;

// Vento: correntes largas e lentas, para grãos vizinhos viajarem juntos.
vec2 vento(vec2 p, float t) {
  p /= tela.y;
  return vec2(
    sin(p.y * 5.1 + t * .5) + .5 * sin(p.x * 9.7 - t * .7 + p.y * 3.),
    cos(p.x * 4.3 - t * .4) + .5 * cos(p.y * 8.9 + t * .6 + p.x * 4.)
  );
}

float suave(float x) {
  x = clamp(x, 0., 1.);
  return x * x * x * (x * (x * 6. - 15.) + 10.);
}

// Lugar (xy) e direção (zw) no caminho da cobra.
vec4 naVia(float d) {
  float t = fract(d / cobra.y) * float(${PASSOS});
  int i = int(t);
  float f = fract(t);
  vec2 p0 = via[(i + ${PASSOS} - 1) % ${PASSOS}], p1 = via[i % ${PASSOS}], p2 = via[(i + 1) % ${PASSOS}], p3 = via[(i + 2) % ${PASSOS}];
  vec2 k1 = p2 - p0, k2 = 2. * p0 - 5. * p1 + 4. * p2 - p3, k3 = 3. * p1 - p0 - 3. * p2 + p3;
  return vec4(.5 * (2. * p1 + f * (k1 + f * (k2 + f * k3))), normalize(k1 + f * (2. * k2 + 3. * f * k3)));
}

void main() {
  float ang = s * 251.;
  float grao = fract(s * 97.);
  float escala = min(1., tela.x / 1200.);

  // Chegada: a areia assenta aos poucos até formar a foto.
  float e = suave((entrada - s * .35) / .65);
  vec2 p = a + (vento(a, tempo) * 70. + vec2(cos(ang), sin(ang)) * 40.) * escala * (1. - e);

  // Foto para camadas: a areia sobe com o vento e cai. A camada de baixo se forma primeiro.
  float m1 = suave((muda - (1. - b.y / tela.y) * .42 - s * .16) / .42);
  vec2 alto = vec2(mix(a.x, b.x, .55), min(a.y, b.y) - tela.y * (.08 + grao * .3));
  p = mix(mix(p, alto, m1), mix(alto, b, m1), m1);
  float voo1 = sin(m1 * 3.1416);
  p += vento(p + s * 40., tempo) * voo1 * (24. + grao * 60.) * escala;

  // Camadas para palavras: o vento passa da esquerda para a direita.
  float m2 = suave((muda - 1. - b.x / tela.x * .22 - s * .28) / .5);
  float voo = sin(m2 * 3.1416);
  vec2 alvo = c.xy;
  float lingua = 1.;
  vec2 costado = vec2(0.);
  bool ehCobra = c.w > .5;
  if (sombra > .5 && (!ehCobra || c.w > 1.5)) {
    gl_Position = vec4(2., 2., 2., 1.);
    gl_PointSize = 1.;
    return;
  }
  if (c.w > .5) {
    lingua = c.w > 1.5 ? smoothstep(.55, .9, sin(tempo * 2.3) * sin(tempo * .7 + 1.)) : 1.;
    float onde = cobra.x - c.x * lingua;
    vec4 v = naVia(onde);
    costado = vec2(-v.w, v.z);
    // O corpo ondula de leve enquanto anda. As ondas fecham certo no fim da volta.
    float ondas = floor(cobra.y / (cobra.z * 11.));
    float onda = sin(onde / cobra.y * 6.2832 * ondas - tempo * .8) * cobra.z * .3;
    alvo = v.xy + costado * (c.y + onda) + sombra * vec2(.42, .7) * cobra.z;
  }
  p = mix(p, alvo, m2);
  p += vento(p + s * 60., tempo) * voo * (45. + grao * 130.) * escala;
  p += vec2(cos(ang), sin(ang)) * voo * (8. + grao * 34.) * escala;
  p.y -= voo * (20. + grao * 60.) * escala;

  // Alguns grãos se soltam o tempo todo e somem no caminho.
  float camada = m1 * (1. - m2);
  float livre = step(.98, fract(s * 313.)) * solto * (1. - camada) * (c.w > .5 ? 1. - m2 : 1.);
  float vida = fract(tempo * .09 + s * 41.);
  // Voam para o lado de fora: o paletó escuro não suja a camisa branca.
  float lado = clamp((a.x - centro) / (tela.x * .08), -1., 1.);
  p += (vec2(110. * lado, -46.) + vento(p, tempo) * 26.) * vida * livre * escala;

  p += vec2(sin(tempo * .9 + s * 50.), cos(tempo * .8 + s * 70.)) * .35;

  // O terreno respira devagar e sobe embaixo do mouse. No fim da tela fica preso.
  float d = distance(p, mouse.xy) / (z.w * 1.3);
  float solta = min(1., (tela.y - b.y) / 90.);
  p.y -= camada * solta * (exp(-d * d) * mouse.z * 34. + sin(p.x / tela.x * 5. + tempo * .55 + p.y / tela.y * 3.) * 5.) * max(.6, escala);

  // Perto do mouse os pontos tremem: bem de leve na foto, mais forte nas palavras.
  float perto = max(0., 1. - distance(p, mouse.xy) / z.w) * mouse.z * (1. - camada);
  p += vec2(cos(ang + tempo * 3.), sin(ang + tempo * 3.)) * perto * s * mix(2., c.w > .5 ? 4. : 14., m2);

  vec3 tinta = cc;
  if (ehCobra && c.w < 1.5) {
    // Corpo redondo: a luz vem de cima, e o lado de baixo escurece.
    vec3 normal = vec3(costado * c.z, sqrt(max(0., 1. - c.z * c.z)));
    float luz = max(0., dot(normal, normalize(vec3(-.35, -.75, .75))));
    tinta = mix(vec3(.04, .13, .45), cc, .42 + .66 * luz);
    tinta += pow(luz, 10.) * .1;
  }
  cor = sombra > .5 ? vec4(.04, .2, .62, 1.) * .3 * m2 : vec4(mix(mix(ca, cb, m1), tinta, m2), 1.);
  voo = max(voo, voo1);
  gl_PointSize = mix(mix(z.x, z.y, m1), z.z, m2) * smoothstep(0., .5, e) * (1. - .45 * voo) * (1. - vida * livre) * mix(1., ehCobra ? lingua * cobra.w : 1., m2);
  gl_Position = vec4(p.x / tela.x * 2. - 1., 1. - p.y / tela.y * 2., sombra > .5 ? .02 : ehCobra ? 0. : c.z * m2, 1.);
}`

const FRAGMENTO = `#version 300 es
precision mediump float;
in vec4 cor;
out vec4 saida;
void main() {
  vec2 k = gl_PointCoord - .5;
  if (dot(k, k) > .25) discard;
  saida = cor;
}`

/** Números de 0 até o total, fora de ordem. */
export function embaralhar(total: number) {
  const ordem = Uint32Array.from({ length: total }, (_, i) => i)
  for (let i = total - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0
    ;[ordem[i], ordem[j]] = [ordem[j], ordem[i]]
  }
  return ordem
}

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
  const ordem = embaralhar(total)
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

/** Tamanho das regiões da tela usadas na ordem de desenho, em pixels. */
const REGIAO = 32

/**
 * Ordem de desenho: os grãos vizinhos nas camadas, que ocupam a tela inteira, ficam juntos.
 * Pular de um canto a outro a cada grão deixava a passagem umas vinte vezes mais pesada.
 */
function ordenar(pos: Float32Array, total: number) {
  const chave = Float64Array.from({ length: total }, (_, i) => {
    const j = (i * 2) % pos.length
    const regiao =
      ((pos[j + 1] / REGIAO) | 0) * 4096 + ((pos[j] / REGIAO) | 0)
    return regiao * 2 ** 20 + i
  })
  return Uint32Array.from(chave.sort(), (n) => n % 2 ** 20)
}

/** Põe os pontos de uma forma na ordem pedida e repete os que faltarem. */
function arrumar(dados: Float32Array, ordem: Uint32Array, por: number) {
  const saida = new Float32Array(ordem.length * por)
  ordem.forEach((de, i) => {
    for (let k = 0; k < por; k++)
      saida[i * por + k] = dados[(de * por + k) % dados.length]
  })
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
  // A cobra passa na frente de umas letras e atrás de outras.
  gl.enable(gl.DEPTH_TEST)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const u = (nome: string) => gl.getUniformLocation(programa, nome)
  const [
    uTela,
    uMouse,
    uZ,
    uEntrada,
    uMuda,
    uTempo,
    uSolto,
    uCentro,
    uVia,
    uCobra,
    uSombra,
  ] = [
    "tela",
    "mouse",
    "z",
    "entrada",
    "muda",
    "tempo",
    "solto",
    "centro",
    "via",
    "cobra",
    "sombra",
  ].map(u)
  const buffers = new Map<string, WebGLBuffer>()
  let total = 0
  let escala = 1
  let tamanhos = [2, 2, 2]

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
      // Telas grandes e densas, como as de tablet, usam menos pixels para não travar.
      escala = Math.min(
        devicePixelRatio,
        2,
        Math.max(1, Math.sqrt(2.2e6 / (largura * altura)))
      )
      canvas.width = largura * escala
      canvas.height = altura * escala
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uTela, largura, altura)
    },
    formas(a: Forma, b: Forma, c: Forma, via: Float32Array) {
      gl.uniform2fv(uVia, via)
      total = Math.max(a.total, b.total, c.total)
      tamanhos = [a.passo, b.passo, c.passo].map((passo) =>
        Math.max(1.5, passo * 2.3 * escala)
      )
      const ordem = ordenar(b.pos, total)
      enviar("a", arrumar(a.pos, ordem, 2), 2)
      enviar("b", arrumar(b.pos, ordem, 2), 2)
      enviar("c", arrumar(c.pos, ordem, 4), 4)
      enviar("ca", arrumar(a.cor, ordem, 3), 3)
      enviar("cb", arrumar(b.cor, ordem, 3), 3)
      enviar("cc", arrumar(c.cor, ordem, 3), 3)
      enviar("s", Float32Array.from({ length: total }, Math.random), 1)
    },
    quadro(q: {
      entrada: number
      muda: number
      tempo: number
      /** Onde fica o meio da foto, na horizontal. */
      centro: number
      /** Posição e força, de 0 a 1. */
      mouse: [number, number, number]
      raio: number
      /** Onde está o focinho, tamanho da volta, raio do corpo e tamanho dos grãos. */
      cobra: [number, number, number, number]
    }) {
      gl.uniform4f(uCobra, ...q.cobra)
      gl.uniform1f(uEntrada, q.entrada)
      gl.uniform1f(uMuda, q.muda)
      gl.uniform1f(uTempo, q.tempo)
      gl.uniform1f(uSolto, q.tempo ? 1 : 0)
      gl.uniform1f(uCentro, q.centro)
      gl.uniform3f(uMouse, ...q.mouse)
      gl.uniform4f(uZ, tamanhos[0], tamanhos[1], tamanhos[2], q.raio)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      // Até as camadas, tudo está na mesma distância: não pinta duas vezes o mesmo lugar.
      gl.depthFunc(q.muda <= 1 ? gl.LESS : gl.LEQUAL)
      gl.uniform1f(uSombra, 0)
      gl.drawArrays(gl.POINTS, 0, total)
      if (q.muda <= 1) return
      // A sombra vem depois, só onde a cobra não está e uma vez em cada lugar.
      gl.depthFunc(gl.LESS)
      gl.enable(gl.BLEND)
      gl.uniform1f(uSombra, 1)
      gl.drawArrays(gl.POINTS, 0, total)
      gl.disable(gl.BLEND)
    },
  }
}
