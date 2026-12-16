# Restyle Kairo (fase 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Execução nativa, nesta sessão.

**Goal:** Portfólio atual no visual Kairo, sem o enxame de agentes.
**Architecture:** Next.js 15 atual; reescrever `app/` e `components/*.tsx`, um arquivo por seção; tokens em `app/globals.css`; fontes por `next/font/google`.
**Spec:** `docs/superpowers/specs/2026-12-16-restyle-kairo-design.md`

## Global Constraints
- Textos, links, projetos e skills iguais aos atuais; nada inventado.
- `#0b0909`, `#e8261c`, `#ff4a3d`, texto `#f3eeec`, `#b3abaa`, `#807877`; Anton, Caveat 600, Manrope.
- Corte 760 px, sem rolagem lateral, toque 44 px, campos 16 px, `prefers-reduced-motion`.
- Só escuro. Branch `restyle-kairo`, sem push.
- Projeto não tem runner de testes: a verificação é `npm run build` + navegador. Não adicionar framework de teste para um restyle.

## Review Focus
- "PORTFÓLIO" e o sobrenome em Anton estouram a largura em 390 px.
- Nome longo de projeto ("Smart Monitoring & Auto-Healing Platform") quebra o card.
- Busca + aba sem resultado: precisa de estado vazio com "Limpar".
- Movimento reduzido: conteúdo deve aparecer.
- Âncora da nav escondida sob a nav fixa.

## Tasks
- [ ] **1. Foto.** Recortar `Foto_principal.jpeg` localmente, salvar `public/img/luiz-perfil.webp` (alfa, 900 px). Verificar olhando o resultado.
- [ ] **2. Base.** `app/globals.css` (tokens + classes comuns), `app/layout.tsx` (fontes, sem ThemeProvider). Commit com a tarefa 3 (sozinha quebraria a página antiga).
- [ ] **3. Seções.** `components/{nav,hero,projects,skills,about,contact,footer,reveal}.tsx`, `app/page.tsx` (ordem: hero, projetos, ferramentas, sobre, contato; ids mantidos). Remover `terminal.tsx`, `theme-toggle.tsx`. Verificar: `npm run build` passa. Commit.
- [ ] **4. Marca.** `app/icon.svg`, `app/opengraph-image.tsx`, `app/not-found.tsx` na paleta nova; README. Verificar: build. Commit.
- [ ] **5. Navegador.** 1456x840 e 390x844: cada seção, filtro, busca, estado vazio, formulário, links, `scrollWidth <= innerWidth`, console sem erros. Corrigir e commitar.
