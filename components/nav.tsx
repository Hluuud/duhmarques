"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"

const items = [
  { id: "projetos", label: "Projetos" },
  { id: "skills", label: "Skills" },
  { id: "sobre", label: "Sobre Mim" },
  { id: "contato", label: "Contato" },
]

export function Nav() {
  const [active, setActive] = useState("inicio")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: "-35% 0px -60% 0px" },
    )
    for (const id of ["inicio", ...items.map((i) => i.id)]) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-fio bg-background/85 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-5 min-[761px]:px-8">
        <a href="#inicio" className="sel flex min-h-11 items-center gap-2.5">
          <span aria-hidden className="grid size-8 place-items-center rounded-lg border border-fio-forte bg-black">
            <svg viewBox="0 0 32 32" className="size-full">
              <path d="M4 7h4v14h4.5v4H4Z" fill="var(--texto)" />
              <path d="M14 7h4l2.5 8 2.5-8h4v18h-3.5V15l-2 6h-2l-2-6v10H14Z" fill="var(--vermelho)" />
            </svg>
          </span>
          <span className="font-cond text-xl tracking-wide">
            LUIZ<span className="pq" />
          </span>
        </a>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 min-[961px]:flex">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className="sel relative flex min-h-11 items-center text-sm font-semibold text-texto-2 transition-colors hover:text-texto aria-[current]:text-texto"
              >
                {item.label}
                {active === item.id && (
                  <span aria-hidden className="absolute -right-2.5 top-3.5 size-1.5 bg-vermelho" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contato" className="sel flex min-h-11 items-center gap-1.5 text-sm font-bold">
          <span>Vamos conversar</span>
          <ArrowUpRight className="size-4 text-vermelho-texto" />
        </a>
      </div>
    </nav>
  )
}
