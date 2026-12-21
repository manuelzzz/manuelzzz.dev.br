---
title: "Vex v2.0: extraindo o núcleo headless em Rust e saindo do WebView"
date: 2026-12-21
category: projeto
project: vex
tags: ["rust", "arquitetura", "ferramentas", "ia"]
summary: "Do MVP v0.2.0 em Tauri + React para o início do refactor v2.0 100% Rust nativo com a extração do crate headless vex-core."
---

## Contexto

O Vex é um orquestrador desktop para operar múltiplos agentes de IA (Claude Code, Gemini CLI, Aider e shells) em paralelo, com PTYs nativos e isolamento por repositório via `git worktree`.

Até a v0.2.0, o aplicativo cresceu rápido em cima de Tauri v2 + React 19 + `xterm.js`. Esse stack permitiu entregar o MVP com agilidade, mas acoplava parte da orquestração e do estado de sessão ao ciclo de WebView e ponte IPC.

## O que mudou

- **Evolução até a v0.2.0**: o MVP passou a contar com grid PTY para múltiplas sessões paralelas, explorador de arquivos com `git diff`, fluxo de merge assistido, command palette (`Cmd+K`), team templates e painel de cota.
- **Início da v2.0 (`V2_NATIVE_REFACTOR.md` + Fase 1 concluída)**: estruturei o workspace Cargo separando `crates/vex-core` e `crates/vex-ui`.
- **Extração do núcleo headless (`vex-core`)**: migrei os módulos `pty`, `git`, `fs`, `quota`, `state`, `calendar` e `notify` para fora da camada de interface, preparando a transição completa para uma UI nativa em Rust (`eframe`/`egui` + `vt100`).

## Decisões e aprendizados

Sair do WebView não é só uma escolha estética ou de consumo de memória: quando o coração do produto são vários terminais PTY concorrentes e operações de `git worktree`, ter todo o ciclo de eventos e estado em um crate headless em Rust (`vex-core`) elimina a fronteira de serialização entre backend e frontend.

Isolar `vex-core` antes de construir a nova interface em `vex-ui` também permite testar e evoluir PTYs, worktrees e estado de forma independente de `eframe`/`egui`.
