# Delivery and evidence review

Use [test and CI documentation](../../../../docs/development/testing.md), [release procedures](../../../../docs/operations/releases.md) and [documentation maintenance](../../../../docs/development/documentation.md).

## Independent project checks

- The root React Router demo, `website/` and the VitePress site have separate entry points and dependencies. Verify working directories, lockfiles, runtime versions and lint scope. Confirm that generated files do not affect a source check.
- Check workflow trigger paths, permissions, environment and publish branch. A documentation build on a PR demonstrates buildability. A Pages deployment and an accessible production URL require separate evidence.
- Verify the first meaningful failure on the current commit. Cite the workflow, job and step. If a failure was present before the patch, establish whether this diff changes its impact or whether it is an independent merge constraint.

## Releases and documentation

- For changed deploy or data flows, trace health checks, timeouts, rollback and old data compatibility. Confirm where failures become observable and how the documented recovery is supposed to work.
- Check that public documentation does not expose real submission data, credentials or private operational material. Confirm that examples, links and scope match the branch and existing commands.
- Choose tests at the layer that owns the claim. Prefer one end-to-end check for the complete changed flow and focused tests for distinct invariants. Report skipped checks and evidence limits where they affect the conclusion.
