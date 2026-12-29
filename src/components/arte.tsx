import type { ReactNode } from "react"

import { PROJETOS, TIME } from "@/dados"
import foto from "@/img/lazaro.jpg"
import { cn } from "@/lib/utils"

const CAMISA =
  "M42 10 18 21 4 50l19 10 9-12v62h56V48l9 12 19-10-14-29-24-11q-18 15-36 0Z"

export function Camisa({
  numero,
  goleiro,
  capitao,
  className,
}: {
  numero: number
  goleiro?: boolean
  capitao?: boolean
  className?: string
}) {
  const corpo = goleiro ? "#d6f24a" : "#ff5436"
  const texto = goleiro ? "#1d0f3a" : "#ffffff"
  return (
    <svg viewBox="-6 -2 132 124" aria-hidden="true" className={className}>
      <path
        d={CAMISA}
        fill="#fff"
        stroke="#fff"
        strokeWidth="11"
        strokeLinejoin="round"
      />
      <path d={CAMISA} fill={corpo} />
      {/* Mangas e gola */}
      <path
        d="M18 21 4 50l19 10 9-12V15ZM102 21l14 29-19 10-9-12V15Z"
        fill="#1d0f3a"
      />
      <path
        d="M42 10q18 15 36 0"
        fill="none"
        stroke="#1d0f3a"
        strokeWidth="5"
      />
      <text
        x="60"
        y="87"
        textAnchor="middle"
        fill={texto}
        fontSize="62"
        fontWeight="900"
        style={{ fontStretch: "75%" }}
      >
        {numero}
      </text>
      {capitao && (
        <g transform="rotate(28 105 42)">
          <rect x="96" y="35" width="19" height="13" rx="2" fill="#d6f24a" />
          <text
            x="105.5"
            y="45.5"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            fill="#1d0f3a"
          >
            C
          </text>
        </g>
      )}
    </svg>
  )
}

/* Escudos inventados para o álbum: não são os logotipos das instituições. */
const ESCUDOS: Record<string, { fundo: string; desenho: ReactNode }> = {
  mupi: {
    fundo: "bg-lima",
    desenho: (
      <>
        <path
          d="M50 4 92 16v36c0 24-18 38-42 46C26 90 8 76 8 52V16Z"
          fill="#1d0f3a"
        />
        <path
          d="M50 12 85 22v30c0 19-14 31-35 38-21-7-35-19-35-38V22Z"
          fill="#ff5436"
        />
        <path
          d="M15 58 85 26v26c0 4-.6 7-1.800 10L26 78c-7-7-11-14-11-24Z"
          fill="#fff"
        />
        <text
          x="50"
          y="62"
          textAnchor="middle"
          fontSize="21"
          fontWeight="900"
          fill="#1d0f3a"
          transform="rotate(-20 50 56)"
        >
          MUPI
        </text>
        <path
          d="m41 24-6 6 6 6m18-12 6 6-6 6M53 22l-6 16"
          fill="none"
          stroke="#fff"
          strokeWidth="3.500"
        />
      </>
    ),
  },
  unimontes: {
    fundo: "bg-ceu",
    desenho: (
      <>
        <circle cx="50" cy="50" r="46" fill="#1d0f3a" />
        <circle cx="50" cy="50" r="40" fill="#fff" />
        <clipPath id="disco">
          <circle cx="50" cy="50" r="40" />
        </clipPath>
        <g clipPath="url(#disco)">
          <circle cx="66" cy="30" r="9" fill="#ff5436" />
          <path d="m4 66 28-34 18 22 12-13 34 27v32H4Z" fill="#0c7a41" />
          <path d="M4 64h92v40H4Z" fill="#1d0f3a" />
        </g>
        <text
          x="50"
          y="76"
          textAnchor="middle"
          fontSize="11.500"
          fontWeight="900"
          fill="#fff"
        >
          Unimontes
        </text>
      </>
    ),
  },
  proz: {
    fundo: "bg-chiclete",
    desenho: (
      <>
        <path d="M50 3 91 26v48L50 97 9 74V26Z" fill="#1d0f3a" />
        <path d="m50 12 33 19v38L50 88 17 69V31Z" fill="#a9dcff" />
        <path d="M17 50h66v19L50 88 17 69Z" fill="#fff" />
        <path
          d="m37 27 9 8-9 8m13 1h13"
          fill="none"
          stroke="#1d0f3a"
          strokeWidth="5"
        />
        <text
          x="50"
          y="68"
          textAnchor="middle"
          fontSize="18"
          fontWeight="900"
          fill="#1d0f3a"
        >
          PROZ
        </text>
      </>
    ),
  },
}

/** Um quadrado por problema: os preenchidos também foram resolvidos em Java. */
function Problemas() {
  return (
    <div className="flex size-full flex-col justify-center gap-[3cqw] bg-lima p-[6cqw]">
      <div className="grid grid-cols-16 gap-[0.8cqw]">
        {Array.from({ length: 64 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "aspect-[4/5] rounded-[0.6cqw] border-[0.5cqw] border-tinta",
              i < 27 ? "bg-tinta" : "bg-papel"
            )}
          />
        ))}
      </div>
      <p className="flex justify-between text-[3.6cqw] leading-none font-bold">
        <span>27 em Python e Java</span>
        <span>37 só em Python</span>
      </p>
    </div>
  )
}

/** O desenho de dentro de cada figurinha. */
export function Arte({ id, alt = "" }: { id: string; alt?: string }) {
  if (id === "lazaro") {
    return (
      // O metalizado fica só na moldura: a foto mantém as cores originais.
      <div className="size-full moldura p-[3cqw]">
        <div className="size-full overflow-hidden rounded-[1cqw]">
          <img
            src={foto}
            alt={alt}
            draggable={false}
            className="size-full scale-115 object-cover object-[50%_62%]"
          />
        </div>
      </div>
    )
  }
  if (id in ESCUDOS) {
    const { fundo, desenho } = ESCUDOS[id]
    return (
      <div className={cn("flex size-full items-center justify-center", fundo)}>
        <div className="absolute inset-0 reticula" />
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="relative w-[78%]"
        >
          {desenho}
        </svg>
      </div>
    )
  }
  const jogador = TIME.find((j) => j.id === id)
  if (jogador) {
    return (
      <div className="flex size-full items-center justify-center bg-campo">
        <div className="absolute inset-0 reticula [--ponto:#ffffff22]" />
        <Camisa
          numero={jogador.numero}
          capitao={jogador.numero === 10}
          goleiro={jogador.numero === 1}
          className="relative w-[88%]"
        />
      </div>
    )
  }
  const projeto = PROJETOS.find((p) => p.id === id)
  return projeto?.imagem ? (
    <img
      src={projeto.imagem}
      alt={alt}
      draggable={false}
      className="size-full object-cover object-left-top"
    />
  ) : (
    <Problemas />
  )
}
