# @rheactor/rheactor-bun-config

Shared lint and formatting presets for Bun 1.5+. Bun runs both tools using Oxc-compatible
configuration files. The package ships TypeScript source directly.

## Set up a project

1. Run `bun add -d github:rheactor/rheactor-bun-config` at the project root. Commit `bun.lock` and
   use the same Bun version locally and in CI.
2. Create the two files below. Merge any existing project overrides before replacing a config.

`oxlint.config.ts`

```ts
export { default } from "@rheactor/rheactor-bun-config/lint";
```

`oxfmt.config.ts`

```ts
export { default } from "@rheactor/rheactor-bun-config/fmt";
```

3. Keep your type check, tests and build. Update scripts, hooks and CI to use the native commands
   below. Remove old Oxc packages only after checking for other consumers.

## Check without writing

```sh
bun lint --no-script --max-warnings=0 .
bun fmt --no-script --check .
```

## Apply fixes

```sh
bun lint --no-script --fix .
bun fmt --no-script .
```

Review the diff and rerun both checks. `--no-script` bypasses project scripts with the same name. To
update the preset, run `bun update @rheactor/rheactor-bun-config` and review the lockfile.

## Customize only what differs

Both presets exclude generated files and dependencies. `*.d.ts` already covers `next-env.d.ts`. To
exclude additional files from formatting only, use this in `oxfmt.config.ts`:

```ts
import config from "@rheactor/rheactor-bun-config/fmt";

export default {
  ...config,
  ignorePatterns: [...config.ignorePatterns, "public/**/*.json"],
};
```

Lint detects Next.js, React and Vitest when installed. Keep Tailwind CSS installed for class sorting
in `twMerge` and `twJoin`. On React versions before 19.2, disable `bun/react-no-latest-value-ref`
locally if needed.

## Review conventions

- Prefer named exports except where frameworks require a default. Destructure multiple fields and
  component props. Group JSX attributes by purpose and preserve spread precedence. Simple inline
  objects are fine. Extract reusable components.
- Use `T[]` for simple types, `Array<T>` for complex types and `ReadonlyArray<T>` for read-only
  inputs. Reserve `readonly` for immutable contracts. Prefer literal unions unless runtime enums are
  needed. Sort primitive types alphabetically and domain values semantically. Use named enum
  members.
- Validate external data. Allow `!` for known TypeScript test data. Justify local production
  exceptions when the algorithm guarantees the value.
- Initialize cheap essential values directly. Build expensive optional structures once on first use.
  Start servers and connections explicitly. Avoid immediate wrapper calls that merely silence
  `bun/no-side-effects-on-import`.
- Use `return await` for async stack traces. Parallelize independent operations when failure
  handling permits. Prefer `Bun.sleep` in Bun-only code. The rule targets `*.bun.ts`, `*.bun.js` and
  Bun directories named `bun`.
- Use functional React updates such as `setCount((state) => state + 1)`. The rule catches state
  spreads. Use `useEffectEvent` for current values that should not trigger resubscription.
- Set appropriate network timeouts. The linter suggests `AbortSignal.timeout` for manual timers.
  Review requests without signals separately. Centralize environment validation and configure
  project-specific text and module restrictions locally.
- Preserve intentional line breaks after object opening braces. Formatting groups imports and sorts
  package scripts alphabetically. Lint sorts named imports and checks identifier declarations only
  in JSX and TSX to allow HTML tags.
- Review JSDoc manually. Keep tags together. Include names and descriptions for documented
  parameters and properties. In JavaScript, type parameters and returns and describe and type
  yielded values. In TypeScript, describe returns when useful. Optional `@throws` tags need a type
  and description.

## Rule history

The repository tracks available lint rule IDs in `lint-rules.txt`. See `AGENTS.md` for the upgrade
procedure. The inventory includes disabled rules.
