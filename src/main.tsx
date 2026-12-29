import { createRoot, hydrateRoot } from "react-dom/client"

import "./index.css"
import { Raiz } from "@/raiz"

const elemento = document.getElementById("root")!
// Na versão publicada o HTML já vem pronto; em desenvolvimento, começa vazio.
if (elemento.hasChildNodes()) hydrateRoot(elemento, <Raiz />)
else createRoot(elemento).render(<Raiz />)
