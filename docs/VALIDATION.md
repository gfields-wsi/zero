# Zero v0.1.0 validation

Validated December 12, 2026 against the selected WSI Plus source snapshot recorded in provenance.json.

| Check | Result |
| --- | --- |
| Extracted regression, parity, and adapter tests | 411 passed; 0 failed, skipped, or cancelled |
| Frozen held-out scenarios | 49 passed; 0 failed |
| Generated contract combinations | 23,949 passed; 0 failed or skipped |
| Library TypeScript/build | Passed; ESM JavaScript and declarations generated |
| Example TypeScript/production build | Passed |
| Packed-artifact consumer | Passed: separate install, Node execution, type declarations, Vite production build |
| Browser example | Passed in Chrome: greeting, SEO explanation, action request with preserved path/query, reset, customer switching, refresh discarding pending consent |
| Browser diagnostics | No errors observed during checked flows |
| Clean checkout | Frozen dependency install, 411 tests, type checks, both builds, and isolated packed consumer passed |
| Independent implementation review | No blocking defects; corrected packaged adapter link and version-dependent verification filename |

The 411 tests include 402 retained regression tests, four exact source/built parity tests, and five reference-adapter tests. Generated contract counts are finite combinations, not unique phrasings or a guarantee of unrestricted understanding. The current held-out corpus results are generated under artifacts/ alongside contract evidence. Historical WSI Plus results in docs/inherited are not Zero results.

Browser checks were conducted through the browser UI. Firefox, WebKit, and a full responsive-device matrix were not run for Zero. Audit/PDF execution is intentionally excluded.

Publication and clean-checkout verification are recorded separately in RELEASE.md after they complete.
