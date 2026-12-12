# UI and visual card capabilities

**Zero v0.1 has a limited conversation/action interface, not a general structured-UI or visual-card rendering system.** The reusable engine returns reply text, conversation memory, and typed action requests. The host application decides what to display and renders every visual component.

## Existing WSI+ reference patterns

The original WSI+ use case demonstrates two card presentations:

| Reference presentation | What it displays | Who renders it |
| --- | --- | --- |
| SEO Audit Card | Actual audit progress, stages, site, pages reviewed, and stopped/failed states | The WSI+ React application, using host-supplied run state. |
| Audit Report Card | Completed/partial audit report link and share/download controls | The WSI+ React application, using a real report URL and host handlers. |

These are two states/presentations of the original [WSI+ AuditCard component](https://github.com/gfields-wsi/wsiplus/blob/main/src/AuditCards.tsx), not a catalog of arbitrary Zero card types. They provide limited examples of linking conversational actions to a visual workflow.

The WSI+ component and its styles were not bundled into Zero's engine. The current Zero chat example displays text and clearly labeled unexecuted action requests; it does not render the SEO Audit or Audit Report cards. The response inventory's “prompt cards” are authored conversation records, not visual UI cards.

## Design reference for additional cards

Teams extending their application with additional structured UI or visual cards should consult the [Google Material Design 3 Cards reference](https://m3.material.io/components/cards/overview) as a design resource. Use it when planning application-specific cards beyond the WSI+ SEO Audit and Audit Report examples.

This is an optional design reference, not a built-in Zero renderer, dependency, or integration. The host application still implements the components, data bindings, states, accessibility, and action handlers. For an offline deployment, bundle the chosen implementation and its assets locally; the reference website is not a runtime requirement.

## What is supported and what must be added

The current `reply`, `audit`, `stop`, and `report` results let a host decide whether to show text, update a task view, or operate on a report. There is no exported generic visual-card schema, renderer registry, dynamic form builder, or automatic layout generation. Zero does not generate new UI components from natural-language requests.

The architecture is extendable through application-owned code. To add a session picker, exercise card, order summary, or another structured presentation:

1. Define the required application action and data/view model. A different domain can require adapting Zero's result types, routing, and memory; it is not a runtime plugin configuration in v0.1.
2. Implement the host component and map the appropriate result/state to that component. Supply actual data and handle button events through local or connected application services.
3. Define loading, empty, error, cancelled, and completed states and how they update the conversation. Keep response wording consistent with actual host outcomes.
4. Test the conversation-to-UI mapping, event handling, accessibility, and state/reset behavior in the application.

For a disconnected kiosk, bundle components, fonts, media, and data locally. Rendering a local card can work offline; the operation represented by its buttons still needs a functioning local handler. See the [offline fitness adaptation](examples/OFFLINE-FITNESS-KIOSK.md) for an illustrative domain change. No new card renderer or sample UI is implemented by this document.
