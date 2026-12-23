---
title: "version_policy_flutter 0.3.0, publicação OIDC no pub.dev e revogação no VersionGate"
date: 2026-12-22
category: open-source
project: version_policy
tags: ["flutter", "dart", "go", "ci-cd", "open-source"]
summary: "Diálogos adaptativos iOS/Android, snooze com persistência e re-check no version_policy_flutter 0.3.0, pipeline OIDC para o pub.dev, além de revogação de releases e gestão de API tokens no VersionGate."
---

## Contexto

Com o `version_policy` estruturado em Pub Workspace monorepo e o `VersionGate` rodando com sandbox público, o foco desta rodada foi fechar o ciclo real de operação em produção nos dois lados: uma experiência mais completa para apps Flutter e controles de segurança/revogação no servidor.

## O que mudou

### No `version_policy` e `version_policy_flutter`

- **Publicação automatizada no `pub.dev` via OIDC**: configurei o workflow oficial do `dart-lang` para publicar pacotes com OpenID Connect, reduzindo a dependência de segredos manuais no repositório.
- **`version_policy_flutter 0.3.0`**:
  - re-check automático quando o app volta para foreground (`resume`);
  - `UpdatePromptStore` com suporte a snooze persistido para atualizações opcionais;
  - diálogos adaptativos **Cupertino** (iOS) e **Material** (Android);
  - documentação de integração com o `VersionGate`;
  - cobertura de testes de widget para os novos fluxos.

### No `VersionGate`

- **Revogação de releases**: suporte para invalidar versões com problemas já publicadas em produção.
- **Gestão de API tokens**: listagem e revogação de tokens disponíveis tanto via CLI quanto via HTTP.
- **Qualidade e documentação**: cobertura de testes e documentação atualizada para os novos comandos e endpoints.

## Decisões técnicas

Usar OIDC no pipeline de publicação do `pub.dev` evita armazenar credenciais de longa duração no GitHub Actions. Já no `version_policy_flutter`, separar o armazenamento de snooze atrás do `UpdatePromptStore` mantém o pacote agnóstico de solução de persistência (quem consome escolhe como salvar o estado entre sessões).

No `VersionGate`, oferecer revogação de releases e de API tokens tanto no CLI quanto na API HTTP cobre tanto operação manual quanto automação de CI/CD sem criar caminhos divergentes.

## Links

- Repositório `version_policy`: [github.com/manuelzzz/version_policy](https://github.com/manuelzzz/version_policy)
- Repositório `VersionGate`: [github.com/manuelzzz/versiongate](https://github.com/manuelzzz/versiongate)
