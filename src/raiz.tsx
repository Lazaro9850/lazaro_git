import { StrictMode } from "react"
import { MotionConfig } from "motion/react"

import App from "@/App"
import { Toaster } from "@/components/ui/toast"

/** Tudo o que envolve o site, igual no navegador e na geração do HTML. */
export function Raiz() {
  return (
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <Toaster>
          <App />
        </Toaster>
      </MotionConfig>
    </StrictMode>
  )
}
