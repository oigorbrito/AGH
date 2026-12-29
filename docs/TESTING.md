# Testing

## Canonical local verification

```bash
python scripts/harness.py
python -m unittest discover -s tests -v
pnpm typecheck
pnpm test:core
pnpm test:default-loop
pnpm test:optional-plugins
```

The TypeScript packages use Node `24.20.0` and pnpm `10.34.5`, pinned by
`.node-version` and `package.json`. On a fresh checkout, prepare the local
runtime with `mise trust` and `mise install`. Use the repository toolchain
entry for installs and checks:

```bash
mise exec -- node tools/toolchain/run.mjs install --frozen-lockfile
mise exec -- node tools/toolchain/run.mjs typecheck
mise exec -- node tools/toolchain/run.mjs test:core
mise exec -- node tools/toolchain/run.mjs test:default-loop
mise exec -- node tools/toolchain/run.mjs test:optional-plugins
```

## Current test scope

The Python tests cover the evidence harness. `test:core` selects upstream
contract tests for the Core dependency closure. `test:default-loop` covers the
Core kernel/gate loop cases, plugin runtime, Cordis, and loader. The TypeScript
build checks all imported production source. Host, daemon, CLI, UI, and bundled
optional plugin package-manager integration remain outside this branch. The
optional plugin check validates all 16 source manifests/licenses and reports
the two entrypoints absent in this upstream revision as explicit gaps.

## Maturity trigger

- OSPS Level 2: automated tests must be run by CI before a change is accepted when required by the applicable control.
- OSPS Level 3: documentation must explain when/how tests run, and material changes must add or update tests according to documented policy.

The harness does not claim that a repository is at Level 2/3 merely because this file exists.
