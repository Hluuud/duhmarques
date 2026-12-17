"use client"

import { useState } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Search } from "lucide-react"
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
    image: "/img/proj-smart-monitoring.webp",
  },
  {
    title: "Academia Mega Gym",
    category: "Web",
    description:
      "Site da Academia Mega Gym, de Descalvado (SP), adaptado de um projeto autoral. Uma anilha 3D, desenhada ao vivo por um shader próprio (WebGL2, sem Three.js), acompanha a rolagem e assume a forma do equipamento de cada seção, com planos, horários e aula experimental.",
    tags: ["Vite", "WebGL2", "GLSL", "Lenis"],
    github: "https://github.com/Hluuud/PortfolioAcademia",
    demo: "https://academia-mega-gym.vercel.app/",
    image: "/img/proj-megagym.webp",
  },
  {
    title: "Dentech",
    category: "Sistemas",
    description:
      "Sistema de gestão para clínicas odontológicas (em andamento). Dashboard com receita, pacientes ativos, consultas e inadimplência, mais agenda, prontuários, financeiro, estoque, lembretes e relatórios.",
    tags: ["ERP", "Dashboard", "Gestão de pacientes"],
    github: null,
    demo: "https://v0-dentech.vercel.app/dashboard",
    image: "/img/proj-dentech.webp",
  },
  {
    title: "Vitória Lio Advocacia",
    category: "Web",
    description:
      "Site institucional de uma advogada autônoma, com a proposta \"Direito é sobre pessoas\": apresenta as quatro áreas de atuação (família e sucessões, contratos, trabalho e consultoria empresarial), os princípios de atendimento e a abertura animada.",
    tags: ["Site institucional", "Animações", "Responsivo"],
    github: null,
    demo: "https://advocacialio.vercel.app/",
    image: "/img/proj-lio.webp",
  },
  {
    title: "Garimpo",
    category: "Sistemas",
    description:
      "Sistema de controle operacional de compra e revenda de produtos usados. Acompanha cada item do estoque até a venda (em preparação, anunciado, reservado, vendido), com busca por código, caixa e visão financeira.",
    tags: ["Controle de estoque", "Caixa", "Financeiro"],
    github: null,
    demo: "https://garimpo.cloud/",
    image: "/img/proj-garimpo.webp",
  },
  {
    title: "Garagem Rock Fit CRM",
    category: "Sistemas",
    description:
      "Sistema de gestão (CRM) da Garagem Rock Fit, academia que existe desde 2017. Dashboard com alunos, matrículas e receita, além de planos, treinos, financeiro, despesas, produtos e controle de acesso por perfil, com tema claro e escuro.",
    tags: ["CRM", "Dashboard", "Controle de acesso"],
    github: null,
    demo: "https://garagemrockfit.com.br/",
    image: "/img/proj-garagem.webp",
  },
  {
    title: "TalentHub",
    category: "Web",
    description:
      "Plataforma de gestão de talentos e recrutamento, com dashboards interativos para acompanhar candidatos e vagas em tempo real. Construída com Next.js e React, componentes acessíveis via shadcn/ui e cobertura de testes end-to-end com Playwright.",
    tags: ["Next.js", "React", "shadcn/ui", "Recharts", "Playwright"],
    github: "https://github.com/Hluuud/TalentHub",
    demo: "https://talent-hub-vexis.vercel.app/",
    image: "/img/proj-talenthub.webp",
  },
  {
    title: "Ceface Odontologia",
    category: "Web",
    description:
      "Protótipo de site para a Ceface, clínica de odontologia e fonoaudiologia em Jaú (SP). Um dente em corte que se percorre ao rolar a página e que, no fim, vira o botão de agendamento. Feito sem frameworks nem build.",
    tags: ["HTML", "CSS scroll-driven", "JavaScript"],
    github: "https://github.com/Hluuud/CEFACE_Site",
    demo: "https://ceface-prototipo.vercel.app/",
    image: "/img/proj-ceface.webp",
  },
  {
    title: "Autoatendimento Lanchonete",
    category: "Sistemas",
    description:
      "Sistema de autoatendimento para a Lanchonete do Gordinho: o cliente vê o cardápio, monta o carrinho, faz o pedido e acompanha o andamento dele.",
    tags: ["Autoatendimento", "Cardápio digital", "Pedidos"],
    github: null,
    demo: "https://v0-lanchonete-do-gordinho.vercel.app/",
    image: "/img/proj-gordinho.webp",
  },
  {
    title: "Vasconselos Advogados",
    category: "Web",
    description:
      "Landing page institucional para o escritório Vasconselos & Associados, focada em performance e conversão, construída com Next.js e Tailwind CSS, com Vercel Analytics para acompanhar o comportamento dos visitantes.",
    tags: ["Next.js", "Tailwind CSS", "Landing Page"],
    github: "https://github.com/Hluuud/lp-advogados",
    demo: "https://advogados-vexis.vercel.app/",
    image: "/img/proj-lp-advogados.webp",
  },
  {
    title: "Fila de Espera",
    category: "Web",
    description:
      "Painel de controle da fila de veículos de uma mineração. Consulta uma API externa e mostra cada etapa do atendimento (triagem, análise, liberação) em carrossel, com status por cor e total de veículos, atualizado sozinho a cada 5 minutos.",
    tags: ["Next.js", "React Hook Form", "Zod", "API REST"],
    github: "https://github.com/Hluuud/Fila_de_Espera",
    demo: "https://v0-tela-de-fila-de-espera.vercel.app/",
    image: "/img/proj-fila.webp",
  },
]

const abas = ["Todos", "Automação", "Web", "Sistemas"]

const POR_PAGINA = 9

const normaliza = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

export function Projects() {
  const [aba, setAba] = useState("Todos")
  const [busca, setBusca] = useState("")

  const [pagina, setPagina] = useState(1)

  const q = normaliza(busca.trim())
  const filtrados = projects.filter(
    (p) => (aba === "Todos" || p.category === aba) && (!q || normaliza([p.title, p.category, ...p.tags].join(" ")).includes(q)),
  )
  const nenhum = filtrados.length === 0
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA))
  const paginaAtual = Math.min(pagina, totalPaginas)
  const visiveis = filtrados.slice((paginaAtual - 1) * POR_PAGINA, paginaAtual * POR_PAGINA)

  const irPara = (n: number) => {
    setPagina(n)
    document.getElementById("projetos")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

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
                onClick={() => {
                  setAba(nome)
                  setPagina(1)
                }}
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
              onChange={(e) => {
                setBusca(e.target.value)
                setPagina(1)
              }}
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
          <div data-duplica className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 min-[761px]:mx-0 min-[761px]:grid min-[761px]:grid-cols-2 min-[761px]:gap-6 min-[1024px]:grid-cols-3 min-[761px]:overflow-visible min-[761px]:px-0 min-[761px]:pb-0">
            {visiveis.map((project) => {
              return (
                <article
                  data-camada="bloco"
                  key={project.title}
                  className="group flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-fio bg-superficie min-[761px]:w-auto"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-black">
                    {"image" in project && project.image ? (
                      <img
                        src={project.image}
                        alt={`Tela do projeto ${project.title}`}
                        width={1280}
                        height={800}
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(120%_90%_at_80%_0%,rgb(232_38_28/28%),transparent_60%)] px-6 pb-4 pt-11 transition-transform duration-500 group-hover:scale-[1.035]">
                        <p className="text-balance text-center font-cond text-2xl uppercase leading-none text-texto min-[761px]:text-3xl min-[1024px]:text-4xl">
                          {project.title}
                        </p>
                      </div>
                    )}
                    <span className="absolute right-3 top-3 rounded-full border border-fio-forte bg-black/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-texto-2">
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
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sel inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-texto-2 transition-colors hover:text-vermelho-texto"
                        >
                          <Github className="size-4" />
                          <span>Código</span>
                        </a>
                      )}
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

        {totalPaginas > 1 && (
          <nav aria-label="Páginas de projetos" className="mt-10 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => irPara(paginaAtual - 1)}
              disabled={paginaAtual === 1}
              aria-label="Página anterior"
              className="sel flex size-11 items-center justify-center rounded-md border border-fio-forte text-texto-2 transition-colors hover:text-texto disabled:opacity-30"
            >
              <ChevronLeft className="size-4" />
            </button>
            {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => irPara(n)}
                aria-label={`Página ${n}`}
                aria-current={n === paginaAtual ? "page" : undefined}
                className="sel size-11 rounded-md border border-fio-forte font-cond text-xl text-texto-2 transition-colors hover:text-texto aria-[current=page]:border-vermelho aria-[current=page]:bg-vermelho aria-[current=page]:text-white"
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => irPara(paginaAtual + 1)}
              disabled={paginaAtual === totalPaginas}
              aria-label="Próxima página"
              className="sel flex size-11 items-center justify-center rounded-md border border-fio-forte text-texto-2 transition-colors hover:text-texto disabled:opacity-30"
            >
              <ChevronRight className="size-4" />
            </button>
          </nav>
        )}
      </div>
    </section>
  )
}
