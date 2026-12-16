"use client"

import { useState } from "react"
import { ArrowUpRight, Github, Search } from "lucide-react"
import { Reveal } from "@/components/reveal"

const projects = [
  {
    title: "Smart Monitoring & Auto-Healing Platform",
    category: "Automação",
    description:
      "Plataforma de observabilidade containerizada que integra Zabbix, Prometheus e Grafana para monitoramento de infraestrutura e coleta de métricas, com automações via n8n que respondem a incidentes sozinhas — reiniciando serviços com falha e disparando alertas sem intervenção manual. Todo o stack sobe com um único docker-compose up -d.",
    tags: ["Docker", "Zabbix", "Prometheus", "Grafana", "n8n"],
    github: "https://github.com/Hluuud/Smart-Monitoring",
    demo: null,
  },
  {
    title: "TalentHub",
    category: "Web",
    description:
      "Plataforma de gestão de talentos e recrutamento, com dashboards interativos para acompanhar candidatos e vagas em tempo real. Construída com Next.js e React, componentes acessíveis via shadcn/ui e cobertura de testes end-to-end com Playwright.",
    tags: ["Next.js", "React", "shadcn/ui", "Recharts", "Playwright"],
    github: "https://github.com/Hluuud/TalentHub",
    demo: "https://talent-hub-vexis.vercel.app/",
  },
  {
    title: "Fila de Espera",
    category: "Web",
    description:
      "Sistema de gerenciamento de filas de espera que consulta uma API externa para organizar e acompanhar o atendimento em tempo real, com formulários validados (React Hook Form + Zod) e visualização de dados via Recharts.",
    tags: ["Next.js", "React Hook Form", "Zod", "API REST"],
    github: "https://github.com/Hluuud/Fila_de_Espera",
    demo: null,
  },
  {
    title: "LP Advogados",
    category: "Web",
    description:
      "Landing page institucional para escritório de advocacia, focada em performance e conversão, construída com Next.js e Tailwind CSS, com Vercel Analytics para acompanhar o comportamento dos visitantes.",
    tags: ["Next.js", "Tailwind CSS", "Landing Page"],
    github: "https://github.com/Hluuud/lp-advogados",
    demo: "https://advogados-vexis.vercel.app/",
  },
]

const abas = ["Todos", "Automação", "Web"]

const normaliza = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

export function Projects() {
  const [aba, setAba] = useState("Todos")
  const [busca, setBusca] = useState("")

  const q = normaliza(busca.trim())
  const visiveis = projects.filter((p) => !q || normaliza([p.title, p.category, ...p.tags].join(" ")).includes(q))
  const nenhum = !visiveis.some((p) => aba === "Todos" || p.category === aba)

  return (
    <section id="projetos" data-montagem className="border-t border-fio py-20 min-[761px]:py-28">
      <div className="conteiner">
        <Reveal>
          <p data-camada="texto" className="rotulo">01 / Projetos selecionados</p>
          <h2 data-camada="titulo" data-ajusta="120,30" className="titulo-grot mt-4">
            Alguns dos meus
            <br />
            trabalhos recentes<span className="pq" />
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-4 border-b border-fio min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between">
          <div data-camada="bloco" data-teste="1,0" className="flex gap-6">
            {abas.map((nome) => (
              <button
                key={nome}
                type="button"
                aria-pressed={aba === nome}
                onClick={() => setAba(nome)}
                className="sel min-h-11 border-b-2 border-transparent text-sm font-semibold text-texto-2 transition-colors hover:text-texto aria-pressed:border-vermelho aria-pressed:text-texto"
              >
                {nome}
              </button>
            ))}
          </div>
          <label data-camada="bloco" className="mb-3 flex min-h-11 items-center gap-2 rounded-md border border-fio-forte px-3 text-texto-3 focus-within:border-vermelho min-[761px]:mb-2 min-[761px]:w-72">
            <Search className="size-4" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              aria-label="Buscar projeto"
              placeholder="Buscar por nome ou tecnologia"
              className="min-w-0 flex-1 bg-transparent text-base text-texto outline-none placeholder:text-texto-3"
            />
          </label>
        </div>

        {nenhum ? (
          <div className="py-16 text-center">
            <p className="text-texto-2">Nenhum projeto encontrado.</p>
            <button
              type="button"
              onClick={() => {
                setBusca("")
                setAba("Todos")
              }}
              className="sel mt-3 min-h-11 text-sm font-bold text-vermelho-texto"
            >
              Limpar a busca
            </button>
          </div>
        ) : (
          <div data-duplica className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 min-[761px]:mx-0 min-[761px]:grid min-[761px]:grid-cols-2 min-[761px]:gap-6 min-[761px]:overflow-visible min-[761px]:px-0 min-[761px]:pb-0">
            {visiveis.map((project) => {
              const fora = aba !== "Todos" && project.category !== aba
              return (
                <article
                  data-camada="bloco"
                  key={project.title}
                  inert={fora}
                  className={`group flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-fio bg-superficie transition-opacity duration-300 min-[761px]:w-auto ${fora ? "opacity-25" : ""}`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-black">
                    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(120%_90%_at_80%_0%,rgb(232_38_28/28%),transparent_60%)] px-6 pb-4 pt-11 transition-transform duration-500 group-hover:scale-[1.035]">
                      <p className="text-balance text-center font-cond text-2xl uppercase leading-none text-texto min-[761px]:text-3xl min-[1100px]:text-5xl">
                        {project.title}
                      </p>
                    </div>
                    <span className="absolute left-3 top-3 rounded-full border border-fio-forte bg-black/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-texto-2">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-4 p-5 min-[761px]:p-6">
                    <div className="flex items-baseline gap-4">
                      <span className="font-cond text-5xl leading-none text-vermelho-texto">
                        {String(projects.indexOf(project) + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-xl font-extrabold leading-tight tracking-[-0.03em]">{project.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-texto-2">{project.description}</p>
                    <ul className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li key={tag} className="rounded-full border border-fio-forte px-3 py-1 text-xs text-texto-2">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex items-center gap-6 border-t border-fio pt-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sel inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-texto-2 transition-colors hover:text-vermelho-texto"
                      >
                        <Github className="size-4" />
                        <span>Código</span>
                      </a>
                      {project.demo ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sel inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-texto-2 transition-colors hover:text-vermelho-texto"
                        >
                          <span>Demo</span>
                          <ArrowUpRight className="size-4" />
                        </a>
                      ) : (
                        <span className="text-sm text-texto-3">Demo em breve</span>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
