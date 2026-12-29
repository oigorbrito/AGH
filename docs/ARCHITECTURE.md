# Architecture

**STATUS: PROVISIONAL — port stage 2**

This document describes only components present on `port/2-default-loop`. It does not
describe a complete or runnable Agnes Harness application.

## Purpose

The repository retains its Python evidence harness and adds the upstream
Agnes Harness TypeScript packages in cumulative stages. Stage 2 contains the
Core execution library, default loop, plugin runtime, and their workspace
dependencies. The source and package inventory are recorded in
[`UPSTREAM-PORT.md`](UPSTREAM-PORT.md).

## System boundary

The imported packages are libraries in one pnpm workspace. The port does not
include a process host, model-provider adapter, daemon, client, or user
interface. The existing Python harness continues to assess repository-local
evidence; it is not part of the Core runtime.

## Components

Stage 2 adds `@agnes/loop-default`, `@agnes/plugin-runtime`, `@agnes/cordis`,
`@agnes/cordis-loader`, and `@agnes/cosmokit` on top of the Stage 1 packages.
These provide the default workflow and plugin lifecycle/runtime primitives.
They do not provide a production Host.

Stage 1 includes `@agnes/core`, `@agnes/core-common`,
`@agnes/core-child-control`, `@agnes/core-ledger`, `@agnes/core-effects`,
`@agnes/protocol`, `@agnes/protocol-validation`,
`@agnes/resource-control-contracts`, and `@agnes/extension-api`. Workspace
dependencies follow the upstream package manifests. Node and pnpm versions are
pinned at the repository root.

## External interfaces

The public interfaces are the package exports declared in each copied
`package.json`. Consumers must use those exports. Core receives provider,
storage, filesystem, timer, and other effect seams through its typed APIs; this
branch supplies the default loop and plugin runtime, but does not supply
production Host implementations for those seams.

## Data flow

Callers construct a Core `Kernel` with typed seams, registries, protocol
contracts, and storage. Core executes session operations and records durable
events through the ledger packages. Model and tool execution require ports
provided by a Host integration; the current branch can be exercised with the
upstream test fakes only. The default loop drives model calls, tools, approvals,
and continuation when those typed ports are supplied.

## Security-relevant trust boundaries

Core policy and effect contracts are present, but this branch does not provide
an operating-system sandbox, authenticated daemon, or production credential
store. No security property of a complete application is claimed from the
library port alone.

## Invariants

- Documentation must not claim the existence of components or controls that do not exist.
- Architecture changes that modify interfaces, trust boundaries, build/release behavior, or dependency topology must update this document.
- Copied upstream APIs remain source-compatible with the recorded upstream revision unless a later port record explicitly identifies an adaptation.

## Decision log

1. The source is pinned to `AgnesAI-Labs/agnes-harness@d68303824397ab04b0070547f0d4cb546eb5b60a`.
2. The branches are cumulative: Core, then default loop, then optional plugin payloads.
3. Keep the destination's project license-selection gate open. Preserve the upstream Apache license and notices under `third-party/agnes-harness/` and package-local licenses beside imported packages.
4. Do not copy Host, daemon, CLI, Web, or Desktop into these three stages; document the resulting runtime boundary.
