# Agnes Harness operational gates

This plan tracks whether the port can execute the documented Arena path. A passing package port or preset contract is not evidence that the full application is operational.

## Evidence ledger

| Gate | Status | Evidence | Next action |
|---|---|---|---|
| Upstream execution profile identified | PASS | Handoff records upstream revision `cbfb8bb5d55dd2ea8a360818e5d3bf44853b5ca8`: packaged Agnes CLI, daemon/Host, preset `lean`, OpenAI-compatible adapter, and tools `read`, `write`, `edit`, `shell`, `agent`, `stop`. | Preserve this as the comparison target; verify source details against the pinned upstream before implementing runtime wiring. |
| Core port | UNKNOWN_EXTERNAL | PR #2 (`port/1-core`) is open. Its head was reported CI-green in the handoff; it is not merged into `main`. | Review and merge sequencing is outside this branch; keep downstream work based on the port branch. |
| Default loop / plugin runtime port | UNKNOWN_EXTERNAL | PR #3 (`port/2-default-loop`) is open. Its head was reported CI-green in the handoff; it is not merged into `main`. | Establish the cumulative base before treating the imported packages as integrated. |
| Lean profile contract | UNKNOWN_EXTERNAL | PR #5 adds `examples/arena/lean-preset.json` and `packages/core/test/arena-lean-profile.test.ts`; remote CI is pending. No local test was run. | Require the PR head's typecheck and Core test workflow to pass. |
| Host, daemon, worker, and runnable CLI path | GAP | The port record on PR #3 explicitly excludes Host, daemon, CLI, Web, Desktop, and package-manager service. | Implement the smallest Host/worker bootstrap that consumes the lean profile and can run with a fake provider. |
| OpenAI-compatible model adapter | GAP | The target adapter is identified in the handoff; no adapter or end-to-end request evidence is included in the current port branch. | Add adapter wiring and a no-credential contract test using a local fake HTTP server. |
| Arena-path end-to-end execution | GAP | No runnable application, end-to-end test, or execution receipt is present in this slice. | Run the CLI/Host path with the fake provider and the six-tool registry; retain logs and test evidence. |
| Local validation in this session | UNKNOWN_EXTERNAL | No local Git checkout was available; local tests were not executed. | Use GitHub Actions results for PR #5, then obtain a checkout only if local debugging is needed. |

## Sequence

1. Close the lean-profile contract gate with passing remote CI on PR #5.
2. Add the Host/worker bootstrap as a separate cumulative PR; keep provider responses and tools fake so no external inference is needed.
3. Add the OpenAI-compatible adapter and validate request/response mapping against a fake HTTP server.
4. Add a CLI entry point that loads the profile, starts Host/worker, and executes one deterministic tool cycle.
5. Run the Arena-shaped end-to-end test, then update the ledger from observed evidence only.

## Scope boundary

A validated profile is configuration evidence only. It does not establish a working CLI, Host, daemon, worker, model adapter, or Arena execution. No local test or provider inference is claimed here.
