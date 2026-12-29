import { useSyncExternalStore } from "react"

import { PROJETOS, TIME } from "@/dados"

export type Figurinha = {
  id: string
  codigo: string
  nome: string
  /** Seção do álbum onde ela fica colada. */
  secao: string
  especial?: boolean
  paisagem?: boolean
}

/** Todas as figurinhas do álbum, menos a do visitante. */
export const FIGURINHAS: Figurinha[] = [
  {
    id: "lazaro",
    codigo: "LAZ 1",
    nome: "Lázaro Gabriel",
    secao: "carreira",
    especial: true,
  },
  {
    id: "mupi",
    codigo: "CAR 1",
    nome: "MUPI Systems",
    secao: "carreira",
    especial: true,
  },
  {
    id: "unimontes",
    codigo: "CAR 2",
    nome: "Unimontes",
    secao: "carreira",
    especial: true,
  },
  {
    id: "proz",
    codigo: "CAR 3",
    nome: "PROZ",
    secao: "carreira",
    especial: true,
  },
  ...TIME.map(({ id, nome, numero }) => ({
    id,
    codigo: `TEC ${numero}`,
    nome,
    secao: "escalacao",
  })),
  ...PROJETOS.map(({ id, nome }, i) => ({
    id,
    codigo: `PRO ${i + 1}`,
    nome,
    secao: "projetos",
    paisagem: true,
  })),
]

export const VOCE = "voce"
export const TOTAL = FIGURINHAS.length + 1

export const figurinha = (id: string) => FIGURINHAS.find((f) => f.id === id)!

let coladas: ReadonlySet<string> = new Set()
const ouvintes = new Set<() => void>()

export function colar(...ids: string[]) {
  if (ids.every((id) => coladas.has(id))) return
  coladas = new Set([...coladas, ...ids])
  ouvintes.forEach((avisar) => avisar())
}

function assinar(avisar: () => void) {
  ouvintes.add(avisar)
  return () => {
    ouvintes.delete(avisar)
  }
}

export const useColadas = () => useSyncExternalStore(assinar, () => coladas)
