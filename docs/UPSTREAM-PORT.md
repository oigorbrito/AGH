# Incremental upstream port

## Source and license

- Repository: <https://github.com/AgnesAI-Labs/agnes-harness>
- Source revision: `d68303824397ab04b0070547f0d4cb546eb5b60a`
- Project-authored source license: Apache License 2.0; the copied text is in
  [`third-party/agnes-harness/LICENSE`](../third-party/agnes-harness/LICENSE).
- Upstream attribution is retained in
  [`third-party/agnes-harness/NOTICE`](../third-party/agnes-harness/NOTICE) and
  in package-local license files.
- The destination project's own license remains unselected, as required by
  [`LICENSE-SELECT.md`](../LICENSE-SELECT.md). The source license applies to
  the copied upstream material only.

## Stage 1: `port/1-core`

Copied from the source revision above:

- `packages/core`
- `packages/core-common`
- `packages/core-child-control`
- `packages/core-ledger`
- `packages/core-effects`
- `packages/protocol`
- `packages/protocol-validation`
- `packages/resource-control-contracts`
- `packages/extension-api`
- `docs/guide/security.md` and `docs/guide/security.zh-CN.md`, retained because
  the Core common contract tests check their documented gaps.
- The source-pinned Node/pnpm toolchain and TypeScript build configuration.

The optional package-manager test dependencies on AI providers and loops are
omitted from Core's package manifest in this stage. Core's runtime dependency
edges and source files are unchanged. Package tsconfigs exclude the upstream
root Vitest project and generator files that require packages outside this
stage; the selected contract tests run separately through Vitest.

## Stage 2: `port/2-default-loop`

Adds `packages/loop-default`, `packages/plugin-runtime`, `packages/cordis`,
`packages/cordis-loader`, and `packages/cosmokit`, including their original
package-local MIT license and vendoring records.

## Stage 3: `port/3-optional-plugins`

Adds the 16 official bundled plugin payloads from
`packages/package-manager/bundled-plugins`:

- `browser` (`@agnes/browser`)
- `computer-use` (`@agnes/computer-use`)
- `conversation-ui` (`@agnes/conversation-ui`)
- `deliverables-ui` (`@agnes/deliverables-ui`)
- `document-reader` (`@agnes/document-reader`)
- `fusion-x` (`@agnes/fusion-x`)
- `goal-ui` (`@agnes/goal-ui`)
- `interaction-ui` (`@agnes/interaction-ui`)
- `jev-loop` (`@agnes/jev-loop`)
- `judgment` (`@agnes/judgment`)
- `knowledge` (`@agnes/knowledge`)
- `mcp-helper` (`@agnes/mcp-helper`)
- `navigation-ui` (`@agnes/navigation-ui`)
- `plugin-helper` (`@agnes/plugin-helper`)
- `skill-helper` (`@agnes/skill-helper`)
- `superagent` (`@agnes/superagent`)

Every payload keeps its upstream `package.json`, README, sources, and local
license files. `jev-loop`, `judgment`, `knowledge`, and `superagent` also retain
their `NOTICE`; `document-reader` retains its bundled third-party notices under
`src/notices/`. The source revision has no `index.mjs` in `computer-use`,
`fusion-x`, `jev-loop`, `judgment`, `knowledge`, or `superagent`, although their
manifests export that path. The optional-payload check reports these as
upstream gaps. The payloads are not added as workspace
packages because that would require omitted `@agnes/web*` and Host packages.

This stage does not include Host, daemon, CLI, Web, Desktop, or the package
manager service that installs and runs these payloads. Several payload
manifests therefore retain dependencies that are absent from this destination,
including `@agnes/web-client`, `@agnes/web-ui`, `@agnes/web`,
`@agnes/web-units`, `@agnes/web-foundation`, and `@agnes/web-conversation`.
Their development dependencies also include React and its types, `playwright-core`,
and the document-reader stack (`@hyzyla/pdfium`, `tesseract-wasm`, language
data, `word-extractor`, and `yauzl`). These are not installed in the root
workspace because the payloads remain outside it.
The plugin packages are upstream payloads, not an integrated or standalone
Agnes Harness application.

## Compatibility boundary

The destination remains a Python evidence-harness repository and adds the
upstream TypeScript workspace alongside it. Each stage is cumulative and is
verified independently. The upstream Core APIs and package exports are kept
intact; no compatibility promise is made for runtime components that are not
included in a stage.
