# Zero acceptance test plan

## Release gates

| Layer | Check | Acceptance |
| --- | --- | --- |
| Frozen provenance | Hash every original dependency snapshot | All selected hashes match provenance |
| Content | Compare complete response catalogs, metadata, patterns, and ordering | Exact deep equality |
| Behavior parity | Compare frozen source, extracted source, and compiled engine across authored examples, task states, and multi-turn traces | Exact replies, action fields, targets, and memory |
| Regression | Run retained conversation, parsing, contract and held-out tests | No failures or skipped tests |
| Host integration | Test selection/reset, consent cleanup, multi-target ownership, full URLs, report lookup | Original lifecycle represented accurately |
| Package | Install packed artifact in independent consumer | Node execution, declarations, and Vite build succeed |
| Browser | Load example, greet, ask SEO question, emit action, switch customer, reset/refresh | Correct text, clear unexecuted labels, no runtime/page errors |
| Publication | Clean checkout/install/build/test and inspect remote branch/tag | Reproducible commit and v0.1.0 tag |

## Commands and evidence

Run the commands in the README from the repository root. Run `pnpm build` before tests because parity and adapter tests also import the compiled package. Contract and holdout evidence is written to ignored `artifacts/`; no test should update tracked source or QA evidence. The validation report records actual totals and browser coverage.

The retained executable test list is in `retained-tests.json`. Original test plans and historical reports live under `inherited/`; they are references, not current Zero results. The source baseline's 407 tests include backend tests outside Zero's scope. Report Zero totals independently.

## Scenarios

Cover first-use/greetings, authored input examples, case/punctuation/politeness, learning versus execution, SEO explanations, purpose-aware follow-ups, compound questions, unsupported tools, arbitrary sites, malformed URLs, unknown brands requiring a URL, explicit path/query preservation, correction, pending confirmation/decline, cancellation, report progress/status/actions, repeated fallback/repair, bounded unmatched memory, unrelated topic transitions, and fresh sessions.

Catalog equality alone is insufficient: inline literals and formatting in routing are protected by byte-preserved source plus result parity. The content inventory includes every string/template literal, including recognition fragments and diagnostic strings, without claiming each is a reachable standalone reply.

The finite corpus and generated input/state combinations do not prove understanding of arbitrary language. Full audit execution, PDF downloads, original WSI Plus layout, and external network service behavior are outside this package's acceptance boundary.
