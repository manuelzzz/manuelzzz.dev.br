---
title: "version_policy: migração para Pub Workspace monorepo e nascimento do version_policy_flutter"
date: 2026-12-21
category: open-source
project: version_policy
tags: ["dart", "flutter", "monorepo", "open-source", "testes"]
summary: "Evolução do motor Dart de políticas de atualização para um Pub Workspace monorepo, adicionando o pacote version_policy_flutter com widgets prontos, testes e releases 0.1.1 / 0.1.0 preparadas."
---

## Contexto

O [version_policy](https://github.com/manuelzzz/version_policy) nasceu como um pacote Dart puro e agnóstico de framework para avaliar caminhos completos de upgrade — determinando se uma atualização é desnecessária, opcional ou obrigatória a partir do histórico de releases — complementando o [VersionGate](https://github.com/manuelzzz/versiongate).

## O que mudou

- **Documentação e padronização de contribuição**: adicionei documentação `dartdoc` completa na API pública, `CONTRIBUTING.md` e templates de issue e pull request.
- **Migração para Pub Workspace monorepo**: reorganizei o repositório em `packages/version_policy` e `packages/version_policy_flutter`, mantendo o core 100% independente de Flutter enquanto oferece integração ergonômica para apps Flutter.
- **MVP do `version_policy_flutter` (`#5`)**: implementei o widget `VersionPolicyGate`, `UpdateDialog`, `VersionPolicyStrings` para customização de textos, um app de exemplo executável e suíte de testes de widget (`update_dialog_test.dart` e `version_policy_gate_test.dart`).
- **CI unificado**: configurei pipeline no GitHub Actions cobrindo análise, formatação e testes tanto em Dart quanto em Flutter.
- **Preparo de releases (`#6`)**: preparei as releases `version_policy 0.1.1` e `version_policy_flutter 0.1.0`.

## Decisões técnicas

Separar o motor puro em Dart (`packages/version_policy`) do adaptador de UI (`packages/version_policy_flutter`) dentro do mesmo Pub Workspace monorepo evita acoplar a regra de negócio de versões ao SDK do Flutter. O core continua testável em milissegundos sem dependência de widgets, enquanto o pacote Flutter consome o mesmo contrato e evolui com versionamento coordenado no mesmo repositório.

## Links

- Repositório `version_policy`: [github.com/manuelzzz/version_policy](https://github.com/manuelzzz/version_policy)
- Repositório `VersionGate`: [github.com/manuelzzz/versiongate](https://github.com/manuelzzz/versiongate)
