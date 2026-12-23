# Frontend and contract review

Use the [design conventions](../../../../docs/design/index.md), [screen patterns](../../../../docs/design/patterns.md) and [migration guide](../../../../docs/architecture/migration.md).

## Contracts and state

- Follow a changed Laravel route to its actual Inertia page and layout. Compare selected PHP fields with TypeScript consumers, including optional and absent values. Type declarations alone cannot establish what the server sends.
- Keep server decisions on the server and transient UI interactions near their components. For shareable state, exercise direct opening, reload, back navigation and rapid changes. Check whether a local copy could drift from Inertia props or the URL.
- For forms, trace valid submission, Laravel field errors and repeated submission. Check preservation of input, feedback and redirect behavior. Look for updating the wrong item after navigation or a stale response.
- When migrating from the demo, compare behavior at the public route before and after the change. Verify component reuse through props and the appropriate router or layout for each app.

## User experience and rendering

- Check empty, error, loading and success states if the change affects them. Look for inaccessible controls or meaning carried by color alone. Verify focus, accessible names and mobile interaction for changed flows where feasible.
- Review layout and theme boundaries when adding Mantine or CSS. Check that global rules are scoped appropriately and that shared components can be used without feature-specific dependencies.
- For SSR or deployment-sensitive changes, check the first HTML response, deep links, asset base paths, metadata and client hydration. Browser-only APIs in shared render paths need a compatible boundary.
- Verify the behavior with a representative feature or browser test. A snapshot or a component typecheck alone cannot prove navigation, accessibility or integration behavior.
