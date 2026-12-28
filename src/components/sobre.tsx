import { Faixa } from "@/components/projeto"
import foto from "@/img/lazaro.jpg"

const FERRAMENTAS = [
  ["Back-end", "Python, Java, Django, Django REST"],
  ["Front-end", "HTML, CSS, JavaScript"],
  ["Dados e ferramentas", "PostgreSQL, Git"],
]

export function Sobre() {
  return (
    <section id="sobre" className="border-t bg-secondary dark:bg-[#232726]">
      <Faixa className="grid items-center gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
        <img
          src={foto}
          width={775}
          height={1272}
          loading="lazy"
          alt="Lázaro sorrindo em frente ao espelho, de camisa branca e com o paletó no ombro"
          className="aspect-[4/5] w-full max-w-sm rounded-xl border-8 border-[var(--moldura)] object-cover object-[50%_62%]"
        />
        <div>
          <h2 className="titulo text-[clamp(2rem,3.6vw,3.25rem)]">
            Gosto de ver como cada linguagem resolve.
          </h2>
          <p className="mt-5 max-w-[56ch] text-lg/relaxed text-muted-foreground">
            Comparo linguagens para entender o que cada uma faz melhor. Meu foco
            é programação e construção de lógica.
          </p>
          <dl className="mt-10">
            {FERRAMENTAS.map(([area, itens]) => (
              <div
                key={area}
                className="grid gap-1 border-t border-input py-4 sm:grid-cols-[12rem_1fr]"
              >
                <dt className="text-muted-foreground">{area}</dt>
                <dd className="text-lg font-medium">{itens}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Faixa>
    </section>
  )
}
