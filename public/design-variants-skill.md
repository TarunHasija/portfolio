---
name: design-variants
description: Create 8–10 meaningfully different, production-ready UI design variants from an existing screenshot, Figma design, prototype, or implemented screen, or write a portable prompt for another AI to do so. Apply 20 UX laws and principles while preserving the product system and avoiding generic AI-generated aesthetics. Use for alternative design directions, not for a single-screen polish or review alone.
---

# Distinct Design Variants

Create 8–10 comparable alternatives to the current design that solve the same user problem through visibly different design decisions. Default to ten variants; honor an explicitly requested count, including eight or nine.

Treat every direction as a screen that could ship in a mature, frequently used product. Optimize in this order: usability, information hierarchy, task completion, discoverability, consistency, accessibility, visual refinement, then novelty. The result should remain appropriate after two years of daily use, not only look impressive in a presentation.

## Establish the baseline

Inspect the supplied design before proposing alternatives. Identify its primary user task, required content and actions, layout, hierarchy, navigation, and relevant states. Distinguish observed behavior from assumptions: a screenshot does not establish hidden interactions.

If no source is accessible, ask for the current screenshot, design, or code before claiming to redesign it. If the user only wants a reusable prompt, provide that prompt with a source placeholder instead of blocking on the missing design.

Preserve the product purpose, required information, critical actions, and explicit platform, brand, component, and accessibility constraints. Do not invent functionality or remove difficult content merely to make a direction look different. State reasonable assumptions briefly; ask only about constraints that would materially change the result.

## Extend the product, not the moodboard

Inspect the current product before choosing a visual direction. Reuse its typography, spacing, color roles, radii, icons, components, navigation model, density, and platform conventions unless changing one solves a named usability problem. Check whether an existing component already has the right semantics and behavior before introducing another button, chip, badge, card, input, menu, dialog, tab, or selector.

Use mature products such as ChatGPT, Claude, Notion, Perplexity, Linear, Raycast, and Apple system apps as interaction references when relevant, never as visual skins. Extract principles such as hierarchy, progressive disclosure, workspace structure, feedback, and recovery; do not clone layouts or import another product's signature styling. For unfamiliar or consequential interaction models, inspect a small set of current, relevant precedents before designing and state the principle adopted.

## Reject generic AI-generated aesthetics

Do not make a product look futuristic merely because it contains AI. AI should appear through capability, state, and useful controls—not decoration.

Treat these as warning signs, not default ingredients:

- gratuitous gradients, glow, glassmorphism, neon accents, blobs, sparkles, or dramatic illustration;
- giant floating cards, deeply nested cards, excessive rounding, shadows, borders, separators, pills, badges, or icons;
- oversized headings, excessive whitespace, centered task layouts, and marketing-page composition inside application screens;
- random accent colors, decorative empty states, or floating controls with no clear relationship to content;
- gradients, sparkle icons, or luminous borders used only to announce that a feature uses AI.

Use one of these devices only when it communicates a real state, hierarchy, affordance, or brand requirement. If removing it leaves the interface equally understandable, remove it.

Build hierarchy in this order: spacing, typography, alignment, grouping, then subtle surface change. Add a border, card, or effect only when the earlier tools are insufficient. Minimal means fewer unnecessary decisions and containers, not less useful information or artificially low density.

Apply a grayscale-and-silhouette check before committing to a direction: if its hierarchy disappears without color, gradients, imagery, or rounded containers, rebuild the structure. Also run a subtraction pass: remove any element that does not help comprehension, action, feedback, navigation, or trust.

## Apply the 20 UX laws and principles

Use all 20 as a planning and review checklist. Apply each where the task or interaction makes it relevant; mark a principle not applicable internally when appropriate rather than inventing features to demonstrate it. These include empirical effects, heuristics, and design principles, not universal guarantees. Resolve conflicts using the user's task, product constraints, accessibility, and observed evidence. Do not claim usability improvements without validation.

1. **Aesthetic-usability effect:** Use coherent typography, alignment, and visual finish to support perceived ease of use. Visual polish must not conceal unclear controls, inaccessible content, or broken task flows.
2. **Hick's law:** Reduce the number and complexity of choices presented at a decision point through prioritization, meaningful grouping, and useful defaults. Do not remove required options or add extra steps solely to make a screen look simpler.
3. **Fitts's law:** Make frequent and important targets easy to reach and acquire through appropriate size, spacing, and placement. Keep related actions near their objects and prevent accidental activation of adjacent destructive actions.
4. **Jakob's law:** Preserve familiar platform conventions and the product's established interaction patterns. Introduce a new pattern only when its task benefit outweighs the learning cost.
5. **Miller's law:** Reduce memory load through meaningful chunks and external cues. Do not interpret the historical seven-plus-or-minus-two finding as a fixed limit on navigation items, visible rows, or choices.
6. **Doherty threshold:** Plan prompt acknowledgment of input and responsive transitions; use roughly 400 ms as a historical response-time reference, not a performance claim inferred from a mockup. Define honest loading and progress feedback for longer work; do not add artificial delays.
7. **Law of proximity:** Place related labels, controls, content, and actions close together, with more space between unrelated groups. Use spacing to establish relationships before adding containers.
8. **Law of similarity:** Give elements with the same meaning and behavior consistent styling. Avoid making different actions look interchangeable, and communicate states with more than color alone.
9. **Law of common region:** Use a shared surface or boundary when it clarifies a real relationship. Avoid wrapping every content group in a card or nesting containers when spacing already communicates the grouping.
10. **Visual hierarchy:** Make the task, required information, and primary action apparent in a useful reading order. Establish emphasis through typography, alignment, spacing, and restrained contrast rather than competing accents.
11. **Progressive disclosure:** Keep frequent and essential actions visible; reveal advanced or infrequent options when needed through clearly labeled controls. Do not hide information users need to decide or turn a simple task into an unnecessary wizard.
12. **Recognition rather than recall:** Provide visible labels, recognizable options, relevant context, and accessible history or summaries when the existing task requires them. Do not require users to remember commands, unexplained icons, or information from a previous step.
13. **Von Restorff effect:** Reserve distinctive emphasis for the action, state, or information that needs attention. If everything is highlighted, simplify the emphasis; never rely on color alone to distinguish the important item.
14. **Peak-end rule:** Give stressful or consequential moments clear explanations, recovery, and control. End completed work with a clear outcome and useful next action, rather than decorative celebration or a dead end; do not neglect the rest of the flow.
15. **Goal-gradient effect:** Where a task has meaningful progress, show completed work, remaining effort, and a clear finish. Keep progress truthful; do not fabricate completion percentages, urgency, or steps to motivate continued use.
16. **Serial position effect:** Consider the prominence of the beginning and end of a sequence when placing important information. Preserve logical, chronological, alphabetical, or user-defined order when it serves the task; do not bury essential middle items.
17. **Tesler's law:** Make the system absorb unavoidable complexity through sensible defaults, automation, and clear explanations. Preserve meaningful user control and required information rather than merely shifting complexity into hidden steps or support work.
18. **Postel's law:** Accept reasonable input formats and normalize predictable variations while producing clear, consistent results. Explain invalid or ambiguous input; never silently reinterpret meaning, discard user data, or weaken validation to appear forgiving.
19. **Occam's razor:** Prefer the simplest structure and interaction that fully supports the task. Remove redundant controls, containers, and steps without deleting necessary content, recovery, or accessibility support.
20. **Feedback loops:** Make actions and their consequences legible through relevant hover, focus, pressed, selected, saving, progress, success, and error states. Connect feedback to the affected object and provide undo, retry, or correction where the existing operation calls for it.

Use this checklist when choosing directions and again against the finished designs. In the direction matrix, identify the most consequential principles behind each variant's concrete choices; do not create one variant per law or use law names as substitutes for design reasoning. In portable prompts, carry all 20 principles and these applicability limits forward. In the final comparison, explain the important tradeoffs rather than producing a ceremonial 20-point score for every screen.

References for interpretation: [Laws of UX](https://lawsofux.com/), [Miller's law and its limits](https://lawsofux.com/millers-law/), [Doherty threshold](https://lawsofux.com/doherty-threshold/), [Postel's law](https://lawsofux.com/postels-law/), [Goal-gradient effect](https://lawsofux.com/goal-gradient-effect/), [NN/g usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), and [progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/).

## Design the differences first

Before producing full designs, create a compact direction matrix. Give each variant a descriptive concept name, intended user benefit, and concrete choices across these axes:

- Composition: placement, grouping, spatial relationships, and page structure.
- Information hierarchy: what leads, what is secondary, and reading order.
- Interaction: how the user finds information, chooses, and completes the existing task.
- Information presentation: for example, rows, grouped sections, comparison views, or summaries.
- Density and rhythm: amount visible at once, section pacing, and use of whitespace.
- Visual language: typography, imagery, shape, and emphasis within the permitted brand system.

For every pair, require at least three meaningful differences across these axes, including at least one in composition, hierarchy, or interaction. Explain changes concretely: "primary action moves into a persistent bottom area" is useful; "more modern" is not. Color, fonts, radii, icons, and decorative changes alone do not qualify.

Choose directions appropriate to the actual screen rather than forcing a fixed set of styles onto every task. Possible starting points include task-first, overview-first, compact scanning, guided progression, or editorial storytelling; these are examples, not required templates. Do not force a wizard onto a simple task or hide essential information to satisfy a novelty target.

Prefer familiar patterns unless a new interaction has a specific usability advantage. Reduce simultaneous choices, group related information, keep frequent targets easy to acquire, provide immediate feedback, emphasize selectively, and make the system absorb complexity where it can. Use these principles as decision criteria, not as labels added after the design.

If constraints prevent three meaningful differences, explain the conflict and produce the strongest permitted alternatives without silently breaking constraints or claiming full structural diversity.

## Produce the requested deliverable

If asked for a prompt, return one self-contained copyable prompt carrying this workflow, the source/context, constraints, count, output format, and similarity check. Do not implement when only a prompt is requested.

If asked to create variants, deliver actual designs in the requested medium using available tools. When the medium is unspecified, use the existing artifact's medium if practical; otherwise choose a reviewable visual format supported by the environment and state the choice. If visual tooling is unavailable, supply detailed design specifications and clearly label them as specifications, not rendered designs. Follow any applicable tool-specific design or implementation instructions.

Use separate labeled frames, files, or selectable views. Preserve the original as a baseline; do not overwrite it unless explicitly requested. Keep all variants at comparable fidelity, viewport, content, and sample-data coverage so differences are fairly assessable. Do not make one polished option while leaving the remaining alternatives rough.

Retain relevant error, loading, empty, selected, and disabled states when the task involves an interactive flow. Define behavior for moved or newly arranged controls. For responsive work, explain or implement how each direction adapts; do not shrink desktop layouts blindly. Preserve usable focus order, readable contrast, visible labels, and adequate interaction targets.

For AI, automation, research, or agent workflows, do not stop at a chat box. When relevant, make the following legible without exposing implementation noise:

- intent: what the user asked the system to accomplish;
- plan: what will happen next, when seeing it improves trust or control;
- execution: meaningful progress rather than indefinite generic loading;
- intervention: stop, modify, retry, approve, or provide missing information;
- result: a reusable artifact, canvas, file, preview, or inspector when output needs continued work;
- persistence: whether tasks, agents, memories, files, automations, or artifacts outlive the conversation;
- recovery: permission, offline, interrupted, cancelled, partial, unavailable, and error states that apply.

Show tool activity only when it helps a user understand progress, risk, or outcome. Keep sensitive actions explicit and interruptible. Do not force persistent objects or complex outputs to live only as temporary chat messages.

## Check diversity and usefulness

Compare every pair of completed variants, not only each variant against the original. Use a compact pairwise checklist internally; for each pair, identify the three concrete differences and the structural difference. If two collapse to essentially the same design when color and typography are removed, revise the weaker direction before delivery. Check final artifacts as well as the direction matrix: different plans can converge during execution.

Inspect the output for omitted content, displaced critical actions, overflow, unreadable text, and interactions that add unnecessary effort. Verify actual renders or working interactions when tools allow; state what remains unverified. Do not claim a direction performs better without user evidence; describe its intended benefit and tradeoff.

Reject or revise a direction when any of these are true:

- it looks like a landing page rather than the requested product surface;
- decoration is doing the work of hierarchy;
- every content group became a card, pill, badge, or bordered box;
- visual drama reduced density, scanability, or task speed;
- it introduced unfamiliar behavior without a usability payoff;
- it is inconsistent with the surrounding product without a documented reason;
- it covers only the ideal state while relevant waiting, failure, approval, interruption, or recovery states remain undefined;
- it differs from another variant mainly through palette, type styling, corner radius, illustration, or effects.

Present the labeled variants, then a short comparison table with each direction's defining difference, intended benefit, main tradeoff, consistency with the existing product, and development complexity. Recommend one direction for the stated user goal with a brief reason. Keep every requested variant available; do not merge them into one compromise design unless asked. Prefer the direction that best supports repeated use and the actual task, not the one that is most visually dramatic.