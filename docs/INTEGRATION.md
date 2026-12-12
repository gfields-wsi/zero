# Integration contract

The engine is synchronous and deterministic for a given input, customer/run arrays, and memory. Do not share memory across users. Returned memory can contain bounded unmatched utterances; the engine does not transmit or persist them. Hosts decide whether to retain them.

`examples/chat/adapter.ts` is a reference integration, separate from the package's public engine API. It validates customer selection, isolates memory, clears all conversational memory on customer switching, and provides reset. It returns effects without executing them.

## Match the WSI Plus lifecycle

1. Call `converse` and retain returned memory under the active customer.
2. For a single audit, use the result's customer ID, reset that customer's memory to audit topic/target context while retaining the turn count, switch selection, and launch the resolved URL under that customer. For multiple targets, clear the selected customer's memory and launch each URL under the currently selected customer.
3. Use `requestedAuditUrl` with the original message and each resolved site to preserve explicit scheme, path, case, and query. A returned site alone may be a canonical hostname.
4. For stop, clear `pending`, `pendingAudit`, and `auditDiscussion`, then cancel every running job owned by the current customer. Do not fabricate completed or stopped state until the host has handled the operation.
5. For report actions, resolve the returned run ID in actual run state and execute only when a usable report URL is available. Surface host failures separately from the copied acknowledgement.
6. On customer switching clear all conversational memory, as WSI Plus does. Task runs may remain host-owned. On a full reset, also clear/cancel task state and chat history according to the host's lifecycle.

Hosts must supply valid selected customer IDs, unique customer IDs, and domains. `runs` must reflect actual status: running, complete, partial, failed, or stopped. Array order matters to latest-report selection. The engine does not inspect remote services or verify report availability.

## Public API

The package exports `converse`, `ConversationMemory`, `ConversationResult`, `AuditRun`, `RoutingCustomer`, `AuditIntent`, `parseAuditIntent`, `requestedAuditUrl`, `isAuditUrl`, `activeStage`, `stageProgress`, and `AUDIT_STAGES`. Keep imports at the package root; internal module paths are not supported exports. Use the original five arguments and optional memory; the recursion-depth parameter remains an implementation detail.

Only ESM consumption is supported in v0.1. Node 24 is the development/test baseline. Browser applications require ES2022-capable environments. No CommonJS build, storage layer, telemetry, LLM, plugin API, or network executor is bundled.
