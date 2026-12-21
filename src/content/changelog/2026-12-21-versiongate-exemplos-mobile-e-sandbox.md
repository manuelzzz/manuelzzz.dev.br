---
title: "VersionGate: exemplos Flutter e React Native, demo e sandbox público"
date: 2026-12-21
category: projeto
project: versiongate
tags: ["go", "flutter", "react-native", "open-source", "mobile"]
summary: "Evolução do VersionGate com clientes de exemplo em Flutter e React Native, demonstração end-to-end, sandbox read-only em produção e melhorias de CLI e observabilidade."
---

## Contexto

O [VersionGate](https://github.com/manuelzzz/versiongate) nasceu para resolver um problema recorrente em apps mobile: decidir no servidor, a partir da versão atual do cliente e do histórico de releases, se o app deve seguir normalmente (`continue`), avisar sobre uma atualização disponível (`optional`) ou bloquear o uso até atualizar (`required`).

Com o servidor e a API estáveis, o próximo passo foi reduzir a fricção para quem quer avaliar ou integrar o serviço em projetos reais — tanto no código do app quanto sem precisar subir infraestrutura local primeiro.

## O que mudou

- **Exemplos reais de integração mobile**: adicionei clientes de exemplo consumindo `/update-check` em Flutter (`examples/flutter`) e React Native com TypeScript (`examples/react-native`), documentados em `docs/update-check.md`.
- **Demo end-to-end no README**: incluí um GIF de demonstração e uma sessão real de terminal cobrindo `docker compose up`, execução de migrations, `bootstrap` e chamadas para os três cenários (`continue`, `optional`, `required`).
- **Sandbox público read-only**: publiquei uma instância de demonstração em `https://versiongate.onrender.com` (Render + Neon, app `demo-ios`) para testar a API direto via `curl` sem instalar nada localmente.
- **DX e observabilidade**: adicionei templates de issue/PR, um `Makefile` para fluxos de desenvolvimento e CI, middleware de logging HTTP registrando `method`, `path`, `status` e `duration`, e saída em JSON no comando `versiongate bootstrap`.

## Decisões e aprendizados

Manter um sandbox público read-only muda a forma como alguém avalia uma ferramenta de infra/backend: em vez de clonar o repositório e subir Postgres só para ver o formato da resposta, dá para testar `/update-check` em segundos no terminal.

Nos exemplos em Flutter e React Native, o foco foi manter o contrato mínimo e explícito — tratar a resposta do servidor como decisão de fluxo (`continue`, `optional`, `required`) sem acoplar a lógica de UI ao cliente HTTP.

## Links

- Repositório: [github.com/manuelzzz/versiongate](https://github.com/manuelzzz/versiongate)
- Documentação: [manuelzzz.github.io/versiongate](https://manuelzzz.github.io/versiongate/)
- Sandbox público: [versiongate.onrender.com](https://versiongate.onrender.com)
