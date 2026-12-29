import { PERFIL, PROJETOS, TECNOLOGIAS, TRAJETORIA } from "@/dados"

/** Versão de uma página A4: só aparece ao imprimir ou salvar em PDF. */
export function Curriculo() {
  return (
    <article
      id="curriculo"
      className="hidden text-[10pt] leading-snug text-black print:block"
    >
      <h1 className="text-[26pt] leading-none font-black tracking-tight">
        {PERFIL.nome}
      </h1>
      <p className="mt-1.5 text-[13pt] font-semibold">{PERFIL.titulo}</p>
      <p className="mt-2">
        {PERFIL.telefone} | {PERFIL.email} |{" "}
        {PERFIL.site.replace("https://", "")}
        <br />
        {PERFIL.github.replace("https://", "")} |{" "}
        {decodeURI(PERFIL.linkedin).replace("https://www.", "")}
      </p>

      <h2 className="mt-5 border-b-2 border-black pb-1 text-[13pt] font-bold">
        Experiência e formação
      </h2>
      {TRAJETORIA.map(({ titulo, lugar, situacao, texto }) => (
        <div key={lugar} className="mt-2.5 flex justify-between gap-4">
          <div>
            <h3 className="font-bold">{titulo}</h3>
            <p>
              {lugar}. {texto}
            </p>
          </div>
          <p className="shrink-0">{situacao}</p>
        </div>
      ))}

      <h2 className="mt-5 border-b-2 border-black pb-1 text-[13pt] font-bold">
        Linguagens e ferramentas
      </h2>
      <p className="mt-3">No dia a dia: {TECNOLOGIAS.diaADia.join(", ")}.</p>
      <p>
        Nos projetos:{" "}
        {[...TECNOLOGIAS.nosProjetos, ...TECNOLOGIAS.desafios].join(", ")}.
      </p>
      <p>Outras: {TECNOLOGIAS.outras.join(", ")}.</p>

      <h2 className="mt-5 border-b-2 border-black pb-1 text-[13pt] font-bold">
        Projetos
      </h2>
      {PROJETOS.map(
        ({ nome, descricao, destaque, detalhes, tecnologias, links }) => (
          <div key={nome} className="mt-2.5 break-inside-avoid">
            <h3 className="font-bold">
              {nome}: {destaque}
            </h3>
            <p>
              {descricao} {detalhes}
            </p>
            <p className="mt-0.5 text-[9.5pt]">
              {tecnologias.join(", ")}.{" "}
              {links.at(-1)!.href.replace("https://", "")}
            </p>
          </div>
        )
      )}
    </article>
  )
}
