import { ArrowDown, ArrowUpRight, Asterisk } from "lucide-react"

const numeros = [
  { valor: "2+", texto: "Anos de Experiência" },
  { valor: "10+", texto: "Projetos Concluídos" },
]

export function Hero() {
  return (
    <section id="inicio" data-montagem className="relative overflow-hidden pt-16">
      <div className="relative flex flex-col px-5 pb-6 min-[761px]:px-8 min-[1100px]:h-[max(760px,calc(100svh-4rem))]">
        <div className="flex flex-wrap items-start justify-between gap-3 pt-6">
          <div>
            <p data-camada="texto" className="text-xs font-bold uppercase tracking-[0.22em] text-vermelho-texto">Automação & DevOps</p>
            <p data-camada="texto" className="rotulo mt-1.5">Infraestrutura · IoT</p>
          </div>
          <p data-camada="bloco" className="flex items-center gap-2 text-xs font-semibold text-texto-2">
            <span className="size-2 rounded-full bg-vermelho" />
            Disponível para novos projetos
          </p>
        </div>

        <div data-camada="titulo" aria-hidden className="@container mt-4 select-none">
          <p className="bg-gradient-to-b from-[var(--titulo-topo)] to-[var(--titulo-pe)] bg-clip-text pt-[0.06em] text-center font-cond text-[25.6cqw] leading-[0.98] text-transparent">
            PORTFÓLIO
          </p>
        </div>

        {/* a foto fica na frente do título e some no preto */}
        <div className="pointer-events-none relative z-10 mx-auto -mt-[13vw] aspect-square w-[min(112%,560px)] [mask-image:linear-gradient(to_bottom,black_68%,transparent_98%)] min-[1100px]:absolute min-[1100px]:bottom-12 min-[1100px]:left-1/2 min-[1100px]:mt-0 min-[1100px]:w-[min(47vw,82svh,780px)] min-[1100px]:-translate-x-1/2">
          <img
            data-camada="foto"
            data-ajusta="90,-40"
            src="/img/luiz-perfil.webp"
            alt="Luiz Eduardo Marques"
            width={900}
            height={900}
            fetchPriority="high"
            className="size-full object-contain [filter:drop-shadow(-14px_0_34px_rgb(232_38_28/40%))_drop-shadow(16px_0_34px_rgb(62_110_255/28%))]"
          />
        </div>

        <div className="relative z-20 -mt-20 flex flex-1 flex-col gap-10 min-[1100px]:absolute min-[1100px]:inset-x-8 min-[1100px]:bottom-[84px] min-[1100px]:mt-0 min-[1100px]:flex-row min-[1100px]:items-end min-[1100px]:justify-between">
          <div className="min-[1100px]:w-[29%]">
            <p data-camada="texto" className="inline-block -rotate-6 font-mao text-3xl font-semibold text-texto">Olá, eu sou</p>
            <h1 data-camada="titulo" className="mt-1 font-cond uppercase leading-[0.92]">
              <span className="block text-[19vw] min-[761px]:text-[104px] min-[1100px]:text-[8.4vw] 2xl:text-[136px]">
                Luiz
              </span>
              <span className="block text-[12vw] min-[761px]:text-[66px] min-[1100px]:text-[4.7vw] 2xl:text-[76px]">
                Eduardo
              </span>
              <span className="block text-[12vw] min-[761px]:text-[66px] min-[1100px]:text-[4.7vw] 2xl:text-[76px]">
                Marques<span className="pq" />
              </span>
            </h1>
            <p data-camada="texto" className="mt-4 text-lg font-bold text-vermelho-texto">Automação de Processos • Infraestrutura • DevOps</p>
            <p data-camada="texto" className="mt-3 max-w-md text-[15px] leading-relaxed text-texto-2">
              Profissional de tecnologia especializado em automação, DevOps e integração entre sistemas.
            </p>
            <a data-camada="bloco" href="#projetos" className="botao sel mt-6 w-full min-[761px]:w-auto">
              <span>Ver projetos</span>
              <ArrowDown className="size-4" />
            </a>
          </div>

          <div className="min-[1100px]:w-[20%]">
            <span data-camada="bloco" className="anel">
              <Asterisk className="size-7" />
            </span>
            <p data-camada="texto" className="mt-4 text-xl font-extrabold leading-tight tracking-[-0.04em]">
              Operações complexas.
              <br />
              Ecossistemas automatizados.
            </p>
            <dl data-duplica className="mt-6 divide-y divide-fio border-y border-fio">
              {numeros.map((n) => (
                <div data-camada="bloco" key={n.texto} className="flex flex-col-reverse py-4">
                  <dt className="text-sm text-texto-2">{n.texto}</dt>
                  <dd className="font-cond text-6xl leading-none text-vermelho-texto">{n.valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div data-camada="bloco" className="relative z-20 flex flex-wrap items-center justify-between gap-x-6 border-t border-fio pt-2 text-xs min-[1100px]:mt-auto font-semibold text-texto-3">
          <a
            href="https://github.com/Hluuud"
            target="_blank"
            rel="noopener noreferrer"
            className="sel flex min-h-11 items-center gap-1.5 transition-colors hover:text-texto"
          >
            <span>Ver meu GitHub</span>
            <ArrowUpRight className="size-4" />
          </a>
          <p>Projetos selecionados</p>
        </div>
      </div>
    </section>
  )
}
