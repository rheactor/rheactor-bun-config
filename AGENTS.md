# Rheactor Bun Config

## Commits atômicos

Faça um commit local por mudança independente assim que ela estiver validada, antes de iniciar a
próxima. Separe alterações independentes até no mesmo arquivo. Confira os trechos preparados,
preserve edições alheias e verifique o histórico e o status ao final. Não faça push sem pedido
explícito.

## Manutenção

- Use Bun 1.5 ou superior. Execute `bun run lint` e `bun pm pack --dry-run` antes de entregar.
- Preserve as regras, opções e exclusões compartilhadas. Mantenha os padrões do Bun comentados no
  formato `// "eslint/for-direction": "warn",`. Ative a entrada quando o valor ou as opções
  diferirem.
- Confira os padrões com `bun lint --no-script --print-config=src/ignore-patterns.ts` em uma cópia
  sem regras e sem overrides, mantendo os plugins e as opções. Uma regra disponível e ausente do
  resultado está desligada. Confira a disponibilidade com `bun lint --no-script --rules`.
- Use o modo de compatibilidade com Oxc. Preserve os nomes dos arquivos de configuração e os
  comentários de controle das fixtures. Não instale os executores Oxc para rodar o pacote.
