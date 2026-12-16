import { Reveal } from "@/components/reveal"

export function About() {
  return (
    <section id="sobre" data-montagem className="border-t border-fio py-20 min-[761px]:py-28">
      <div className="conteiner">
        <Reveal>
          <p data-camada="texto" className="rotulo">03 / Sobre Mim</p>
          <h2 data-camada="titulo" className="titulo-grot mt-4">
            Automação, DevOps
            <br />
            e integração entre sistemas<span className="pq" />
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 min-[1100px]:grid-cols-[1.25fr_0.9fr_0.9fr] min-[1100px]:gap-8">
          <Reveal className="space-y-5 text-[17px] leading-relaxed text-texto-2">
            <p data-camada="texto">
              Sou <strong className="font-bold text-texto">Luiz Eduardo Marques</strong>, profissional de tecnologia
              especializado em automação, DevOps e integração entre sistemas.
            </p>
            <p data-camada="texto">
              Atuo no desenvolvimento de soluções escaláveis voltadas para automação de processos, observabilidade,
              infraestrutura como código e integração entre ambientes, utilizando práticas modernas de DevOps e
              automações.
            </p>
            <p data-camada="texto">
              Tenho experiência com infraestrutura, redes, cloud computing, segurança da informação, containers,
              automações com IoT e workflows inteligentes, sempre buscando aumentar eficiência operacional,
              confiabilidade e escalabilidade dos ambientes.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div data-camada="foto" className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-xl border border-fio-forte">
              <img
                src="/sobre-mim.png"
                alt="Luiz Eduardo Marques"
                loading="lazy"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
          </Reveal>

          <Reveal delay={0.2} className="flex">
            <blockquote data-camada="bloco" data-ajusta="-70,60" className="flex w-full flex-col justify-between gap-10 rounded-xl bg-gradient-to-b from-[var(--card-topo)] to-[var(--card-pe)] p-7">
              <span aria-hidden className="font-cond text-8xl leading-[0.6] text-white/30">
                “
              </span>
              <p className="text-xl font-bold leading-snug tracking-[-0.02em]">
                Minha missão é transformar operações complexas em ecossistemas automatizados, resilientes e
                inteligentes, conectando tecnologia, infraestrutura e automação para acelerar resultados.
              </p>
              <footer className="-rotate-3 font-mao text-4xl font-semibold">Luiz Eduardo</footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
