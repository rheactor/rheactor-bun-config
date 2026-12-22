# @rheactor/rheactor-bun-config

Configuração compartilhada para Bun 1.5 ou superior. O Bun lê os arquivos no formato Oxc e executa o
lint e a formatação nativamente. O pacote distribui TypeScript diretamente, sem etapa de build.

## Instalação pelo GitHub

Depois que a branch principal estiver publicada, instale o pacote no projeto consumidor.

```sh
bun add -d github:rheactor/rheactor-bun-config
```

Mantenha o lockfile versionado para reproduzir a mesma revisão no CI. Use a mesma versão do Bun no
desenvolvimento e no CI.

## Instalação local

Na raiz deste repositório, gere o pacote que será instalado pelo consumidor.

```sh
bun pm pack --filename rheactor-bun-config.tgz
```

No projeto consumidor, ajuste o caminho para o arquivo gerado.

```sh
bun add -d D:/projects/rheactor/rheactor-bun-config/rheactor-bun-config.tgz
```

Use o arquivo local apenas para testes. Para compartilhar o projeto, use uma versão publicada ou um
commit acessível à equipe. Mantenha a versão do Bun alinhada entre desenvolvimento e CI.

## Configuração mínima

O Bun 1.5 reconhece automaticamente os nomes abaixo. Eles permitem compartilhar a configuração
TypeScript e detectar plugins opcionais sem instalar Oxlint ou Oxfmt. Nomes como
`bun-lint.config.ts` e `bun-formatter.config.ts` não são detectados.

Crie `oxlint.config.ts` na raiz.

```ts
export { default } from "@rheactor/rheactor-bun-config/lint";
```

Crie `oxfmt.config.ts` na raiz.

```ts
export { default } from "@rheactor/rheactor-bun-config/fmt";
```

Preserve os ajustes existentes. O lint detecta Next.js, React e Vitest quando instalados. Para
ordenar classes em `twMerge` e `twJoin`, mantenha o Tailwind CSS instalado no consumidor.

## Migração do Incursores

Mantenha os dois arquivos atuais e altere somente os imports. Use
`@rheactor/rheactor-bun-config/lint` no lint e `@rheactor/rheactor-bun-config/fmt` na formatação.
Preserve `next-env.d.ts` na exclusão do lint e `public/**/*.json` na exclusão da formatação.

Mantenha o script de tipos do projeto. Substitua os scripts que chamavam os executores antigos e
atualize referências em hooks e CI. Este exemplo mantém o escopo do Incursores.

```json
{
  "scripts": {
    "lint": "bun run typecheck && bun lint --no-script ./src ./tests ./*.ts ./*.mjs && bun fmt --check .",
    "lint:fix": "bun run typecheck && bun lint --no-script --fix ./src ./tests ./*.ts ./*.mjs && bun fmt .",
    "typecheck": "tsgo --noEmit"
  }
}
```

Use `--no-script` para chamar o linter nativo dentro do script `lint`. O comando `bun run lint`
verifica os arquivos. O comando `bun run lint:fix` grava correções.

Confira a configuração e compare os diagnósticos com a execução anterior.

```sh
bun lint --no-script --doctor
bun fmt --doctor
bun run lint
```

Se nenhum outro fluxo depender dos pacotes antigos, remova-os e repita a validação.

```sh
bun remove @rheactor/rheactor-oxc-config oxlint oxlint-tsgolint oxfmt
bun run lint
```

O Bun pode retornar sucesso com avisos. Para exigir zero avisos, acrescente `--max-warnings=0` à
chamada do linter. Em JSX e TSX, `eslint/id-match` verifica apenas declarações para aceitar tags
como `h1`. Em JS e TS, a regra também verifica referências.

## Convenções e limites do Bun 1.5

- Use exportações nomeadas. Configurações e pontos de entrada convencionais do Next.js podem
  exportar por padrão. Acrescente exceções locais para outros contratos de framework.
- Prefira desestruturar várias propriedades do mesmo objeto. Para uma só, o acesso direto é válido.
  Desestruture props na assinatura e agrupe atributos JSX por finalidade, preservando a ordem de
  spreads. Use objetos inline simples e extraia componentes reutilizáveis.
- Use `T[]` para tipos simples, `Array<T>` para tipos complexos e `ReadonlyArray<T>` para coleções
  somente leitura. Reserve `readonly` para contratos imutáveis. Prefira uniões de literais quando
  não precisar de um enum em execução. Preserve a ordem de domínio e ordene tipos primitivos
  alfabeticamente. Prefira membros de enum nomeados e valide dados externos antes de conversões.
- Em testes TypeScript (`*.test.*` e `*.spec.*`), use `!` para dados conhecidos. No código de
  produção, justifique exceções locais quando o algoritmo garantir a existência do valor. Valide
  dados externos.
- Mantenha inicializações baratas e essenciais no módulo. Para estruturas custosas de uso opcional,
  construa no primeiro acesso e reutilize o resultado. Inicie conexões e servidores explicitamente.
  Se `bun/no-side-effects-on-import` avisar sobre uma inicialização essencial, justifique a exceção
  local em vez de apenas envolver o código em uma função chamada na importação.
- Em funções assíncronas, use `return await` para manter a função na pilha de erros. Paralelize
  operações independentes quando isso não alterar o tratamento de falhas. Use `Bun.sleep` só em
  código exclusivo do Bun. A regra cobre arquivos `*.bun.ts`, `*.bun.js` e diretórios `bun/`.
- Prefira atualizações funcionais como `setCount((state) => state + 1)`. A regra nativa detecta
  spreads do próprio estado. Para efeitos que leem o valor mais recente sem renovar a inscrição,
  prefira `useEffectEvent` no React 19.2 ou superior. Desative `bun/react-no-latest-value-ref`
  localmente em versões anteriores.
- Defina timeouts de rede apropriados. A regra de fetch sugere `AbortSignal.timeout` para timers
  manuais. Cabe ao projeto definir os limites e conferir requisições sem sinal. Centralize a
  validação de ambiente e configure `bun/prefer-local-module` e `bun/no-restricted-text` quando
  houver padrões específicos. Declare exceções locais para scripts de inicialização.
- O formatter preserva objetos quebrados após a abertura e agrupa imports. O lint ordena os nomes
  dentro das chaves. Scripts seguem a ordem alfabética como alternativa à ordem por fluxo.
- O Bun formata JSDoc e mantém uma linha entre descrição e tags. As tags ficam consecutivas. O lint
  nativo não valida essas tags. Use nome e descrição em `@param` e `@property` quando presentes. Em
  JS, inclua o tipo em `@param` e `@returns`, e tipo e descrição em `@yields` quando aplicável. Em
  TS, documente retornos quando acrescentar informação. Use `@throws` apenas quando útil, sempre com
  tipo e descrição.
