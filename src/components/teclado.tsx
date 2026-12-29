import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"

import { TECLADO } from "@/dados"
import type { criarTeclado } from "@/lib/teclado"
import { cn } from "@/lib/utils"

const ONDE = new Map(TECLADO.flat().map(({ nome, onde }) => [nome, onde]))

/** Teclado em 3D: cada tecla é uma tecnologia e conta onde ela foi usada. */
export function Teclado({
  perto,
  visivel,
  className,
}: {
  /** Já vale a pena baixar o 3D. */
  perto: boolean
  visivel: boolean
  className?: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [teclado, setTeclado] =
    useState<Awaited<ReturnType<typeof criarTeclado>>>()
  const [falhou, setFalhou] = useState(false)
  const [tecla, setTecla] = useState<string | null>(null)
  const calmo = Boolean(useReducedMotion())

  useEffect(() => {
    if (!perto) return
    let ativo = true
    let criado: typeof teclado
    import("@/lib/teclado")
      .then(({ criarTeclado }) =>
        criarTeclado(ref.current!, TECLADO, { calmo, aoApertar: setTecla })
      )
      .then((novo) => {
        criado = novo
        if (ativo) setTeclado(novo)
        else novo.destruir()
      })
      .catch(() => ativo && setFalhou(true))
    return () => {
      ativo = false
      criado?.destruir()
    }
  }, [perto, calmo])

  useEffect(() => {
    if (!teclado) return
    // Na saída, espera a cena sumir para parar de desenhar.
    const espera = setTimeout(
      () => teclado.ligar(visivel),
      visivel ? (calmo ? 0 : 1700) : 1200
    )
    return () => clearTimeout(espera)
  }, [teclado, visivel, calmo])

  return (
    <div aria-hidden="true" className={cn("flex flex-col", className)}>
      {falhou ? (
        // Sem 3D, as mesmas teclas em versão plana.
        <div className="m-auto grid w-[min(88%,34rem)] gap-1.5 rounded-2xl bg-royal p-3">
          {TECLADO.map((fileira) => (
            <div key={fileira[0].nome} className="flex gap-1.5">
              {fileira.map(({ nome, tamanho, tom }) => (
                <span
                  key={nome}
                  style={{ flexGrow: tamanho, flexBasis: 0 }}
                  className={cn(
                    "grid h-11 place-items-center rounded-lg text-sm font-extrabold sm:h-16 sm:text-lg baixa:h-11",
                    tom === "escuro"
                      ? "bg-tinta text-papel"
                      : tom === "celeste"
                        ? "bg-celeste"
                        : "bg-papel"
                  )}
                >
                  {nome}
                </span>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <canvas
          ref={ref}
          className="pointer-events-auto min-h-0 w-full flex-1"
        />
      )}
      <p className="shrink-0 px-[4vw] text-center text-lg/tight font-medium md:text-2xl/tight larga:text-[clamp(1.05rem,1.35vw,1.5rem)]/tight">
        {tecla ? (
          <>
            <strong className="font-extrabold">{tecla}:</strong>{" "}
            {ONDE.get(tecla)}
          </>
        ) : (
          "Aperte uma tecla e veja onde usei"
        )}
      </p>
    </div>
  )
}
