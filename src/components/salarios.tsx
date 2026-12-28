import { useState } from "react"

import { Tecla, Teclas, Tela } from "@/components/aparelho"
import { Faixa, TextoProjeto } from "@/components/projeto"
import { Tabs, TabsContent } from "@/components/ui/tabs"

// Medianas calculadas pelo dashboard, com todos os anos e países.
const NIVEIS = [
  { nome: "Júnior", mediana: 86551, registros: 12441 },
  { nome: "Pleno", mediana: 130000, registros: 40462 },
  { nome: "Sênior", mediana: 161140, registros: 77236 },
  { nome: "Executivo", mediana: 190000, registros: 3200 },
]
const MAIOR = Math.max(...NIVEIS.map(({ mediana }) => mediana))
const numero = (valor: number) => valor.toLocaleString("pt-BR")

export function Salarios() {
  const [escolhido, setEscolhido] = useState("Júnior")
  return (
    <Faixa className="grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
      <Tabs
        value={escolhido}
        onValueChange={(valor) => setEscolhido(String(valor))}
        className="order-last gap-5 lg:order-first"
      >
        <Tela className="p-5 sm:p-8">
          {NIVEIS.map(({ nome, mediana, registros }) => (
            <TabsContent key={nome} value={nome}>
              <p className="text-base text-muted-foreground">
                Mediana anual, {nome.toLowerCase()}
              </p>
              <p className="mt-2 titulo text-[clamp(2.5rem,6vw,4.5rem)] tabular-nums">
                US$ {numero(mediana)}
              </p>
              <p className="mt-2 text-base text-muted-foreground">
                {numero(registros)} registros
              </p>
            </TabsContent>
          ))}
          <div aria-hidden="true" className="mt-8 grid gap-3">
            {NIVEIS.map(({ nome, mediana }) => (
              <div
                key={nome}
                className="grid grid-cols-[5.5rem_1fr] items-center gap-3 text-sm sm:text-base"
              >
                <span>{nome}</span>
                <span
                  className={
                    "h-5 rounded-r-sm transition-colors " +
                    (nome === escolhido ? "bg-primary" : "bg-[#3b5f5c]")
                  }
                  style={{ width: `${(mediana / MAIOR) * 100}%` }}
                />
              </div>
            ))}
          </div>
        </Tela>
        <Teclas
          aria-label="Senioridade"
          className="mt-1 grid grid-cols-2 sm:flex"
        >
          {NIVEIS.map(({ nome }) => (
            <Tecla key={nome} value={nome}>
              {nome}
            </Tecla>
          ))}
        </Teclas>
      </Tabs>
      <TextoProjeto
        titulo="Quanto ganha quem trabalha com dados?"
        tecnologias="Python, Streamlit, pandas, Plotly"
        links={[
          {
            nome: "Ver o código",
            href: "https://github.com/Lazaro9850/imersao_dados_python",
          },
        ]}
      >
        <p>
          Um dashboard com 133 mil registros de salários responde. Dá para
          filtrar por ano, senioridade e contrato, e comparar o mesmo cargo
          entre países.
        </p>
        <p>
          A maior parte dos registros é dos Estados Unidos, e o painel avisa
          isso logo no começo.
        </p>
      </TextoProjeto>
    </Faixa>
  )
}
