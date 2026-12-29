import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { Volume2Icon, VolumeXIcon } from "lucide-react"
import { useReducedMotion, type MotionValue } from "motion/react"

import { TECLADO } from "@/dados"
import { adormecerSom, ligarSom, ouvirSom, somLigado, tocar } from "@/lib/som"
import type { criarTeclado } from "@/lib/teclado"
import { cn } from "@/lib/utils"

const ONDE = new Map(TECLADO.flat().map(({ nome, onde }) => [nome, onde]))

/** Teclado em 3D: cada tecla é uma tecnologia e conta onde ela foi usada. */
export function Teclado({
  perto,
  muda,
  className,
}: {
  /** Já vale a pena baixar o 3D. */
  perto: boolean
  /** Ponto da mudança de tela: o teclado se monta no fim dela. */
  muda: MotionValue<number>
  className?: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [teclado, setTeclado] =
    useState<Awaited<ReturnType<typeof criarTeclado>>>()
  const [falhou, setFalhou] = useState(false)
  const [tecla, setTecla] = useState<string | null>(null)
  const calmo = Boolean(useReducedMotion())
  const som = useSyncExternalStore(ouvirSom, somLigado, () => true)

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
    const montar = (m: number) =>
      teclado.montar(Math.min(1, Math.max(0, (m - 1.58) / 0.4)))
    montar(muda.get())
    return muda.on("change", montar)
  }, [teclado, muda])

  return (
    <div className={cn("flex flex-col", className)}>
      {falhou ? (
        // Sem 3D, as mesmas teclas em versão plana.
        <div
          aria-hidden="true"
          className="m-auto grid w-[min(88%,34rem)] gap-1.5 rounded-2xl bg-royal p-3"
        >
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
          aria-hidden="true"
          className="pointer-events-auto min-h-0 w-full flex-1"
        />
      )}
      <div className="flex shrink-0 items-center justify-center gap-2 px-[4vw]">
        <p
          aria-hidden="true"
          className="text-lg/tight font-medium max-[22.4rem]:text-base/tight md:text-2xl/tight larga:text-[clamp(1.05rem,1.35vw,1.5rem)]/tight baixa:text-base/tight"
        >
          {tecla ? (
            <>
              <strong className="font-extrabold">{tecla}:</strong>{" "}
              {ONDE.get(tecla)}
            </>
          ) : (
            "Aperte uma tecla e veja onde usei"
          )}
        </p>
        {!falhou && (
          <button
            type="button"
            aria-pressed={som}
            aria-label="Som do teclado"
            title={som ? "Desligar o som" : "Ligar o som"}
            onClick={() => {
              ligarSom(!som)
              // Ao ligar, já toca: dá para conferir na hora.
              if (som) adormecerSom()
              else tocar("apertar", 1)
            }}
            className="pointer-events-auto grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-tinta hover:text-papel"
          >
            {som ? (
              <Volume2Icon aria-hidden="true" className="size-5" />
            ) : (
              <VolumeXIcon aria-hidden="true" className="size-5" />
            )}
          </button>
        )}
      </div>
    </div>
  )
}
