# Nalar warehouse walkthrough

[Watch the recording](../docs/previews/Nalar.mp4) or open the [local page](http://127.0.0.1:3128/#how-it-works).

## Direction

Stageshow’s [Story example](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow/examples/story) pairs a cropped document with a floating detail. Nalar uses that composition for a warehouse record and its status. We replaced the invoice and pricing controls with stock coverage and a transfer request. The bars and Stageshow Roll values move together. Real controls let visitors take over, so the script needs no simulated pointer.

| Beat | Screen | Duration |
| --- | --- | --- |
| [Brain](../docs/previews/Brain.png) | Current stock for one item across two warehouses | 4.8 s |
| [Workers](../docs/previews/Workers.png) | Draft for 120 units and projected stock | 4.8 s |
| [Vault](../docs/previews/Vault.png) | Named approver and pending transfer | Holds until a visitor acts |

The figures assume daily usage of 20 units at each location. The example does not account for transit time. The interaction is a prototype, with no connection to Odoo or real inventory.

## Rehearsal

The first recording showed the Workers step ending too early. Resetting the remaining time before scheduling the next step fixed it. The first stock counter shifted horizontally on the change from four to ten days. Roll now anchors the unit and eases the number width. Replaced abrupt exits with overlapping fades. Kept moving labels on their own layers and centered icons in even-sized boxes.

The final Stageshow film runs captured 17 frames each at 1440 and 390 pixels. Both gates ended with the following line.

> rehearsal passed (necessary, not sufficient: references/verify.md and the fresh eye in review.md still stand)

The motion sampler marked coverage inconclusive due to four desktop and three phone sampling gaps. The longest were 76.4 ms and 52.8 ms respectively. The contact sheets showed each state, the changing bars, the approval handoff and the final hold. A separate browser test confirmed that the draft remains visible midway through its beat. We also checked dark-mode stills, reduced motion, manual selection and compact layouts in both languages.

No independent reviewer, physical-device recording, or screen-reader session was involved. The recorded example uses English in light mode.

## Worker examples

[Watch the 12 examples](../docs/previews/Agents.mp4) or [choose a role locally](http://127.0.0.1:3128/#meet-agents). The Stageshow Story sequence used for the warehouse walkthrough now pairs a source record with a Stream response. The portrait and the selected role share a color. The stage shows a timeline, ledger, calendar or bar comparison, then holds the finding. Visitors reveal the draft or decision themselves. All examples use illustrative data.

The first rehearsal exposed a flash when the motion preference loaded. The stage now uses the kit’s reduced motion hook. The final Sales rehearsal passed the gate at 1440 and 390 pixels. The sampler missed some intervals and flagged a one-pixel text shift on desktop and the edge of the tinted header against its border. The sheets showed no clipping. The checks do not establish smoothness on physical devices. The other roles were checked separately in Chrome.

## Seven product views

[Open the explorer](http://127.0.0.1:3128/#features) or [watch the recording](../docs/previews/Features.mp4). The seven feature names and capabilities come from [Nalar](https://nalarx.com/). Invoice 4812 and all supporting records are examples. The illustration changes with the selection, and the Stageshow Story arrangement pairs the particle field with the next decision, source or chart. Roll displays the selection and Stream renders the Chat response. Visitors control the order.

The first desktop rehearsal flagged mismatched gutters. We matched the three card margins, centered icons in even line boxes and removed the initial flash. The Agents view passed both rehearsal gates at 1440 and 390 pixels. Sampling missed some intervals, so the checks do not cover every frame. Checked the other selections in Chrome, including the reduced-motion fallback on a 320-pixel viewport. No physical device testing.

## D.2 homepage hero

[Open the local hero](http://127.0.0.1:3128/#product). The Stageshow AI Chat example informed the transition from a typed question to a streamed answer. D.2 keeps the source badges and the three Nalar illustrations in the same scene as the chat. Each point cloud morphs toward the next as the product hands off work. The 12-second story ends with a pending request. A 0.8-second transition starts the next question. The pointer, tap and draft are illustrative. The three product selectors work with a keyboard, mouse or touch.

The first rehearsal showed uneven margins on the compact card. We widened the mobile illustration area, aligned the chart with the chat margins and kept the selectors visible during the reset. The production rehearsal passed Stageshow's layout gates at 390 and 1440 CSS pixels. Each contact sheet covered 22 moments, including the reset. Sampling was inconclusive for continuous frame timing, with gaps up to 35.3 ms on mobile and 150.1 ms on desktop. The tools also flagged the typed letters and footer bounds. Review of the rendered frames showed the intended typing and separate footer text.

Chrome tests checked automatic progression and restart, reduced motion, WebGL fallback, both languages and themes, and nine viewport widths. No physical phone or screen-reader session was involved.

## Vault access preview

The Stageshow payout-flow sequence informed the single on-entry request, shield scan, decision and audit confirmation. Selecting another team reruns the check. Reduced motion shows the result immediately. The workspace uses the existing Window component and Nalar portraits.

Checked Chrome at 320, 390, 920 and 1440 CSS pixels. Stageshow's 390 and 1440 recordings flagged the shared phone styles, window border and sampling gaps. Its injected verification attribute also caused a hydration warning during capture. Icon dimensions were adjusted after review. No physical device or continuous frame-rate verification.

## Ask to pilot walkthrough

The Stageshow chat and payout examples informed the source-to-Brain sequence and the line drawn from the pilot draft to the review decision. The follow-up appears as the answer settles. On narrow screens the source list expands on demand, and the pilot link carries the team and question topic into an illustrative workflow. The pilot shares the page gutter.

Chrome checks covered the Finance follow-up, source disclosure, pilot handoff, review stage and shared inset at 320, 390, 768 and 1512 CSS pixels. Stageshow captures at 390 and 1440 flagged compact window framing, shared kit styles and sampling gaps. The automated gate did not pass. No physical-device animation timing was measured.
