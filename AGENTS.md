# Rheactor Bun Config

These instructions apply to the preset repository. For consumer setup, follow README.md.

## Editing

- Use Bun 1.5+ and its native tools. Keep the Oxc-compatible config filenames. Do not install
  standalone Oxc runners.
- Edit `src/lint.ts`, `src/fmt.ts` and `src/ignore-patterns.ts`. Keep root configs as one-line
  reexports. Use `#/` internally and preserve the public `/lint` and `/fmt` exports.
- Preserve unrelated rules, exclusions and fixture directives. Document matching Bun defaults as
  comments, e.g. `// "eslint/for-direction": "warn",`. Activate entries when options or severity
  differ.
- Preserve the BOM fixture and the separate legacy CommonJS lint pass. Run `bun run fix:fmt`,
  `bun run lint` and `bun pm pack --dry-run`. Test package resolution in an isolated consumer after
  changing aliases or exports.
- Validate and commit each independent change locally before starting the next. Review staged hunks,
  exclude unrelated edits and check status and history at the end. Push only on explicit request.

## Review a new Bun version

The first line of `lint-rules.txt` records the baseline revision. The remaining lines list every
available lint rule, including disabled rules. Run this PowerShell block from the repository root to
print only added IDs:

```powershell
$baseline = Get-Content lint-rules.txt
$baseline[0]
bun --revision
$current = @(bun lint --no-script --rules)
if ($LASTEXITCODE -ne 0 -or !$current.Count) { throw "Cannot list Bun rules" }
$current | Where-Object { $_ -cnotin $baseline }
```

1. Review additions before replacing the baseline. Treat renamed rules as possible additions. This
   comparison cannot detect changed defaults, options or formatter features.
2. In a temporary copy, clear rules and overrides while keeping plugins and options. Run
   `bun lint --no-script --print-config=src/ignore-patterns.ts`. Available rules absent from that
   configuration are off for that context.
3. Document defaults, implement approved changes and update fixtures. After review, use the same Bun
   binary and the verified list above to refresh the snapshot:

```powershell
$revision = bun --revision
if ($LASTEXITCODE -ne 0 -or !$revision -or !$current.Count) { throw "Missing revision or rules" }
[IO.File]::WriteAllLines((Resolve-Path lint-rules.txt).Path, @("# Bun $revision") + $current)
```

Review the snapshot diff and rerun the comparison. Only the baseline and installed versions should
print.
