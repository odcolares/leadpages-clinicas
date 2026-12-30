# DESIGN.md - My 443 Beauty Center e Barber Shop

Workflow aplicado: `Build Something New`
Etapas: `/prototype` → `/animate` → `/break-ui` → `/review-animations` → `/learn-taste`

## Dados reais (fontes: google-maps-scraper-kit + Instagram oficial `@my443beauty`)

| Campo | Valor |
|---|---|
| Nome | My 443 Beauty Center e Barber Shop |
| Categoria | Beauty salon (Salão de beleza / barbearia) |
| Telefone / WhatsApp | (92) 99999-4050 → `wa.me/5592999994050` |
| Endereço (CSV) | Salão de Beleza) e Sala 3 (Barbearia - Av. Mário Ypiranga, 443 - Sl 2 - Adrianópolis, Manaus - AM, 69057-001 *(texto conforme CSV; início parece truncado — confirmar com cliente)* |
| Nota / avaliações | 4,9 / 74 (Google) |
| Instagram | https://www.instagram.com/my443beauty/ · 5.147 seguidores · 582 posts |
| Bio real | "✨ O seu refúgio de beleza e bem-estar. Transformação, qualidade e experiência. / 🕒 Segunda à Sábado - 8h às 20h / 🔗 AGENDE PELO LINK 👇🏻" |
| Facebook | ausente (`-` no CSV, não renderizado) |
| Link Google Maps | ausente no CSV (`-`); usado link de busca por endereço |

Assets próprios baixados de `https://www.instagram.com/my443beauty/?hl=pt-br` para
`public/images/my-443-beauty-center/`: `logo.jpg` + `post-01.jpg` a `post-07.jpg`.

Nenhum preço ou depoimento foi inventado. Lista de serviços sinalizada como ilustrativa.

## 1. `/prototype` - identidade real

**Direção**: quente/editorial *bege & marrom* (derivada da logo/Instagram real), com sensação premium de refúgio de beleza.

| Token | Papel | Valor | Observação |
|---|---|---|---|
| `--marca-primaria` / `--accent-brand` | marca/CTA secundário | `oklch(0.2600 0.0639 39.0)` | marrom profundo, AA sobre fundo |
| `--marca-profunda` / `--surface-inverse` | títulos/fundo escuro | `oklch(0.1468 0.0086 285.3)` | alto contraste |
| `--marca-fundo` / `--surface-base` | fundo | `oklch(0.9590 0.0196 87.5)` | bege claro da marca |
| `--marca-acento` / `--accent-decorative` | detalhe | `oklch(0.6116 0.0620 59.4)` | **decorativo** (3.40:1, não usar como texto) |
| `--marca-acento-suave` | superfície suave | `oklch(0.9300 0.0250 80.0)` | cards/selos |
| `--marca-texto` / `--ink-primary` | texto | `oklch(0.2700 0.0300 39.0)` | contraste forte |
| `--marca-whatsapp` | conversão | `oklch(0.5192 0.113 160.3)` | constante (não é cor da marca) |

## 2. `/animate`
- Easing: `cubic-bezier(0.23, 1, 0.32, 1)`.
- Reveal `sb-subir` 480ms com atraso escalonado; hover/press em botões e cards.
- `prefers-reduced-motion: reduce` desativa animações/transições.
- Foco visível com outline acento 3px; skip link.

## 3. `/break-ui` (checagens)
- Texto longo/endereço: `overflow-wrap:anywhere`, grids com `minmax(0,1fr)`.
- Ausências: Facebook `-` omitido; Maps link por busca de endereço; WhatsApp vazio no CSV → fallback para telefone.
- Serviços/perguntas/galeria com fallback.
- `cacheComponents: true`: sem `new Date()` (usa `anoReferencia`).

## 4. QA real (29/12/2026)
- `npm run lint`: exit 0
- `npm run build`: exit 0 (Next 16.5.3 Turbopack)
- `npm run test:identidade`: 8/8 OK
- HTTP 200 em `/clientes/my-443-beauty-center`; `lang="pt-BR"`
- Overflow horizontal: 0 em 320/390/1440
- Imagens quebradas: 0 (17 imgs, width/height conferem com Pillow)
- CTAs: wa.me/5592999994050, tel:+5592999994050, Maps busca por endereço, Instagram oficial, 0 links facebook.com
- Barra mobile × rodapé: sem sobreposição
- axe-core (wcag2a, wcag2aa, wcag21a, wcag21aa): 0 violações em 320/390/1440
- 5 skills aplicadas: hero com CTA único WhatsApp, moldura arqueada, selo Google flutuante, card info sobreposto, scroll indicator, animações com prefers-reduced-motion

## 5. Aprendizados
- Confirmar endereço quando CSV vier truncado (não inventar complemento).
- Site do lead pode conter Instagram; extrair handle mesmo assim.
- Acento caramelo é decorativo; texto usa marrom profundo/bege.

## Notas de proveniência (rodapé público)
- Página de demonstração com dados públicos do Google Maps e do Instagram oficial (@my443beauty); serviços e textos descritivos são ilustrativos e devem ser confirmados com o estabelecimento antes da publicação.
- Horário de atendimento: a bio do Instagram informa segunda a sábado, das 8h às 20h.
- Endereço do CSV parece truncado no início ("Salão de Beleza) e Sala 3 ..."); confirmar com o estabelecimento.
- Logo, fotos e vídeos são publicações públicas do perfil oficial — autorização de uso comercial a confirmar.

## QA — 30/12/2026 (pós-refatoração)
- Componentes compartilhados em `src/components/landing/*` (rodapé, barra mobile, hero, galeria, serviços, ícones, analytics, reveal).
- `npm run lint` e `npx tsc --noEmit`: OK.
- Overflow horizontal: 0 em 320/390/1440.
- Imagens quebradas: 0 (após scroll).
- axe-core (wcag2a, wcag2aa): 0 violações em 320/390/1440.
- Analytics: `click_whatsapp`/`click_tel` no `dataLayer`; GA4 só carrega com `NEXT_PUBLIC_GA4_ID`.
- Scroll reveal via `RevelarScroll`, respeitando `prefers-reduced-motion`.
- Política de privacidade em `/politica-de-privacidade`; nota do hero corrigida (sem duplicar `,0`).
