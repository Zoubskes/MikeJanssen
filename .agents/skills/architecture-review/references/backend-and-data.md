# Backend and data review

Use the [system architecture](../../../../docs/architecture/index.md), [paginacontracts](../../../../docs/architecture/inertia.md) and relevant use case as the project contract.

## Ownership and access

- Trace the route and middleware through validation, authorization, queries and response. Controllers orchestrate and translate HTTP. Shared business rules belong where all their callers can use them.
- For reads, compare visibility across entry points that expose the same objects. For writes, check authorization and relevant state transitions server-side. Check asynchronous entry points as well as HTTP when they invoke the same operation.
- Confirm public responses use an explicit field selection. Watch for direct model serialization, newly included relations or shared props that cross the browser boundary unintentionally.
- Check that errors fit the route contract. A domain or form rejection should preserve useful input and feedback. Missing or hidden resources should follow the intended public behavior.

## Database and background work

- Follow each schema change from deployment through old and new code. Check compatibility with populated rows, resource costs of backfills, constraints, and what rollback can recover. SQLite development coverage may miss behavior in the target database engine.
- Verify filter and sort input is bounded. Look for queries per item, unbounded collections and unstable pagination. Require query-plan or workload evidence before claiming a performance bottleneck.
- For multi-step writes, check which state becomes visible if a step fails or is retried. Review transaction boundaries and after-commit side effects. An in-memory flag or disabled button protects only one process or client.
- For import and external operations, examine retries, concurrency, stable identifiers and incomplete results. Keep external network latency outside database transactions when possible. Check that updates preserve the last valid public state when publishing fails.
- Check test evidence against the failure mode. Re-running a job against the same input, simulating a partial failure or testing previously stored data verifies a different invariant from a successful clean run.
