import { Espaco } from "@/components/figurinha"
import { Pagina } from "@/components/pagina"
import { PERFIL, TRAJETORIA } from "@/dados"

const FICHA = [
  ["Joga como", PERFIL.titulo],
  ["Time atual", "MUPI Systems"],
  ["Estuda na", "Unimontes"],
]

export function Carreira() {
  return (
    <Pagina
      id="carreira"
      titulo="Carreira"
      texto="Um time atual, uma faculdade em andamento e um curso técnico já no currículo."
      className="bg-chiclete"
    >
      <div className="grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="mx-auto w-full max-w-md">
          <Espaco
            id="lazaro"
            alt="Lázaro Gabriel de camisa branca, com o paletó no ombro"
            giro={-2.5}
          />
          <dl className="mt-10 grid grid-cols-[auto_1fr] gap-x-5 text-lg">
            {FICHA.map(([nome, valor]) => (
              <div
                key={nome}
                className="col-span-2 grid grid-cols-subgrid border-t-2 border-tinta py-2.5"
              >
                <dt>{nome}</dt>
                <dd className="font-bold">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ol className="grid content-between gap-12">
          {TRAJETORIA.map(({ id, tipo, titulo, lugar, situacao }, i) => (
            <li
              key={id}
              className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-5 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] sm:gap-10 lg:odd:mr-10 lg:even:ml-10"
            >
              <Espaco id={id} giro={[3, -3, 2][i]} />
              <div>
                <p className="text-lg">
                  {tipo},{" "}
                  <span className="font-bold">{situacao.toLowerCase()}</span>
                </p>
                <h3 className="mt-1 text-[1.35rem]/tight font-extrabold tracking-tight text-balance sm:text-4xl/tight">
                  {titulo}
                </h3>
                <p className="mt-2 text-lg">{lugar}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Pagina>
  )
}
