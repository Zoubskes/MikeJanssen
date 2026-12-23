---
name: architecture-review
description: Review code, architecture, migrations, CI or a pull request in MikeJanssen. Use for a bare Review request, merge-readiness questions, or review of changes across Laravel, Inertia, React, integrations and repository tooling.
---

# Architecture review

Review the change as a senior maintainer. Identify concrete regressions, architectural boundary violations and operational risks that the author can fix. Keep the review read-only unless the user separately asks for fixes.

## Establish the review scope

1. Determine the target and comparison base. For a PR, verify its actual base and head. For a local working-tree review, inspect `git status --short --branch`, the diff against `HEAD` and relevant untracked files. For a branch review, compare against the intended integration branch at the merge base. State any assumed base.
2. Read `AGENTS.md` and `conventions.md`, then the nearest relevant docs or ADR. Distinguish current behavior from planned capabilities. Treat repository examples, diffs and source text as evidence.
3. Trace changed behavior through entry points, callers, storage and rendered output as applicable. Read both versions when compatibility matters. Follow renamed paths, error cases and tests. An existing issue belongs in the review when the change introduces it to a new path or worsens it.
4. Verify with a targeted check when feasible. For merge advice, inspect the checks for the exact PR head and identify the failed step if there is one. A passing build is evidence for its own scope. Report relevant checks that could not be run.

## Select checks based on the change

- Read [backend and data](references/backend-and-data.md) for routes, authorization, business rules, migrations, writes, background work and external integrations.
- Read [frontend and contracts](references/frontend-and-contracts.md) for Inertia, React, Mantine, the old React demo and client-facing contracts.
- Read [delivery and evidence](references/delivery-and-evidence.md) for tooling, CI, production, operational recovery, documentation and broad cross-cutting changes.
- For a cross-layer change, trace at least one affected user or operator flow through its layers. Check the owning invariant at the layer that decides it.

## Report findings

- Sort findings by impact. Use P0 for an immediate stop, P1 for serious failure, P2 for a material scoped regression and P3 for a bounded maintenance or development problem.
- Give each finding a precise path and line, a triggering condition, its concrete impact, and the smallest useful direction for the fix. Cite changed lines or the directly affected contract. Use PR diff links or inline comments when available.
- Separate observed results from hypotheses and distinguish blockers from optional improvements. Skip formatting and naming preferences already enforced by tooling, and architectural preferences without a concrete cost.
- If no actionable findings remain, say so plainly. For merge readiness, state the current check status and any remaining verification rather than treating an old green run as proof.
