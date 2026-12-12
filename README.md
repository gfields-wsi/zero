# Zero

Zero is a lightweight, rules-based conversational engine for AI agents. It runs in application memory, delivering predefined responses and contextual follow-ups without model inference, API calls, or token costs.

A System One conversational layer for WSI Ventures projects: deterministic intent recognition, authored WSI marketing/SEO responses, follow-ups, clarification, repair, and host-handled action requests. This is a faithful extraction of WSI Plus, not an unrestricted language model or a configurable domain-neutral framework.

## Develop and test

Use Node 24 and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
pnpm typecheck
pnpm exec tsc -p examples/chat/tsconfig.json
pnpm build:example
pnpm test:package
pnpm dev
```

The library has no runtime dependencies. React and Vite belong to the separate example and development tooling. `dist/` contains ESM JavaScript and TypeScript declarations; it is generated rather than committed. `prepare` builds it when installing from Git or packing a release. No npm registry publication is configured.

## Reuse in another project

**Customize the conversation content for your use case before deployment.** The included WSI+ inputs and responses are a worked example. Each application must create or update its input phrases and matching patterns, response strings, alternative responses, follow-ups, and fallbacks to match its own users and capabilities. See the [customization guide](docs/CUSTOMIZATION.md) for the WSI+ example, source locations, and validation steps. In v0.1 this requires a maintained source adaptation; the package does not load custom response packs at runtime.

Install the versioned Git dependency with lifecycle scripts enabled:

```sh
npm install 'git+https://github.com/gfields-wsi/zero.git#v0.1.0'
```

Alternatively run `pnpm pack` in this checkout and install the resulting tarball. The packed package contains compiled code, declarations, and documentation. Git installs require build tools/development dependencies during preparation; the installed library itself has no runtime dependencies. Follow your package manager's dependency-build approval policy.

```ts
import { converse, type ConversationMemory } from '@wsi-ventures/zero';

const customers = [{ id: 'client', name: 'Client', domain: 'example.com' }];
let memory: ConversationMemory = {};
const result = converse('What is SEO?', 'client', customers, [], memory);
memory = result.memory;
console.log(result.text);
```

Keep each conversation's returned memory isolated. Supply real task state on subsequent turns. Customer IDs must be unique, the selected ID must exist, and customer domains must be populated. The engine does not persist anything. The host controls session lifetime and must discard memory and task history when starting a fresh session.

## Action boundary

`converse(message, selectedId, customers, runs, memory?)` returns a discriminated union:

| Action | Host responsibility |
| --- | --- |
| `reply` | Display `text` and retain returned `memory`. |
| `audit` | Execute a single or multiple requested targets, then supply actual run state. Preserve full requested URLs with `requestedAuditUrl(rawMessage, resolvedSite)`. |
| `stop` | Clear pending consent and stop running tasks for the current conversation/customer. The result itself has no target ID. |
| `report` | Resolve `runId`, then open/download/share the real report according to `operation`; handle missing or failed operations honestly. |

See [reference adapter](https://github.com/gfields-wsi/zero/blob/v0.1.0/examples/chat/adapter.ts) and [integration contract](docs/INTEGRATION.md) for the original WSI Plus lifecycle semantics. A single audit switches to its target customer; multi-target requests remain owned by the selected conversation. This behavior belongs to the host, not `converse` itself.

Existing strings remain unchanged, including WSI+ identity, customer defaults, UI instructions, and statements such as “I’m opening” a report. Hosts need the corresponding capabilities for those claims to be accurate. The example visibly labels action requests as unexecuted and performs no audits or report operations. PHP, PDF generation, analytics integrations, and the original application interface are excluded.

## UI and visual cards

Zero has limited structured-UI capabilities: its engine returns text, memory, and action requests; the host renders visual components. The original WSI+ use case demonstrates an **SEO Audit Card** and an **Audit Report Card**, not a general-purpose card system. Those renderers are not bundled in the Zero engine; the current chat example displays text and unexecuted action requests. Teams can extend the host with their own components and adapt action/data types as needed. See [UI capabilities and extension](docs/UI-CAPABILITIES.md).

## Content, tests, and provenance

- [Customize for your application](docs/CUSTOMIZATION.md): author inputs, responses, alternatives, follow-ups, and fallbacks using WSI+ as the reference.
- [Offline fitness kiosk adaptation](docs/examples/OFFLINE-FITNESS-KIOSK.md): a worked example of moving from WSI+ to a different domain, including offline operation and proposed acceptance tests.
- [Conversation content inventory](docs/CONVERSATION-CONTENT.md): exact strings, input examples, recognition patterns, templates, and source locations.
- [Zero test plan](docs/TEST-PLAN.md) and [validation report](docs/VALIDATION.md).
- [Inherited documentation](docs/inherited/README.md): original WSI Plus plans, acceptance matrix, historical reports, and response inventories.
- [Source provenance](docs/provenance.json): frozen upstream commit and selected local hashes.

The response catalogs remain internal implementation details. v0.1 does not provide response-pack injection, arbitrary tool registration, or mutable global customization. Other projects can reuse the WSI behavior with their own customer/run context. Changing content or routing should be a versioned change accompanied by regression tests. Preserve catalog order because response IDs and matching precedence depend on it.

This finite authored corpus does not establish unrestricted natural-language understanding or multilingual support. Input syntax validation is not a substitute for host-side URL/network security controls. The repository is public; no open-source license is added by this extraction.
