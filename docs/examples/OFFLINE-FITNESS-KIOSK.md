# Adapting Zero: Offline Fitness Kiosk

This worked example shows the modifications needed to adapt Zero from WSI+ marketing/SEO conversations to a disconnected fitness kiosk. **It is an illustrative design, not an implemented fitness engine, tested exercise program, or new sample UI.** The shipped Zero runtime and WSI+ strings remain unchanged.

The goal is a bounded assistant that helps a visitor browse a locally approved session library, view exercise explanations, and control a session timer. Content is authored in advance; it is not generated or personalized through model inference.

## 1. Map the original use case to the new application

| WSI+ concept | Fitness kiosk adaptation | Work required |
| --- | --- | --- |
| Marketing/SEO prompt cards | Kiosk help, session browsing, exercise explanations, timer controls | Author new input examples, patterns, answers, alternatives, and follow-ups. |
| Customer/site context | Visitor session, selected content, duration, equipment filter | Replace customer/site targeting and domain-specific memory. |
| Audit request | Request to show content or start/pause/resume/stop a session | Replace audit parsing, action types, and host handlers. |
| Audit/report status | Actual timer/session status and local media availability | Supply truthful host state and matching status messages. |
| Audit clarification | Missing duration, missing selection, ambiguous timer command | Implement focused questions with an explicit pending state. |
| Generic repair and unsupported-tool replies | Targeted fitness-kiosk recovery and capability boundaries | Author appropriate reprompts and fallback paths. |
| Browser refresh/reset | End visitor session, idle timeout, restart | Clear visitor conversation and cancel/reset host state. |
| Live website/PDF backend | Local content catalog, media viewer, and timer | Remove network dependencies from the kiosk path. |

Input normalization, deterministic matching, authored reply selection, bounded context, and the separation between conversation decisions and host execution are reusable foundations. The current source interleaves those foundations with audit-specific branches. Separating/replacing that domain logic is real implementation work; changing response text alone is insufficient.

## 2. Define the content and supported behavior

For this example, a visitor can browse approved sessions by duration and equipment, view an exercise description, select a session, and control its timer. Only locally installed content is available. The assistant does not diagnose conditions, infer physical suitability, or create individualized exercise programs.

| Intent | Authored input examples | Reply or next step |
| --- | --- | --- |
| Capabilities | “What can I do here?”, “How does this work?” | “I can show available sessions, explain exercises, and control the session timer.” |
| Browse sessions | “Show me a session”, “What sessions are available?” | Ask for duration if it is missing. |
| Duration clarification | “Ten minutes”, “10 min”, “Something short” | Recognize supported durations; clarify vague wording rather than silently choosing a duration. |
| Explain exercise | “What is this exercise?”, “Show me how it works” | Resolve the selected exercise or ask which one; display approved local content. |
| Start | “Start this session”, “Begin the selected session” | Request start only when a session is selected. |
| Ambiguous control | “I'm done” during an active session | “Do you want to pause the session or finish it?” |
| Explicit stop | “Stop the session” | Request stop immediately; do not force an additional clarification. |
| Unsupported request | “Fetch my cloud workout history” | Explain the offline boundary and offer available local capabilities. |

Author input variations from the intended audience. Zero currently recognizes catalog examples through normalized exact matching and uses patterns/routing for additional phrasing. A few example sentences do not establish broad language coverage.

### Illustrative content record

```ts
// Design sketch for the adapted application; this is not a Zero v0.1 plugin API.
const chooseDuration = {
  id: 'choose-duration',
  examples: ['Show me a session', 'What sessions are available?'],
  response: 'How much time do you have?',
  alternativeResponse: 'What session duration would you like?',
  targetedReprompt: 'Choose a session duration: 10, 20, or 30 minutes.',
  generalRepair: 'I can help you choose a session or control the timer.',
};
```

In this example, use the primary wording on the first ask, the targeted reprompt after an unsupported duration, and a general repair plus visible choices after another miss. The alternative wording is an editorial replacement for the primary prompt unless the application deliberately defines and tests another selection rule. Do not choose variants randomly or confuse a follow-up with a retry message.

## 3. Replace memory, routing, and actions

Create an application-specific conversation entry point instead of passing fitness records into the shipped customer/audit API. For example:

```ts
// Illustrative types for a maintained fitness adaptation, not current exports.
type FitnessMemory = {
  selectedSessionId?: string;
  selectedExerciseId?: string;
  durationMinutes?: number;
  pending?: 'duration' | 'session-selection' | 'pause-or-finish';
  misses: number;
};

type FitnessAction =
  | { action: 'show-sessions'; durationMinutes?: number }
  | { action: 'show-exercise'; exerciseId: string }
  | { action: 'start-session'; sessionId: string }
  | { action: 'pause-session' | 'resume-session' | 'stop-session' };
```

Replace SEO/audit topic evidence, website/customer parsing, report branches, memory fields, and associated result types. Review cross-references and catalog ordering when changing IDs. Keep general linguistic helpers only where their behavior still fits the new domain.

The host owns the installed content catalog and actual timer status. Starting, pausing, resuming, and stopping require corresponding local handlers. Conversation memory is not proof that a timer started. A request acknowledgement can say “Starting the selected session”; report “The session has started” only after host success. Missing media, failed starts, and unavailable actions need honest failure responses.

Informational requests such as “How do I start a session?” must explain the workflow without emitting a start action. A bare “yes” cannot start an unrelated task or revive a cleared question.

## 4. Design multi-turn recovery explicitly

### Reply and missing information

> Visitor: Show me a session.
>
> Kiosk: How much time do you have?
>
> Visitor: Ten minutes.
>
> Kiosk: Here are the available ten-minute sessions.
>
> Host: Displays matching local sessions; no timer starts.

A local selection sets `selectedSessionId`. “Start this session” then produces a start request. The host starts the timer and returns actual state before the kiosk confirms success.

### Targeted reprompt

> Kiosk: How much time do you have?
>
> Visitor: Not very long.
>
> Kiosk: Choose a session duration: 10, 20, or 30 minutes.
>
> Visitor: Twenty minutes.
>
> Host: Displays matching local sessions and clears the pending duration question.

### Disambiguation

> Host state: A session is running.
>
> Visitor: I'm done.
>
> Kiosk: Do you want to pause the session or finish it?
>
> Visitor: Pause.
>
> Host: Pauses the timer; the kiosk confirms the actual result.

“I'm done” with no active session should not ask to pause a nonexistent timer. An explicit “Stop the session” bypasses the pause-or-finish question.

### Repeated misses and session boundaries

> Visitor: [unrecognized request]
>
> Kiosk: I didn't recognize that. Are you choosing a session?
>
> Visitor: [another unrecognized request]
>
> Kiosk: I can help you choose a session or control the timer.
>
> Host: Shows supported choices and a clear start-over control.

This is a proposed recovery flow to implement and test, not existing fitness behavior. Clear pending questions and visitor memory on start-over, completed visitor reset, configured idle timeout, and application restart. A new visitor saying “yes” must not confirm the previous visitor's request.

### Adapt visual cards in the host

WSI+ provides SEO Audit and Audit Report card presentations as limited UI examples. Zero does not bundle those renderers or generate arbitrary visual cards. A fitness kiosk would implement its own session selector, exercise display, and timer controls, mapping real host state and conversation actions to those components. A conversation prompt card is not a UI component. See [UI capabilities](../UI-CAPABILITIES.md). These fitness components are proposed examples; this document does not implement them.

## 5. Package for disconnected operation

- Install the compiled application, compatible JavaScript runtime/browser, approved session catalog, exercise text/media, fonts, and icons locally. Use a local application server or desktop shell so startup does not depend on a remote website. Do not rely on an online page having been cached once.
- Load rules/content from local storage into application memory. Keep visitor conversation state in RAM by default; persistent history/preferences are a separate application feature. Avoid CDN assets, remote analytics, login dependencies, and remote tool calls in the offline path.
- Touch/keyboard input can use the local UI. Voice input/output requires separately installed offline speech recognition/synthesis; Zero does not supply those components.
- Measure cold-start time, response latency, peak RAM, storage/media size, and behavior over long sessions on the target device. Zero has no established minimum hardware specification, and a tiny microcontroller may require a port rather than the current JavaScript build.
- Define how kiosk content/software updates are installed and versioned before disconnecting the machine. Validate a cold boot with networking disabled, not only an already-open browser tab.

## 6. Adapt the tests and acceptance criteria

These are proposed tests for the new application, not fitness test results. Preserve the original WSI+ implementation and frozen parity evidence as a reference. Create a separate fitness acceptance suite; do not relabel deliberate domain changes as WSI+ parity passes.

| Scenario | Required result |
| --- | --- |
| Input examples and supported paraphrases | Correct fitness intent and relevant reply; no audit/report action or WSI branding leaks. |
| First ask, invalid answer, repeated miss | Defined prompt/reprompt/fallback sequence with visible recovery choices. |
| Ambiguous “I'm done” | Focused clarification only when an active session makes that ambiguity relevant. |
| “How do I start?” versus “Start this session” | Information never starts a timer; explicit execution requires a valid selection. |
| Unknown session/exercise, unavailable local media | Ask for selection or explain the real limitation; do not invent content or completion. |
| Pause/resume/stop and host failures | Action targets actual session state; confirmation reflects host success/failure. |
| New visitor, reset, idle timeout, restart | No stale visitor context or pending consent; task state is reconciled/reset by the host. |
| Offline cold boot | All supported conversations, media, and timer functions operate without external connectivity. |
| Resource/load tests | Meet budgets chosen for the actual device, including repeated sessions and media use. |

Regenerate the adapted content inventory and review primary replies, alternatives, reprompts, disambiguation questions, and fallbacks together. This example can guide a future live demo, but it does not add a fitness UI or implement the adaptation.
