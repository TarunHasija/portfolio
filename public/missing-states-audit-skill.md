---
name: missing-states-audit
description: Audit a Figma design or screenshots for missing UI states and flow steps, such as loading, empty, error, offline, hover, focus, validation and dead ends. Use whenever someone asks what states, edge cases or screens a design is missing.
---

# Missing states audit

Find the states and flow steps a design will need in production but does not show yet: the loading screen nobody drew, the error with no way to recover, the hover state a web control lacks, the step between "Submit" and "Done". Engineers usually discover these gaps mid-build and fill them in on the spot, so catching them at design time saves rework and keeps the product consistent.

The value of this audit is precision. Every false "missing" costs the designer time and makes the rest of the report easier to dismiss. So search before you flag, tie every finding to something the design actually does, and say plainly what you could not check. The audit only reads the file; change nothing in it unless the person asks.

## 1. Pin down the source and scope

Work from any of these: a Figma link (file, page, section or frame), the person's current selection in Figma, a FigJam flow diagram, or screenshots.

- **From a Figma link**, the file key follows `/design/` (in a branch link, `/design/FILE_KEY/branch/BRANCH_KEY/`, use the branch key). The node comes from `node-id=1-2`, which the tools take as `1:2`.
- **Without a node in the link**, list the file's pages and pick the ones that match the feature the person named. If several could match, ask which flow to audit, because a whole-file audit is slow and noisy.
- **Settle three facts before judging.** Infer them where you can, and state any assumption at the top of the report.
  - Feature and flow: what the user of the product is trying to get done on these screens.
  - Platforms: frame widths suggest them (about 360 to 430 px is a phone, 600 to 1024 px a tablet, 1280 px and up desktop or web), and so do components such as tooltips, sidebars and cursors.
  - Data and connectivity: whether the feature loads remote data, saves to a server or runs locally. This decides whether loading, error and offline states apply at all.
- **With screenshots only**, audit what is visible and say that variants, other pages and prototype links could not be checked.

## 2. Collect evidence from Figma

Use the Figma connector's read tools. Their names may carry a prefix such as `mcp__Figma__`, and they may need loading before the first call. If no Figma connector is available, ask for screenshots and treat the audit as screenshot-only.

1. **create_session** with the file key and a one-line description of the audit. The connector expects it before any other file call; pass the returned session ID on every later call.
2. **get_metadata** on the page or flow, to map frames, sections, component sets and layer names. On a large page, save the result to a file and search it rather than reading it whole.
3. **get_screenshot** of each screen in scope and of each relevant component set. Layer names can mislead, and unnamed frames often hold real states, so confirm visually. If your environment cannot download the returned image URL, ask for the base64 response instead.
4. **get_interaction_context** in overview mode on the flow's section or page, to build the flow graph: which frame leads where, overlays, back actions. Use detail mode only for a frame you need to inspect closely.
5. **Component variants.** Variant names in the metadata look like `State=Hover, Size=Medium`; collect the values of each property. For instances of library components, look up the component set with **search_design_system** before calling a state missing, since the library may define it even when this file shows only the default.
6. **get_comments** (optional), to find gaps the team already knows about and mark them "already flagged" rather than reporting them as discoveries.

get_design_context is built for design-to-code work and is not needed here; metadata, screenshots and interactions are enough. A FigJam flow diagram can be read with get_figjam and audited for missing branches the same way. If a flow has more than about 25 screens, audit it in parts and say which part each report covers.

## 3. Inventory before judging

Before calling anything missing, note what exists:

- **Screens**: each frame's purpose and what brings the user to it.
- **Triggers on each screen**: data it loads, inputs, submit buttons, destructive actions, lists, images, uploads, permissions, sign-in, sync, AI generation.
- **Components** on each screen and the variants each one has.
- **Flow graph**: entry points, steps, exits, overlays.
- **States already drawn**, wherever they live: the same page, another page, a "States" or "Edge cases" section, component variants, prototype overlays.

Teams name states inconsistently, so search layer names for synonyms before reporting a state as missing:

| State | Also search for |
|---|---|
| Loading | skeleton, shimmer, spinner, placeholder, progress, fetching, pending |
| Empty | zero, blank, no data, no results, first time, nothing here |
| Error | failed, failure, alert, warning, retry, oops, 404, 500, invalid |
| Offline | no internet, no connection, network, connection lost, reconnecting |
| Success | done, complete, confirmation, sent, saved, toast, snackbar |
| Disabled | inactive, unavailable, locked |

## 4. Derive the required states from what the design does

Required states come from triggers in the design, not from a generic checklist. A static help page needs no loading state; a dashboard that fetches data needs loading, empty, error and offline. For each trigger you found, check the states it creates:

| Trigger in the design | States it needs |
|---|---|
| Loads remote data (list, dashboard, profile, feed) | first load, refresh, empty (first use, cleared by the user, no results), error with retry, offline (cached data or a clear message), partial failure |
| Long lists, pagination, infinite scroll | loading more, end of list, load-more failure |
| Search and filters | results loading, no results with a way to clear filters, recent searches or suggestions if the pattern uses them |
| Text inputs and forms | default, focused, filled, placeholder, helper text, inline validation error, server error, disabled, read-only, character limit; on mobile, the layout with the keyboard open |
| Submit or primary action | button loading that blocks a double submit, success feedback, failure that keeps the user's input, timeout |
| Destructive action | confirmation that states the consequence, undo or another way to recover, success feedback, failure |
| Toggles, tabs, chips, selection | selected, unselected, indeterminate where it applies, disabled; rollback when an optimistic update fails |
| Images, avatars, media | loading placeholder, failed-image fallback, missing avatar (initials or a default) |
| Upload or download | progress, cancel, failure with retry, file too large or wrong type, complete |
| Device permissions (camera, location, notifications, files) | explanation before the system prompt, denied, permanently denied with a path to settings |
| Sign-in and access | signed out, session expired, re-authentication, no permission |
| Real-time, sync, collaboration | connecting, reconnecting, conflict, someone else editing |
| Plans, quotas, payments | limit reached, upgrade required, payment failed |
| Settings and editing | saving, saved, failed to save, unsaved-changes warning on leaving |
| AI generation or agent task | queued or thinking, streaming, tool running, waiting for approval, stopped by the user, partial result, tool or model failure, refusal, usage or rate limit, long task running in the background with a completion notice, regenerate or edit |
| App level | first run or onboarding, update required, maintenance, deleted or not-found content |

### Component interaction states

Which interaction states are required depends on the platform:

- **Pointer platforms** (web, desktop, tablet with a trackpad): hover on every interactive element, tooltips on icon-only buttons.
- **Keyboard**: a visible focus state on every interactive element. Required on web and desktop; lower severity on mobile, where it serves external keyboards and switch access.
- **All platforms**: pressed; disabled; loading for buttons that start async work; selected for toggles, tabs, chips and list items; error for inputs; expanded and collapsed for menus and accordions; dragging and drop target for drag and drop.
- **Touch-only designs**: do not flag missing hover. Check pressed states, and long-press behaviour if the design uses it.

### Content edge cases

Check these only where the screen can reach them: long names and titles (translated text often runs about 30% longer), truncation and wrapping rules, zero, one and many items, very large numbers, missing optional fields, dark mode if the product supports it, right-to-left layouts if it is localized, and large text sizes.

### Flow completeness and missing steps

- Every screen has a way back or out, except intentional end screens.
- Every action leads to something visible: the next step, a success state or feedback.
- Every likely failure leads to recovery: retry, edit, or contact support.
- Multi-step flows show progress, let the user go back without losing input, and survive interruption (app closed, network lost) by resuming or keeping a draft.
- Compare the flow with the usual steps for its type and flag what is skipped. For example:
  - Sign-up: details, verification code, resend and expired code, success, onboarding.
  - Password reset: request, email sent, expired link, new password, success.
  - Checkout: cart, address, payment, review, processing, success, payment failure.
  - Invite or share: choose people, permission level, sent, pending, accepted, revoke.
  - Delete account or data: warning, confirmation (often re-authentication), done.
- From the prototype graph, flag frames nobody links to (unreachable), frames that link nowhere (dead ends), and overlays with no close. Prototype wiring is often incomplete in real files, so rate a missing link Low ("not wired in the prototype") unless the screen visibly has no way out.

## 5. Guard against false positives

- Search the whole file and its libraries before reporting a state as missing. If it exists elsewhere, report it only when its placement causes a real problem, such as an error variant that no screen uses.
- Skip states the feature cannot reach: no offline state for a local-only feature, no loading state for static content.
- Give each finding a confidence:
  - **Missing**: searched for and not found.
  - **Not found in scope**: only part of the file was scanned.
  - **Unclear**: a static design cannot tell, for example whether an action runs async. Phrase it as a question for the designer.
- Do not infer hidden behaviour from a screenshot.

## 6. Rate severity

Rate each finding by how often users will hit the state and how bad it is when the design does not cover it:

- **Blocker**: users can get stuck or lose data. For example, a submit with no failure state, a dead-end screen, a destructive action with no confirmation, or a payment failure with no recovery.
- **High**: a common state missing on a core screen. For example, loading, empty, error or offline on a data screen; hover or focus on web and desktop controls; validation errors on a form.
- **Medium**: less frequent but expected. For example, partial failure, long text, permission denied, session expired, end of list.
- **Low**: polish. For example, a pressed state, a tooltip on an icon button, an unwired prototype link, or a dark mode variant before dark mode is in scope.

## 7. Report

Use this structure:

```markdown
# Missing states: [feature or file name]

**Scope:** [pages and frames scanned] · **Platforms:** [stated or assumed] · **Not checked:** [anything out of reach]

**Summary:** [N] findings: [N] blocker, [N] high, [N] medium, [N] low. [One sentence on the biggest risk.]

## Screens

### [Screen name, linked to its frame]

| Missing state or step | Severity | Why it's needed | Suggested treatment | Confidence |
|---|---|---|---|---|

## Components

| Component | Variants present | Missing | Severity |
|---|---|---|---|

## Flow gaps

- [Dead ends, unreachable screens, skipped steps, missing recovery]

## Already covered

- [States found, so the designer can see what was checked]

## Could not verify

- [Open questions for the designer]
```

Link each screen by reusing the file link the person gave and setting `node-id` to the frame's ID, written with `-` in place of `:`.

Write findings the designer can act on immediately: name the trigger, the moment it happens, and a treatment built from components and patterns already in the file.

- Weak: "Add an error state."
- Strong: "Saving the profile calls the server and can fail. Show the existing danger Banner above the form with a Retry action, and keep the entered values."

Keep each finding's rationale to one line, so the whole report can be read in a couple of minutes. Give it in the reply; when it is long or meant for the team, offer it as a document.

## 8. After the report

Offer one next step that fits:

- design the missing states with the file's existing components (only when asked, since it changes the file);
- turn the findings into a checklist or tracker;
- add annotations or a findings frame to the file. Others on the file will see these, so confirm first.