/**
 * O enxame: cursores que montam a página na frente de quem visita.
 *
 * Guiado por atributos no HTML:
 *   data-montagem          grupo de camadas, começa quando o topo passa de 62% da tela
 *   data-camada            titulo | texto | bloco | foto
 *   data-duplica           lista: o 1º filho nasce do zero, os outros saem de uma cópia arrastada
 *   data-ajusta="dx,dy"    nasce deslocado e um agente arrasta até encaixar
 *   data-teste="1,0"       depois de montado, um agente clica no botão 1 e volta ao 0
 *
 * O conteúdo pertence ao React: aqui nada é inserido ou removido dentro dele,
 * só estilos inline (opacity, clip-path, filter, transform) que saem no fim.
 */
import { gsap } from "gsap"

type Ponto = { x: number; y: number }
type Agente = { el: HTMLElement; x: number; y: number; livre: boolean; casa: Ponto; fase: number }
type Tipo = "titulo" | "texto" | "bloco" | "foto"
type Tarefa = {
  el: HTMLElement
  montagem: Montagem
  copiaDe?: Tarefa
  estado: "espera" | "fazendo" | "pronta"
  tl?: gsap.core.Timeline
  limpa: () => void
}
type Montagem = { el: HTMLElement; tarefas: Tarefa[]; iniciada: boolean; testada: boolean; hero: boolean }

const CORES = ["#ff4a3d", "#3ea2ff", "#ff3e9a", "#f5a524", "#22c55e", "#a855f7", "#06b6d4", "#f97316", "#eab308", "#14b8a6"]
const NOMES = ["Ana", "Theo", "Bia", "Caio", "Lia", "Davi", "Nina", "Rafa", "Iris", "Gael", "Mel", "Noah", "Luna", "Ian", "Cora", "Enzo", "Maya", "Vini", "Sol", "Leo", "Duda", "Tom", "Jade", "Raul", "Alice", "Otto", "Clara", "Igor", "Elis"]

const limita = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const div = (classe: string, pai?: HTMLElement) => {
  const e = document.createElement("div")
  e.className = classe
  pai?.appendChild(e)
  return e
}

/** linhas de texto de um elemento, relativas à caixa dele */
function linhasDe(el: HTMLElement) {
  const base = el.getBoundingClientRect()
  const range = document.createRange()
  range.selectNodeContents(el)
  const linhas: { t: number; b: number; l: number; r: number }[] = []
  for (const q of Array.from(range.getClientRects()).sort((a, b) => a.top - b.top)) {
    if (q.width < 1 || q.height < 1) continue
    const u = linhas[linhas.length - 1]
    const r = { t: q.top - base.top, b: q.bottom - base.top, l: q.left - base.left, r: q.right - base.left }
    if (u && r.t < (u.t + u.b) / 2) {
      u.b = Math.max(u.b, r.b)
      u.l = Math.min(u.l, r.l)
      u.r = Math.max(u.r, r.r)
    } else linhas.push(r)
  }
  return linhas.length ? linhas : [{ t: 0, b: base.height, l: 0, r: base.width }]
}

export function iniciaEnxame(): () => void {
  const html = document.documentElement
  const celular = matchMedia("(max-width: 760px)").matches
  const raiz = div("enx", document.body)
  raiz.setAttribute("aria-hidden", "true")
  const agentes: Agente[] = []
  const limpezas: (() => void)[] = []
  const temporizadores = new Set<number>()
  const depois = (ms: number, f: () => void) => {
    const id = window.setTimeout(() => {
      temporizadores.delete(id)
      f()
    }, ms)
    temporizadores.add(id)
  }
  const ouve = (alvo: EventTarget, tipo: string, f: (e: Event) => void, opt?: AddEventListenerOptions) => {
    alvo.addEventListener(tipo, f, opt)
    limpezas.push(() => alvo.removeEventListener(tipo, f, opt))
  }
  const ctx = gsap.context(() => {})

  function novoAgente() {
    const i = agentes.length
    const el = div("enx-agente", raiz)
    el.style.setProperty("--cor", CORES[i % CORES.length])
    el.innerHTML = `<svg viewBox="0 0 20 20"><path d="M2 2l6.2 16 2.3-6.5L17 9.200z"/></svg><span>${NOMES[i % NOMES.length]}</span>`
    const lado = i % 4
    const W = innerWidth, H = innerHeight, k = Math.random()
    const p = [{ x: k * W, y: -50 }, { x: W + 50, y: k * H }, { x: k * W, y: H + 50 }, { x: -70, y: k * H }][lado]
    const a: Agente = {
      el, ...p, livre: true, fase: Math.random() * 6.28,
      casa: { x: (Math.random() < 0.5 ? 0.008 + Math.random() * 0.04 : 0.94 + Math.random() * 0.04) * W, y: (0.12 + Math.random() * 0.74) * H },
    }
    agentes.push(a)
    return a
  }

  // ---------- leitura da página
  const montagens: Montagem[] = []
  for (const m of Array.from(document.querySelectorAll<HTMLElement>("[data-montagem]"))) {
    const mont: Montagem = { el: m, tarefas: [], iniciada: false, testada: false, hero: m.id === "inicio" }
    for (const el of Array.from(m.querySelectorAll<HTMLElement>("[data-camada]"))) {
      mont.tarefas.push({ el, montagem: mont, estado: "espera", limpa: () => {} })
    }
    for (const lista of Array.from(m.querySelectorAll<HTMLElement>("[data-duplica]"))) {
      const filhos = mont.tarefas.filter((t) => t.el.parentElement === lista)
      filhos.slice(1).forEach((t) => (t.copiaDe = filhos[0]))
    }
    montagens.push(mont)
  }
  const tarefas = montagens.flatMap((m) => m.tarefas)
  const listas = Array.from(document.querySelectorAll<HTMLElement>("[data-duplica]"))

  for (const t of tarefas) t.el.style.opacity = "0"
  for (const l of listas) {
    l.style.backgroundColor = "transparent"
    l.style.borderColor = "transparent"
  }
  html.classList.remove("monta")
  html.classList.add("enxame")

  // ---------- barra
  const barra = div("enx-barra", document.body)
  barra.innerHTML = `
    <div class="enx-avatares">${CORES.slice(0, 4).map((c) => `<i style="background:${c}"></i>`).join("")}</div>
    <div class="enx-info"><b data-status>Escaneando a página…</b><small data-conta></small><u><s data-prog></s></u></div>
    <button type="button" data-tour>Tour</button>
    <div class="enx-vel" role="group" aria-label="Velocidade">
      <button type="button" data-vel="1" aria-pressed="true">1×</button>
      <button type="button" data-vel="2" aria-pressed="false">2×</button>
      <button type="button" data-vel="4" aria-pressed="false">4×</button>
    </div>
    <button type="button" data-denovo aria-label="Montar de novo" title="Montar de novo">↻</button>`
  const q = <T extends HTMLElement>(s: string) => barra.querySelector<T>(s)!
  const inicio = performance.now()
  let feitas = 0
  let fim = false

  function atualizaBarra() {
    q("[data-conta]").textContent = `${agentes.length} agentes · ${feitas}/${tarefas.length} camadas`
    q("[data-prog]").style.transform = `scaleX(${tarefas.length ? feitas / tarefas.length : 1})`
  }

  // ---------- uma camada
  function aplica(el: HTMLElement, tipo: Tipo, f: number, linhas: ReturnType<typeof linhasDe>) {
    el.style.opacity = f > 0 ? "1" : "0"
    if (tipo === "texto" || tipo === "titulo") {
      const total = linhas.reduce((s, l) => s + l.r - l.l, 0)
      let resta = f * total
      let i = 0
      while (i < linhas.length - 1 && resta > linhas[i].r - linhas[i].l) resta -= linhas[i].r - linhas[i++].l
      const l = linhas[i]
      const x = l.l + resta
      const topo = i === 0 ? -60 : l.t
      const pe = i === linhas.length - 1 ? l.b + 60 : l.b
      el.style.clipPath = `polygon(-60px -60px, calc(100% + 60px) -60px, calc(100% + 60px) ${topo}px, ${x}px ${topo}px, ${x}px ${pe}px, -60px ${pe}px)`
      if (tipo === "titulo" && f > 0 && f < 1) el.style.opacity = Math.sin(f * 90) > -0.82 ? "1" : "0.35"
    } else if (tipo === "foto") {
      el.style.opacity = String(Math.min(1, f * 2.5))
      el.style.clipPath = `inset(0 0 ${(1 - Math.min(1, f * 1.8)) * 100}% 0)`
      el.style.filter = `grayscale(${1 - limita((f - 0.55) / 0.45, 0, 1)})`
    } else {
      el.style.opacity = String(f)
    }
  }

  function conclui(t: Tarefa) {
    if (t.estado === "pronta") return
    t.estado = "pronta"
    t.limpa()
    for (const p of ["opacity", "clip-path", "filter", "transform", "translate", "rotate", "scale"]) t.el.style.removeProperty(p)
    const lista = t.el.parentElement
    if (lista?.hasAttribute("data-duplica") && t.montagem.tarefas.every((o) => o.el.parentElement !== lista || o.estado === "pronta")) {
      lista.style.removeProperty("background-color")
      lista.style.removeProperty("border-color")
    }
    feitas++
    atualizaBarra()
  }

  function executa(t: Tarefa, a: Agente) {
    t.estado = "fazendo"
    a.livre = false
    a.el.classList.add("trabalha")
    const el = t.el
    const caixa = div("enx-caixa", raiz)
    const medida = document.createElement("span")
    caixa.appendChild(medida)
    const guia = div("enx-guia", raiz)
    let fantasma: HTMLElement | null = null
    t.limpa = () => {
      caixa.remove()
      guia.remove()
      fantasma?.remove()
      a.livre = true
      a.el.classList.remove("trabalha", "copia")
    }

    const de = { x: a.x, y: a.y }
    const p = { ir: 0, puxa: 0, faz: 0, volta: 0 }
    const [dx, dy] = (el.dataset.ajusta ?? "0,0").split(",").map((n) => Number(n) * (celular ? 0.5 : 1))
    const ajusta = Boolean(dx || dy)
    if (ajusta) gsap.set(el, { x: dx, y: dy })
    const tipo = (el.dataset.camada || "bloco") as Tipo
    let linhas: ReturnType<typeof linhasDe> | null = null

    const move = (alvo: Ponto, origem: Ponto, f: number) => {
      const curva = Math.sin(f * Math.PI) * 60 * Math.sin(a.fase)
      a.x = origem.x + (alvo.x - origem.x) * f + curva
      a.y = origem.y + (alvo.y - origem.y) * f + curva * 0.5
    }
    const tl = gsap.timeline({
      onComplete: () => conclui(t),
      onUpdate: () => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -40) {
          // passou e ninguém está vendo: fecha na hora
          queueMicrotask(() => {
            tl.progress(1)
            conclui(t)
            tl.kill()
          })
          return
        }
        if (t.copiaDe) {
          const o = t.copiaDe.el.getBoundingClientRect()
          if (p.ir < 1) return move({ x: o.left + 24, y: o.top + 24 }, de, p.ir)
          if (!fantasma && p.faz < 1) {
            fantasma = t.copiaDe.el.cloneNode(true) as HTMLElement
            fantasma.removeAttribute("id")
            fantasma.classList.add("enx-fantasma")
            fantasma.style.width = `${o.width}px`
            fantasma.style.height = `${o.height}px`
            raiz.prepend(fantasma)
            a.el.classList.add("copia")
          }
          const x = o.left + (r.left - o.left) * p.puxa
          const y = o.top + (r.top - o.top) * p.puxa
          if (fantasma) {
            fantasma.style.left = `${x}px`
            fantasma.style.top = `${y}px`
            fantasma.style.opacity = String(0.75 * (1 - p.faz))
          }
          a.x = x + 24
          a.y = y + 24
          el.style.opacity = String(p.faz)
          return
        }
        if (p.ir < 1) return move({ x: r.left, y: r.top }, de, p.ir)
        if (p.faz === 0) {
          const w = r.width * p.puxa, h = r.height * p.puxa
          Object.assign(caixa.style, { display: "block", left: `${r.left}px`, top: `${r.top}px`, width: `${w}px`, height: `${h}px` })
          medida.textContent = `${Math.round(w)} × ${Math.round(h)}`
          a.x = r.left + w
          a.y = r.top + h
        } else if (p.volta === 0) {
          linhas ??= linhasDe(el)
          aplica(el, tipo, p.faz, linhas)
          caixa.style.left = `${r.left}px`
          caixa.style.top = `${r.top}px`
          caixa.classList.add("esboco")
          a.x = r.left + r.width * (tipo === "texto" || tipo === "titulo" ? p.faz : 0.6)
          a.y = r.top + r.height * 0.75
        } else {
          caixa.style.display = "none"
          const x = dx * (1 - p.volta), y = dy * (1 - p.volta)
          gsap.set(el, { x, y })
          a.x = r.left + Math.min(r.width * 0.3, 120)
          a.y = r.top + 20
          Object.assign(guia.style, {
            display: p.volta > 0.55 ? "block" : "none",
            left: `${r.left - x}px`,
            top: "0px",
            height: `${innerHeight}px`,
          })
        }
      },
    })
    const dur = { titulo: 0.95, texto: 0.55, bloco: 0.35, foto: 1.3 }[tipo]
    tl.to(p, { ir: 1, duration: 0.42, ease: "power2.inOut" })
    if (t.copiaDe) {
      tl.to(p, { puxa: 1, duration: 0.75, ease: "power3.inOut" }).to(p, { faz: 1, duration: 0.3 })
    } else {
      tl.to(p, { puxa: 1, duration: 0.42, ease: "power2.out" }).to(p, { faz: 1, duration: dur, ease: "power1.inOut" })
      if (ajusta) tl.to(p, { volta: 1, duration: 0.95, ease: "power3.inOut" }).to({}, { duration: 0.25 })
    }
    if (t.montagem.hero && scrollY > innerHeight * 0.3) tl.timeScale(5)
    t.tl = tl
  }

  // ---------- testes
  function testa(m: Montagem) {
    m.testada = true
    const grupo = m.el.querySelector<HTMLElement>("[data-teste]")
    if (!grupo || grupo.dataset.tocado) return
    const ordem = grupo.dataset.teste!.split(",").map(Number)
    const botoes = grupo.querySelectorAll<HTMLButtonElement>("button")
    ordem.forEach((n, i) => {
      depois(700 + i * 1900, () => {
        const b = botoes[n]
        const r = b?.getBoundingClientRect()
        const a = agentes.find((x) => x.livre)
        if (!b || !r || !a || r.bottom < 0 || r.top > innerHeight) {
          if (b && i === ordem.length - 1 && !grupo.dataset.tocado) b.click()
          return
        }
        a.livre = false
        a.el.classList.add("trabalha")
        gsap.to(a, {
          x: r.left + r.width / 2, y: r.top + r.height / 2, duration: 0.7, ease: "power2.inOut",
          onComplete: () => {
            if (!grupo.dataset.tocado) b.click()
            gsap.fromTo(a.el.firstElementChild, { scale: 0.7 }, { scale: 1, duration: 0.35 })
            depois(500, () => {
              a.livre = true
              a.el.classList.remove("trabalha")
            })
          },
        })
      })
    })
  }
  ouve(document, "pointerdown", (e) => {
    const g = (e.target as Element).closest?.<HTMLElement>("[data-teste]")
    if (g) g.dataset.tocado = "1"
  })
  ouve(document, "keydown", (e) => {
    const g = (e.target as Element).closest?.<HTMLElement>("[data-teste]")
    if (g) g.dataset.tocado = "1"
  })

  // ---------- laço
  let fase: "abertura" | "montando" = "abertura"
  const marca = div("enx-marca", raiz)
  marca.innerHTML = `<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#000"/><path d="M4 7h4v14h4.5v4H4Z" fill="#f3eeec"/><path d="M14 7h4l2.5 8 2.5-8h4v18h-3.5V15l-2 6h-2l-2-6v10H14Z" fill="#e8261c"/></svg>`

  function tique(tempo: number) {
    const W = innerWidth, H = innerHeight
    if (fase === "montando") {
      for (const m of montagens) {
        const r = m.el.getBoundingClientRect()
        if (r.bottom < 0) {
          // rolou para além dela: tudo pronto
          m.iniciada = m.testada = true
          for (const t of m.tarefas) if (t.estado === "espera") conclui(t)
          continue
        }
        if (!m.iniciada && (r.top < H * 0.62 || scrollY + H >= html.scrollHeight - 4)) {
          m.iniciada = true
          if (!m.hero) for (let i = 0; i < (celular ? 1 : 3); i++) novoAgente()
          atualizaBarra()
        }
        if (!m.iniciada) continue
        for (const t of m.tarefas) {
          if (t.estado !== "espera") continue
          if (t.copiaDe && t.copiaDe.estado !== "pronta") continue
          const tr = t.el.getBoundingClientRect()
          if (tr.bottom < 0 || tr.width === 0) {
            conclui(t)
            continue
          }
          // espera chegar perto da tela (no trilho do celular, o que está de lado fecha direto)
          if (tr.left > W) {
            conclui(t)
            continue
          }
          if (tr.top > H * 1.05) continue
          let melhor: Agente | null = null
          let dist = Infinity
          for (const a of agentes) {
            if (!a.livre) continue
            const d = (a.x - tr.left) ** 2 + (a.y - tr.top) ** 2
            if (d < dist) [dist, melhor] = [d, a]
          }
          if (!melhor) break
          ctx.add(() => executa(t, melhor!))
        }
        if (!m.testada && m.tarefas.every((t) => t.estado === "pronta")) testa(m)
      }
      if (!fim && feitas === tarefas.length) {
        fim = true
        const s = Math.round((performance.now() - inicio) / 1000)
        q("[data-status]").textContent = `Montada por ${agentes.length} agentes em ${s} s`
        barra.classList.add("fim")
        depois(6000, () => raiz.classList.add("quieto"))
      }
    }
    agentes.forEach((a, i) => {
      if (a.livre) {
        let alvo: Ponto
        if (fase === "abertura") {
          const ang = tempo * 0.9 + (i / agentes.length) * Math.PI * 2
          const raio = (celular ? 110 : 190) + 30 * Math.sin(a.fase + tempo)
          alvo = { x: W / 2 + Math.cos(ang) * raio, y: H / 2 + Math.sin(ang) * raio * 0.75 }
        } else if (fim) {
          const u = tempo * 0.55 - i * 0.13
          alvo = {
            x: W * (0.5 + 0.4 * Math.sin(u) + 0.06 * Math.sin(u * 3.1)),
            y: H * (0.48 + 0.32 * Math.sin(u * 1.7 + 0.8)),
          }
        } else {
          alvo = {
            x: a.casa.x + 26 * Math.sin(tempo * 0.8 + a.fase),
            y: a.casa.y + 20 * Math.cos(tempo * 0.63 + a.fase),
          }
        }
        const k = 0.045
        a.x += (alvo.x - a.x) * k
        a.y += (alvo.y - a.y) * k
      }
      a.el.style.transform = `translate3d(${a.x}px, ${a.y}px, 0)`
    })
  }
  gsap.ticker.add(tique)
  atualizaBarra()

  // ---------- abertura: espera fontes e foto, no mínimo 2,2 s
  for (let i = 0; i < (celular ? 8 : 18); i++) novoAgente()
  atualizaBarra()
  const espera = (ms: number) => new Promise<void>((ok) => depois(ms, ok))
  const fotos = Array.from(document.querySelectorAll<HTMLImageElement>("#inicio img")).map((i) => i.decode().catch(() => {}))
  Promise.all([espera(2200), Promise.race([Promise.all([document.fonts.ready, ...fotos]), espera(4500)])]).then(() => {
    gsap.to(marca, { opacity: 0, scale: 0.7, duration: 0.45, onComplete: () => marca.remove() })
    fase = "montando"
    raiz.classList.add("montando")
    q("[data-status]").textContent = "Montando a página…"
  })

  // ---------- controles
  let tour = 0
  const paraTour = () => {
    tour++
    q("[data-tour]").textContent = "Tour"
  }
  for (const ev of ["wheel", "touchstart", "keydown"]) {
    ouve(window, ev, (e) => {
      if (!barra.contains(e.target as Node)) paraTour()
    }, { passive: true })
  }
  async function fazTour() {
    const eu = ++tour
    q("[data-tour]").textContent = "Parar"
    for (const m of montagens) {
      if (eu !== tour) return
      const r = m.el.getBoundingClientRect()
      const sobra = Math.max(0, (innerHeight - r.height) / 2)
      window.scrollTo({ top: scrollY + r.top - Math.max(sobra, 64), behavior: "smooth" })
      await espera(1100)
      // seção mais alta que a tela: desce aos poucos até tudo dela montar
      for (let voltas = 0; voltas < 30; voltas++) {
        if (eu !== tour) return
        const falta = m.tarefas.filter((t) => t.estado !== "pronta")
        if (!falta.length) break
        if (falta.every((t) => t.estado === "espera" && t.el.getBoundingClientRect().top > innerHeight)) {
          window.scrollBy({ top: innerHeight * 0.45, behavior: "smooth" })
        }
        await espera(700)
      }
      await espera(1300)
    }
    if (eu === tour) paraTour()
  }
  ouve(barra, "click", (e) => {
    const b = (e.target as Element).closest("button")
    if (!b) return
    if (b.dataset.vel) {
      gsap.globalTimeline.timeScale(Number(b.dataset.vel))
      barra.querySelectorAll("[data-vel]").forEach((o) => o.setAttribute("aria-pressed", String(o === b)))
    } else if (b.hasAttribute("data-denovo")) {
      history.scrollRestoration = "manual"
      history.replaceState(null, "", location.pathname + location.search)
      window.scrollTo({ top: 0, behavior: "instant" })
      location.reload()
    } else if (b.hasAttribute("data-tour")) {
      if (b.textContent === "Parar") paraTour()
      else fazTour()
    }
  })

  return () => {
    tour++
    gsap.ticker.remove(tique)
    gsap.globalTimeline.timeScale(1)
    ctx.revert()
    temporizadores.forEach(clearTimeout)
    limpezas.forEach((f) => f())
    for (const t of tarefas) for (const p of ["opacity", "clip-path", "filter", "transform"]) t.el.style.removeProperty(p)
    for (const l of listas) {
      l.style.removeProperty("background-color")
      l.style.removeProperty("border-color")
    }
    raiz.remove()
    barra.remove()
    html.classList.remove("enxame")
  }
}
