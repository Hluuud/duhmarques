# Restyle do portfólio no visual "Kairo" (sem agentes por enquanto)

**Intenção.** Trocar o visual do portfólio pelo estilo descrito pelo Luiz (preto e vermelho, Anton, nome gigante, foto recortada na frente de "PORTFÓLIO"), mantendo as informações atuais.

**Abordagens.** (a) Refazer o visual no Next.js atual: mantém deploy, SEO e domínio. (b) Migrar para Vite, como o prompt original pede: mais risco, mesmo resultado visual, e o código original (`arquivos/site/`) não veio. Escolhida: (a), aprovada pelo Luiz.

**Entrega em fases.** Fase 1 (esta): só o visual, página abre pronta com entradas discretas. Fase 2 (só se o Luiz pedir depois de ver): o enxame de agentes.

**Escopo da fase 1**
- Hero: nome, Automação & DevOps, disponibilidade, 2+ anos, 10+ projetos, `Foto_principal.jpeg` recortada localmente.
- Projetos: os 4 atuais, com código e demo, abas e busca. Sem print: arte escura com o nome.
- Ferramentas: as 6 categorias de skills, com os níveis atuais.
- Sobre: os 4 parágrafos e `sobre-mim.png`.
- Contato: formulário `mailto:` atual, e-mail, GitHub, LinkedIn, Instagram; rodapé.

**Não objetivos.** Trajetória e comparador (falta material). Tema claro e terminal do hero saem. Nenhum dado inventado.

**Restrições.** Tokens do brief (`#0b0909`, `#e8261c`, `#ff4a3d`, etc.); Anton, Caveat, Manrope. Mobile: corte em 760 px, nada rola para o lado, alvos de 44 px, campos com 16 px. `prefers-reduced-motion` respeitado. Branch `restyle-kairo`, sem push (push na `main` publica na Vercel).

**Para a fase 2.** Conteúdo em HTML renderizado no servidor e blocos separados, para o enxame poder marcar `data-camada` depois.
