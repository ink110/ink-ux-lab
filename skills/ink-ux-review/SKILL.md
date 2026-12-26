---
name: ink-ux-review
description: Review enterprise and consumer UI flows, screenshots, prototypes and requirements for task scope, workflow integrity, discovery, accessibility, purchase decisions and recovery. Use for UX critiques, design reviews, 交互走查 or acceptance criteria involving these patterns.
---

# Ink UX Review

Reply in the user's language. Lead with the decision most likely to change the outcome of their task. Use only the relevant checks below.

## Establish the boundary

Identify the actor, target object, rule that must hold, and consequence of a mistaken action. If the rule is missing, give branches for plausible answers and identify what would settle it. A screenshot can show a label or missing cue within its frame. It cannot establish server behavior, latency, persistence or what appears after a click.

When reviewing an interactive example, use synthetic data or a sandbox. Stay within the user's authorization. Do not submit live changes, upload their artifacts, or execute destructive actions to verify a hypothesis. For a review, report proposed changes. Edit the product only when requested.

## Choose a discriminating test

- **Selection scope** — Select page 1, exclude one row on page 2, then change a filter. Track the set of affected IDs and the count before commit. Distinguish a page selection from an explicit all-results selection. Check whether newly matching rows belong to the target set. A visual checkmark alone cannot answer this.
- **Forms** — Compare a novice configuring a rule against a frequent operator reconciling fields. Change an upstream value after reaching the final step. Preserve valid inputs, mark dependent fields for review and link errors back to their fields. Splitting a form that requires repeated cross-checks can increase rework.
- **Task surface** — For an isolated confirmation, include the object, scope and consequence in the dialog. When comparing rows, preserve the reference view and test the narrow layout. For sustained editing, test deep links, unsaved edits and return to the original row. Check keyboard focus on entry and exit.
- **Query timing** — Issue query A, then B. Model A returning last. Distinguish pending inputs, applied criteria and the results actually displayed. Compare instant feedback on cheap lookups with explicit submission for costly or compound requests. Include zero results and retry.
- **Import semantics** — Separate accepted, validated, written and active. For 1,000 records with 17 invalid, independent items may allow 983 active. An atomic release requires 0 active until the whole set passes. Check row-level repair, duplicate prevention, and what a second submit does after an ambiguous response.
- **Recovery** — Inventory irreversible effects before recommending undo. Recovering a row may leave notifications, access changes or linked files unresolved. If restoration is complete, test discoverability and a later recovery path. If permanent, check target-specific confirmation and safe cancellation.

- **Workflows** — Resubmit a request with an attachment change, then repeat with a material amount change. Identify which signatures still apply. Distinguish view, request, grant and expiration. For linked fields, check whether an intermediate save would expose an invalid total.
- **Data quality** — Compare a confirmed zero with a missing observation. Recalculate aggregates using the stated denominator. Separate acceptance of a long-running export from readiness and retrieval. Check how users resume after leaving.
- **Discovery** — Switch from retrieving a known item to comparing alternatives. Check history control, first-use and filtered empty states, and whether ranking honors time or distance constraints. Compare the same route with long labels and enlarged text.
- **Visual hierarchy** — Name the first detail the task requires. Check size, grouping, contrast and text alternatives against that goal. Test the ability to locate a critical alert among repeated events. Treat aesthetic preferences as preferences until behavior is observed.
- **Transactions** — Compare total cost and cancellation terms for a fixed trip and an uncertain one. For subscriptions, calculate net savings below and above the usage cap. In time-limited offers, separate reminders, orders and stock reservations.
- **Interruption** — Go offline, edit a message and reconnect. Check for loss, duplicate delivery and stale intent. Compare automatic retry for a routine action with explicit confirmation for a time-sensitive one.

## Report actionable findings

Sort by user impact. Label evidence as observed, inferred or unverified. Show the trigger, current feedback, consequence and smallest viable change. Include an alternative business condition that would change the recommendation. For each material issue give a reproducible acceptance test with a starting state, action and observable expected result. Suggest an outcome to measure and a guardrail, such as recovery time paired with duplicate count. Never invent measured gains or unsupported numeric scores.

When nothing material is shown, state the remaining evidence gap and one test that could resolve it. Link to a relevant optional exercise only if useful, for example [import lab](https://ink110.github.io/ink-ux-lab/#lab/import).
