"use client"

import { useEffect } from "react"

export function Enxame() {
  useEffect(() => {
    const html = document.documentElement
    if (!html.classList.contains("monta") && !html.classList.contains("enxame")) return
    let parar: (() => void) | undefined
    let cancelado = false
    html.classList.add("monta")
    import("@/lib/enxame/enxame")
      .then(({ iniciaEnxame }) => {
        if (!cancelado) parar = iniciaEnxame()
      })
      .catch(() => html.classList.remove("monta"))
    return () => {
      cancelado = true
      parar?.()
    }
  }, [])

  return null
}
