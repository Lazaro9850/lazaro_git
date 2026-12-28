import { useState } from "react"

import { Tecla, Teclas, Tela } from "@/components/aparelho"
import { Faixa, TextoProjeto } from "@/components/projeto"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent } from "@/components/ui/tabs"
// Cópias exatas das soluções do repositório Beecrowd.
import distanciaJava from "@/codigos/1016.java?raw"
import distanciaPython from "@/codigos/1016.py?raw"
import bhaskaraJava from "@/codigos/1036.java?raw"
import bhaskaraPython from "@/codigos/1036.py?raw"

const PROBLEMAS = [
  { nome: "1016, Distância", Python: distanciaPython, Java: distanciaJava },
  { nome: "1036, Bhaskara", Python: bhaskaraPython, Java: bhaskaraJava },
]
const LINGUAGENS = ["Python", "Java"] as const

export function Beecrowd() {
  const [indice, setIndice] = useState(0)
  const problema = PROBLEMAS[indice]
  return (
    <section className="border-t">
      <Faixa className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <TextoProjeto
          titulo="Mesmo problema, duas linguagens"
          tecnologias="Python, Java, GitHub Actions"
          links={[
            {
              nome: "Ver as soluções",
              href: "https://github.com/Lazaro9850/Beecrowd",
            },
          ]}
        >
          <p>
            Resolvi 64 problemas de lógica do Beecrowd em Python e 27 deles
            também em Java. Todos passam por testes automáticos a cada mudança.
          </p>
        </TextoProjeto>
        <Tabs defaultValue="Python" className="min-w-0 gap-5">
          <Tela>
            <div className="flex items-center justify-between gap-3 border-b py-2 pr-2 pl-5">
              <h3 className="font-semibold">{problema.nome}</h3>
              <Button
                variant="secondary"
                size="toque"
                onClick={() => setIndice((i) => (i + 1) % PROBLEMAS.length)}
              >
                Outro problema
              </Button>
            </div>
            {LINGUAGENS.map((linguagem) => (
              <TabsContent key={linguagem} value={linguagem}>
                <pre
                  tabIndex={0}
                  aria-label={`${problema.nome}, em ${linguagem}`}
                  className="h-[340px] overflow-auto p-5 font-mono text-[13px]/relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  <code>{problema[linguagem].trim()}</code>
                </pre>
              </TabsContent>
            ))}
          </Tela>
          <Teclas aria-label="Linguagem" className="mt-1">
            {LINGUAGENS.map((linguagem) => (
              <Tecla key={linguagem} value={linguagem}>
                {linguagem}
              </Tecla>
            ))}
          </Teclas>
        </Tabs>
      </Faixa>
    </section>
  )
}
