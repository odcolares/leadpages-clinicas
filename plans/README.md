# Animation audit plans

Audit source: `/improve-animations` (mode `audit`, read-only), commit `e38c824`.
Selected findings: Top 2 (reduced-motion completeness + CTA press timing).

| # | Title | Severity | Status |
|---|---|---|---|
| 001 | Complete reduced-motion coverage across client modules | MEDIUM | DONE |
| 002 | Tighten CTA press feedback to 160ms | MEDIUM | DONE |

## Recommended execution order
1. `001-reduced-motion-completeness.md`
2. `002-cta-press-timing.md`

No dependencies between the plans; they touch different declarations in the same
CSS files. Run `001` first so reduced-motion behavior is correct before retuning
CTA timing.

## How to execute
- Hand each plan to an agent with the project root `leadpages-clinicas/`.
- After executing, run the mechanical and feel checks in the plan and update
  `Status` to DONE.
