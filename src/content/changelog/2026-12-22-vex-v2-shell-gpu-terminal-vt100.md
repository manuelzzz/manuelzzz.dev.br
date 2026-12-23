---
title: "Vex v2.0 (Fase 2): shell GPU com eframe/egui e TerminalWidget nativo em VT100"
date: 2026-12-22
category: projeto
project: vex
tags: ["rust", "egui", "terminal", "arquitetura"]
summary: "Conclusão da Fase 2 do refactor nativo do Vex: interface acelerada por GPU em Rust com eframe/egui e emulação de terminal nativa via vt100."
---

## Contexto

Na Fase 1 da v2.0 do Vex, o núcleo headless (`pty`, `git`, `fs`, `quota`, `state`, `calendar`, `notify`) foi extraído para o crate `crates/vex-core`, preparando a saída do stack WebView (Tauri v2 + React 19 + `xterm.js`) da v0.2.0.

O objetivo da Fase 2 foi colocar de pé a base visual nativa em Rust e substituir a camada de emulação de terminal.

## O que mudou

- **Shell GPU em `crates/vex-ui`**: implementei a estrutura inicial da aplicação acelerada por GPU com `eframe`/`egui` em `crates/vex-ui/src/app.rs` e o sistema de tema em `crates/vex-ui/src/theme.rs`.
- **`TerminalWidget` nativo em Rust/VT100**: criado `crates/vex-ui/src/terminal_widget.rs` usando `vt100` para parse e renderização do terminal diretamente na interface nativa, substituindo o emulador WebView/`xterm.js` da v0.2.0.

## Próximos passos

Com o núcleo headless em `vex-core` e o primeiro shell GPU + terminal nativo de pé em `vex-ui`, os próximos passos do refactor concentram-se em portar as demais fluxos da v0.2.0 para a interface nativa em Rust.
