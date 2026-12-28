import distanciaJava from "@/codigos/1016.java?raw"
import distanciaPython from "@/codigos/1016.py?raw"
import bhaskaraJava from "@/codigos/1036.java?raw"
import bhaskaraPython from "@/codigos/1036.py?raw"
import { Secao } from "@/components/linhas"
import { Badge } from "@/components/ui/badge"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FERRAMENTAS, LINGUAGENS } from "@/dados"

// Cópias exatas das soluções do repositório Beecrowd.
const PROBLEMAS = [
  {
    id: "distancia",
    nome: "Distância",
    numero: 1016,
    python: distanciaPython,
    java: distanciaJava,
  },
  {
    id: "bhaskara",
    nome: "Bhaskara",
    numero: 1036,
    python: bhaskaraPython,
    java: bhaskaraJava,
  },
]

function Codigo({ titulo, codigo }: { titulo: string; codigo: string }) {
  return (
    <CodeBlock className="h-72">
      <CodeBlockHeader>
        <CodeBlockTitle>{titulo}</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton
            value={codigo}
            aria-label={`Copiar código em ${titulo}`}
          />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent
        lineNumbers
        aria-label={`Código em ${titulo}`}
        className="flex-1 text-[13px]"
      >
        {codigo.trim()}
      </CodeBlockContent>
    </CodeBlock>
  )
}

export function Linguagens() {
  return (
    <Secao id="linguagens" titulo="Linguagens">
      <dl className="mt-10">
        {LINGUAGENS.map(({ nome, uso }) => (
          <div
            key={nome}
            className="grid items-baseline gap-x-8 gap-y-1 border-t py-5 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]"
          >
            <dt className="text-3xl font-bold tracking-tight">{nome}</dt>
            <dd className="text-lg text-muted-foreground">{uso}</dd>
          </div>
        ))}
        <div className="grid items-center gap-x-8 gap-y-3 border-y py-5 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <dt className="text-xl font-semibold">Também uso</dt>
          <dd className="flex flex-wrap gap-2">
            {FERRAMENTAS.map((nome) => (
              <Badge
                key={nome}
                variant="secondary"
                className="h-8 px-3 text-sm"
              >
                {nome}
              </Badge>
            ))}
          </dd>
        </div>
      </dl>

      <div className="mt-14">
        <h3 className="text-2xl font-bold tracking-tight">
          O mesmo problema em duas linguagens
        </h3>
        <p className="mt-2 max-w-[60ch] text-lg text-muted-foreground">
          Gosto de comparar como cada linguagem chega à mesma resposta.
        </p>
        <Tabs defaultValue="distancia" className="mt-6 gap-4">
          <TabsList className="h-11! md:h-10!">
            {PROBLEMAS.map(({ id, nome, numero }) => (
              <TabsTrigger key={id} value={id} className="px-4 text-base">
                {nome}
                <span className="hidden text-muted-foreground sm:inline">
                  {numero}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
          {PROBLEMAS.map(({ id, python, java }) => (
            <TabsContent
              key={id}
              value={id}
              className="grid min-w-0 gap-4 lg:grid-cols-2"
            >
              <Codigo titulo="Python" codigo={python} />
              <Codigo titulo="Java" codigo={java} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Secao>
  )
}
