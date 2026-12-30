# 002 — Tighten CTA press feedback to 160ms

- **Status**: DONE
- **Commit**: e38c824
- **Severity**: MEDIUM
- **Category**: Easing & duration
- **Estimated scope**: 5 CSS files, ~15 lines

## Problem

The primary CTA (`class="botao"` combinations) uses a 220ms transition for
`transform` together with color/background/border/box-shadow. The press feedback
is `scale(0.975)` on `:active`, but the 220ms transition makes every tap feel
slightly slower than the 100–160ms range for button press feedback. The shared
footer CTA uses 180ms for `transform`; it is closer but still above 160ms.

Current code (verbatim):

```css
/* src/app/clientes/my-443-beauty-center/my-443-beauty-center.module.css:155 — current */
transition: transform 220ms var(--marca-easing), background-color 220ms var(--marca-easing),
  border-color 220ms var(--marca-easing), box-shadow 220ms var(--marca-easing);
```

```css
/* src/app/clientes/sempre-bella-centro-de-beleza/sempre-bella.module.css:170 — current */
transition: transform 220ms var(--sb-easing), background-color 220ms var(--sb-easing),
  border-color 220ms var(--sb-easing), box-shadow 220ms var(--sb-easing);
```

```css
/* src/app/clientes/suahora-unha-manaus/suahora-unha-manaus.module.css:182 — current */
transition: transform 220ms var(--marca-easing), background-color 220ms var(--marca-easing),
  border-color 220ms var(--marca-easing), box-shadow 220ms var(--marca-easing);
```

```css
/* src/app/clientes/portas-da-beleza/portas-da-beleza.module.css:195 — current */
transition: transform 220ms var(--marca-easing), background-color 220ms var(--marca-easing),
  border-color 220ms var(--marca-easing), box-shadow 220ms var(--marca-easing), color 220ms var(--marca-easing);
```

```css
/* src/components/landing/rodape.module.css:143 — current */
transition:
  transform 180ms var(--easing-brand, cubic-bezier(0.23, 1, 0.32, 1)),
  background-color 180ms var(--easing-brand, cubic-bezier(0.23, 1, 0.32, 1));
```

```css
/* src/components/landing/rodape.module.css:258 — current */
transition:
  transform 180ms var(--easing-brand, cubic-bezier(0.23, 1, 0.32, 1)),
  background-color 180ms var(--easing-brand, cubic-bezier(0.23, 1, 0.32, 1)),
  color 180ms var(--easing-brand, cubic-bezier(0.23, 1, 0.32, 1));
```

## Target

`transform` (press/hover lift) at **160ms**; color/background/border/box-shadow
at **180ms**; same easing token already in the file. Keep `:active` at
`transform: scale(0.975)` unchanged.

```css
/* target — my-443 */
transition: transform 160ms var(--marca-easing), background-color 180ms var(--marca-easing),
  border-color 180ms var(--marca-easing), box-shadow 180ms var(--marca-easing),
  color 180ms var(--marca-easing);
```

```css
/* target — sempre-bella */
transition: transform 160ms var(--sb-easing), background-color 180ms var(--sb-easing),
  border-color 180ms var(--sb-easing), box-shadow 180ms var(--sb-easing),
  color 180ms var(--sb-easing);
```

```css
/* target — suahora */
transition: transform 160ms var(--marca-easing), background-color 180ms var(--marca-easing),
  border-color 180ms var(--marca-easing), box-shadow 180ms var(--marca-easing),
  color 180ms var(--marca-easing);
```

```css
/* target — portas */
transition: transform 160ms var(--marca-easing), background-color 180ms var(--marca-easing),
  border-color 180ms var(--marca-easing), box-shadow 180ms var(--marca-easing),
  color 180ms var(--marca-easing);
```

```css
/* target — rodape .botao */
transition:
  transform 160ms var(--easing-brand, cubic-bezier(0.23, 1, 0.32, 1)),
  background-color 180ms var(--easing-brand, cubic-bezier(0.23, 1, 0.32, 1));
```

```css
/* target — rodape .botaoMobile */
transition:
  transform 160ms var(--easing-brand, cubic-bezier(0.23, 1, 0.32, 1)),
  background-color 180ms var(--easing-brand, cubic-bezier(0.23, 1, 0.32, 1)),
  color 180ms var(--easing-brand, cubic-bezier(0.23, 1, 0.32, 1));
```

## Repo conventions to follow

- Use the existing per-client easing token: `--marca-easing` or `--sb-easing`.
- Shared landing components use `--easing-brand` with the fallback
  `cubic-bezier(0.23, 1, 0.32, 1)`.
- Press feedback pattern already used: `.botao:active { transform: scale(0.975); }`
  (do not change the scale value).

## Steps

1. `src/app/clientes/my-443-beauty-center/my-443-beauty-center.module.css:155` —
   replace the `.botao` transition with the my-443 target.
2. `src/app/clientes/sempre-bella-centro-de-beleza/sempre-bella.module.css:170` —
   replace with the sempre-bella target.
3. `src/app/clientes/suahora-unha-manaus/suahora-unha-manaus.module.css:182` —
   replace with the suahora target.
4. `src/app/clientes/portas-da-beleza/portas-da-beleza.module.css:195` — replace
   with the portas target (keep the existing `color` property, now 180ms).
5. `src/components/landing/rodape.module.css:143` — replace `.botao` transition
   with the rodape target.
6. `src/components/landing/rodape.module.css:258` — replace `.botaoMobile`
   transition with the rodape mobile target.

## Boundaries

- Do NOT change `:active` scale, hover transform values, colors, padding or markup.
- Do NOT change reduced-motion blocks (plan 001 owns those).
- Do NOT add new easing tokens or dependencies.
- If a transition line differs from the excerpts above, STOP and report instead of
  improvising.

## Verification

- **Mechanical**: run `npm run lint` and `npx tsc --noEmit` in
  `leadpages-clinicas`; both must exit 0.
- **Feel check**: run the dev server and open a client page:
  - on desktop, press and release the hero WhatsApp CTA and the footer CTA; the
    scale-down/scale-back should feel immediate (160ms), with color/background
    crossfading at 180ms;
  - in Chrome DevTools → Animations, set playback to 10% and confirm transform
    completes before background-color/border-color;
  - on a phone or touch emulation, tap the fixed mobile bar CTA and confirm the
    same press response.
- **Done when**: all six transitions above are updated, no visual/color change
  regressed, and the press feels snappier on the CTA buttons.
