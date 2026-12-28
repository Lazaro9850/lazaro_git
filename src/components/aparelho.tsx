import type { ComponentProps } from "react"
import { Tabs as TabsBase } from "@base-ui/react/tabs"

import { cn } from "@/lib/utils"

/** Tela escura com moldura: o único lugar da página que usa o ciano. */
export function Tela({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "tela overflow-hidden rounded-xl border-8 border-[var(--moldura)]",
        className
      )}
      {...props}
    />
  )
}

/** Fileira de teclas físicas. São abas de verdade: Tab entra, setas trocam. */
export function Teclas({ className, ...props }: TabsBase.List.Props) {
  return (
    <TabsBase.List
      activateOnFocus
      className={cn("flex flex-wrap gap-2.5", className)}
      {...props}
    />
  )
}

/** A tecla escolhida fica afundada e com a luz acesa. */
export function Tecla({ className, children, ...props }: TabsBase.Tab.Props) {
  return (
    <TabsBase.Tab
      className={cn(
        "group/tecla flex h-12 items-center gap-2.5 rounded-md border bg-card px-4 text-base font-medium whitespace-nowrap text-card-foreground outline-none",
        "shadow-[0_4px_0_var(--borda-tecla)] transition-[translate,box-shadow] duration-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "active:translate-y-1 active:shadow-none data-active:translate-y-1 data-active:shadow-none",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="size-2.5 rounded-full border-2 border-[var(--moldura)] group-data-active/tecla:bg-[#5fe3e8] dark:border-muted-foreground"
      />
      {children}
    </TabsBase.Tab>
  )
}
