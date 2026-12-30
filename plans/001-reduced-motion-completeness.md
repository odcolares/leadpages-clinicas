# 001 — Complete reduced-motion coverage across client modules

- **Status**: DONE
- **Commit**: e38c824
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 4 CSS modules, ~30 lines

## Problem

`prefers-reduced-motion: reduce` currently resets only part of the movement in
`my-443-beauty-center`, `sempre-bella-centro-de-beleza` and `suahora-unha-manaus`.
Hover transforms on gallery cards, highlight avatars, nav underlines and the hero
card link remain active, and the existing blocks also remove color/background
transitions instead of only dropping movement. `portas-da-beleza` covers more
selectors, but still misses a few hover transforms.

Current blocks (verbatim):

```css
/* src/app/clientes/my-443-beauty-center/my-443-beauty-center.module.css:916 — current */
@media (prefers-reduced-motion: reduce) {
  .revelar {
    animation: none;
  }

  .botao,
  .cartaoServico,
  .sumario,
  .sumario::after,
  .link {
    transition: none;
  }

  .botao:active,
  .botao:hover,
  .cartaoServico:hover {
    transform: none;
  }
}
```

```css
/* src/app/clientes/sempre-bella-centro-de-beleza/sempre-bella.module.css:935 — current */
@media (prefers-reduced-motion: reduce) {
  .revelar {
    animation: none;
  }

  .botao,
  .cartaoServico,
  .sumario,
  .sumario::after,
  .link {
    transition: none;
  }

  .botao:active,
  .botao:hover,
  .cartaoServico:hover {
    transform: none;
  }
}
```

```css
/* src/app/clientes/suahora-unha-manaus/suahora-unha-manaus.module.css:955 — current */
@media (prefers-reduced-motion: reduce) {
  .revelar {
    animation: none;
  }

  .botao,
  .cartaoServico,
  .sumario,
  .sumario::after,
  .link {
    transition: none;
  }

  .botao:active,
  .botao:hover,
  .cartaoServico:hover {
    transform: none;
  }
}
```

```css
/* src/app/clientes/portas-da-beleza/portas-da-beleza.module.css:1180 — current */
@media (prefers-reduced-motion: reduce) {
  .revelar {
    animation: none !important;
  }
  .botao, .cartaoServico, .sumario, .sumario::after, .link,
  .galeriaItem, .galeriaFoto, .galeriaOverlay, .passo, .selo,
  .heroFoto, .heroCardLink, .destaqueImagemWrap, .marca .logoBadge,
  .navegacao a::after { transition: none !important; }
  .botao:active, .botao:hover, .cartaoServico:hover,
  .galeriaItem:hover, .galeriaItem:hover .galeriaFoto, .passo:hover,
  .heroMoldura:hover .heroFoto { transform: none !important; }
}
```

The second reduced-motion blocks in the three clients also only cover the hero:

```css
/* my-443:1215 / sempre-bella:1177 / suahora:1196 — current */
@media (prefers-reduced-motion: reduce) {
  .heroFoto, .heroCardLink { transition: none !important; }
  .heroMoldura:hover .heroFoto { transform: none !important; }
}
```

## Target

Keep color/opacity/background feedback, but remove every movement (`transform`)
in reduced motion. Exact target for `my-443-beauty-center` (the other two clients
use the same structure with their own easing token; see Steps):

```css
/* target — src/app/clientes/my-443-beauty-center/my-443-beauty-center.module.css */
@media (prefers-reduced-motion: reduce) {
  .revelar {
    animation: none;
  }

  .botao,
  .cartaoServico,
  .sumario,
  .sumario::after,
  .link {
    transition-property: background-color, border-color, color, opacity, box-shadow;
    transition-duration: 180ms;
    transition-timing-function: var(--marca-easing);
  }

  .botao:active,
  .botao:hover,
  .cartaoServico:hover,
  .galeriaItem:hover,
  .galeriaItem:hover::after,
  .cartaoDestaque:hover .destaqueImagemWrap,
  .heroCardLink:hover {
    transform: none !important;
  }
}
```

```css
/* target — second block in my-443 */
@media (prefers-reduced-motion: reduce) {
  .heroFoto {
    transition: none !important;
  }
  .heroCardLink {
    transition-property: background-color, color, opacity;
    transition-duration: 180ms;
    transition-timing-function: var(--marca-easing);
  }
  .heroMoldura:hover .heroFoto {
    transform: none !important;
  }
}
```

Target for `portas-da-beleza`:

```css
/* target — src/app/clientes/portas-da-beleza/portas-da-beleza.module.css */
@media (prefers-reduced-motion: reduce) {
  .revelar {
    animation: none !important;
  }
  .botao, .cartaoServico, .sumario, .sumario::after, .link,
  .galeriaItem, .galeriaFoto, .galeriaOverlay, .passo, .selo,
  .heroFoto, .heroCardLink, .destaqueImagemWrap, .marca .logoBadge,
  .navegacao a::after {
    transition-property: background-color, border-color, color, opacity, box-shadow;
    transition-duration: 180ms;
    transition-timing-function: var(--marca-easing);
  }
  .botao:active, .botao:hover, .cartaoServico:hover,
  .galeriaItem:hover, .galeriaItem:hover .galeriaFoto, .passo:hover,
  .heroMoldura:hover .heroFoto, .selo:hover,
  .cartaoDestaque:hover .destaqueImagemWrap, .heroCardLink:hover,
  .galeriaItem:hover .galeriaOverlay, .marca:hover .logoBadge,
  .navegacao a:hover::after {
    transform: none !important;
  }
}
```

## Repo conventions to follow

- Easing tokens already exist per client: `--marca-easing` (my-443, suahora, portas)
  and `--sb-easing` (sempre-bella), both `cubic-bezier(0.23, 1, 0.32, 1)`.
- The existing reduced-motion block in `portas-da-beleza:1180` is the broader
  exemplar to imitate.
- Hover rules live under `@media (hover: hover) and (pointer: fine)`; do not move
  or change those rules in this plan.

## Steps

1. In `src/app/clientes/my-443-beauty-center/my-443-beauty-center.module.css`:
   - Replace the `@media (prefers-reduced-motion: reduce)` block at line 916 with
     the target above.
   - Replace the block at line 1215 with the target second block above.
2. In `src/app/clientes/sempre-bella-centro-de-beleza/sempre-bella.module.css`:
   - Replace the block at line 935 with the same target using
     `var(--sb-easing)` instead of `var(--marca-easing)`.
   - Replace the block at line 1177 with the target second block using
     `var(--sb-easing)`.
3. In `src/app/clientes/suahora-unha-manaus/suahora-unha-manaus.module.css`:
   - Replace the block at line 955 with the target using `var(--marca-easing)`.
   - Replace the block at line 1196 with the target second block using
     `var(--marca-easing)`.
4. In `src/app/clientes/portas-da-beleza/portas-da-beleza.module.css`:
   - Replace the block at line 1180 with the Portas target above.
5. Keep all `@media (hover: hover) and (pointer: fine)` rules and all keyframes
   untouched.

## Boundaries

- Do NOT touch `src/components/landing/revelar-scroll.tsx` (it already returns
  early on `prefers-reduced-motion: reduce`).
- Do NOT change hover media queries, durations, easing tokens or markup.
- Do NOT add new dependencies.
- If a block or selector does not match the code at the stamped commit, STOP and
  report instead of improvising.

## Verification

- **Mechanical**: run `npm run lint` and `npx tsc --noEmit` in
  `leadpages-clinicas`; both must exit 0.
- **Feel check**: open each of the 4 client routes in Chrome DevTools →
  Rendering → `prefers-reduced-motion: reduce`, then:
  - hover a gallery card, a highlight avatar, a nav link and the hero card link;
  - confirm no element translates or scales; background/border/color feedback
    still changes;
  - open/close a FAQ item and confirm no movement animation;
  - on the hero, confirm the photo does not scale on hover.
- **Done when**: with reduced motion enabled, no `transform` change occurs on
  hover/active in the 4 clients, while color/opacity feedback remains; with
  reduced motion disabled, behavior is unchanged.
