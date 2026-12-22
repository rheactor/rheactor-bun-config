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
chamada do linter. No Bun 1.5.0, `eslint/id-match` também verifica nomes de tags JSX como `h1`.
Revise os resultados antes de alterar a expressão regular compartilhada.
