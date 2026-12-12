# Customize Zero for your application

**The included WSI+ conversations are a worked example, not universal application content. Before deploying Zero for another use case, create or update the input phrases, recognition patterns, response strings, alternative responses, follow-ups, and fallbacks for that application.**

Use the [WSI+ input/response inventory](CONVERSATION-CONTENT.md) to see how an authored input relates to a response and contextual follow-up. Keep the original WSI+ examples and frozen baseline as a reference; put application-specific changes in your own maintained source version and release.

For a complete cross-domain example, see [Adapting Zero: Offline Fitness Kiosk](examples/OFFLINE-FITNESS-KIOSK.md). It maps WSI+ concepts to a different domain and shows content changes, memory/actions, recovery conversations, offline packaging, and proposed tests. The fitness functionality is illustrative, not implemented.

## What each application must author

| Content | What to customize |
| --- | --- |
| Input strings | Real questions and requests users will type, including synonyms, abbreviations, politeness, corrections, and common paraphrases. |
| Recognition patterns | Authored `examples` are recognized through normalized exact matching. Update patterns to cover broader paraphrases and review routing rules for the intended action and context. |
| Response strings | Answers using your product identity, domain vocabulary, actual capabilities, UI names, and supported actions. |
| Alternative responses | Appropriate wording variants for the same intent. Define when each variant is selected and keep meaning, capability claims, and action/consent behavior consistent. |
| Follow-ups and clarification | Contextual continuations, questions for missing information, corrections, and confirmation/decline behavior. |
| Fallbacks and repair | Application-specific responses to unsupported or unrecognized requests, including repeated misses and a supported next step. |
| Templates | Dynamic fields and their meanings, such as customer/site identifiers and task/report states. Keep every placeholder aligned with the code that fills it. |

Alternative wording, a topic follow-up, and a fallback have different purposes. Do not treat them as interchangeable strings or add random selection without an explicit selection rule and tests. Zero's existing variations follow its authored routing/context behavior; it does not generate new alternatives or learn new inputs automatically.

## Follow the WSI+ example

The WSI+ `connection` card pairs inputs such as “Is this working?” and “Can you see my message?” with “I can read your message. How can I help?” Its follow-up is “I’m here whenever you’re ready.” Use that structure when authoring your own content.

For a different use case, an order-support application might define:

| Field | Illustrative application content |
| --- | --- |
| Inputs | “Where is my order?”, “Can I track my delivery?”, “Has my order shipped?” |
| Missing-information response | “What is your order number?” |
| Alternative for the same missing-information intent | “Please share your order number so we can check the delivery status.” |
| Contextual follow-up | “You can find the order number in your confirmation email.” |
| Unsupported-request fallback | “I can help with order status and delivery questions. What would you like to check?” |

These are authoring examples, not installed Zero behavior. Order lookup needs its own matching, memory, action routing, and host integration; changing strings alone cannot implement it. Never state that an order was retrieved, an audit started, or a report opened unless the host supports the operation and provides truthful state.

## Where to make changes

- `src/promptLibrary.ts` and `src/expandedSeo.ts`: authored input examples, patterns, primary responses, follow-ups, and contextual follow-ups.
- `src/assistantResponses.ts`: shared response strings, including variants and repair/fallback entries.
- `src/conversation.ts`, `src/auditTopic.ts`, and `src/reportConversation.ts`: inline strings, domain-specific templates, state transitions, and response selection. Domain changes can also require input/parsing helpers and result/action types to change.

These are source-level extension points, not a runtime configuration interface. v0.1 does not accept a custom response pack through `converse`. Do not mutate imported catalog globals in a host application. Maintain a reviewed application-specific source version, build it, and pin its version. Preserve IDs/order unless you deliberately update every dependent reference and matching rule.

## Adapt the application UI separately

The original WSI+ SEO Audit and Audit Report cards are limited reference presentations. Zero itself does not render these cards or arbitrary structured UI; the host owns rendering. For another use case, implement the appropriate components and connect them to application-specific actions/state. Conversation “prompt cards” are content records, not visual components. See [UI capabilities and extension](UI-CAPABILITIES.md).

## Verify the custom use case

1. Write expected input, response/meaning, alternative-selection, action, and memory cases before changing behavior. Include multi-turn traces, negative/unsupported requests, corrections, fallbacks, and fresh sessions.
2. Update recognition and routing alongside the strings. Check that educational questions do not start tools and that unrelated inputs do not match overly broad patterns.
3. Review every WSI+ reference: branding, customer defaults, marketing/SEO answers, UI instructions, audit/report claims, and privacy/storage statements. Replace or retain each deliberately to match the application's actual behavior.
4. Add application-specific tests. The frozen WSI+ parity suite intentionally detects content changes; keep it as the original reference and separate the custom application's acceptance suite. Do not rewrite historical evidence to imply WSI+ parity still passes after a deliberate customization.
5. Regenerate the inventory with `pnpm inventory`, review the displayed input/response/follow-up relationships, and publish a versioned application build only after its tests pass.
