---
title: "version_policy"
description: "Pub Workspace monorepo com motor de políticas de atualização em Dart puro (version_policy) e widgets prontos para Flutter (version_policy_flutter). Dado o histórico de releases e a versão atual do app, determina se a atualização é desnecessária, opcional ou obrigatória — percorrendo o caminho de upgrade, não só comparando a versão atual com a mais recente."
problem: "Comparar só a versão atual do usuário contra a mais recente pode deixar passar uma atualização obrigatória que existe *entre* as duas — o app segue achando que está tudo bem quando não está."
solution: "Core em Dart puro (packages/version_policy, sem Flutter, HTTP, storage ou UI) que percorre o histórico completo de releases, combinado ao pacote Flutter (packages/version_policy_flutter) com VersionPolicyGate, UpdateDialog e VersionPolicyStrings."
contribution: "Projeto próprio em Pub Workspace monorepo, extraído da lógica de políticas de atualização usada no VersionGate, com dartdoc completo, testes de widget e CI em Dart/Flutter. Licença MIT."
learnings: "Separar essa lógica do VersionGate deixou claro o valor de isolar uma regra de negócio pura (sem I/O) numa lib própria e manter o adaptador de UI Flutter desacoplado no mesmo workspace."
stack: ["Dart", "Flutter", "GitHub Actions"]
status: ativo
repoUrl: "https://github.com/manuelzzz/version_policy"
order: 6
---

Organizado como **Pub Workspace monorepo** com dois pacotes:

- `packages/version_policy` — core em Dart puro (sem Flutter, HTTP, storage ou UI) que resolve uma única pergunta: dado o histórico de releases e a versão atual, qual é a exigência de atualização?
- `packages/version_policy_flutter` — integração pronta para apps Flutter com `VersionPolicyGate`, `UpdateDialog`, `VersionPolicyStrings`, app de exemplo e testes de widget.

A motivação: uma atualização obrigatória pode estar *entre* a versão do usuário e a mais recente — comparar só as duas pontas pode deixar passar um release obrigatório no meio do caminho. Licença MIT.
