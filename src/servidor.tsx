import { renderToString } from "react-dom/server"

import { Raiz } from "@/raiz"

export const gerar = () => renderToString(<Raiz />)
