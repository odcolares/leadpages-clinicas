# DESIGN.md — Sempre Bella Centro de Beleza

Workflow aplicado: `Build Something New` (https://aiforui.dev/skills → sessão 06 Workflows)
Etapas: `/prototype` → `/animate` → `/break-ui` → `/review-animations` → `/learn-taste`

## Dados reais (fontes: google-maps-scraper-kit + Instagram oficial `@semprebellaam`)

| Campo | Valor |
|---|---|
| Nome | Sempre Bella Centro de Beleza |
| Categoria | Beauty salon (Salão de beleza) |
| Telefone / WhatsApp | (92) 98436-0907 → `wa.me/5592984360907` |
| Endereço (Google) | R. Rio Mar, 136 - Nossa Sra. das Graças, Manaus - AM, 69053-580 |
| Endereço (bio IG) | Rua Rio Mar, n° 136. Vieiralves, Manaus/AM |
| Nota / avaliações | 4,5 / 139 (Google) |
| Instagram | https://www.instagram.com/semprebellaam · 57K seguidores · 8.838 posts |
| Bio real | "Conforto, segurança e os melhores profissionais da cidade!" |
| Facebook | ausente (`—` no CSV, não renderizado) |

Assets próprios baixados de `https://www.instagram.com/semprebellaam/?hl=pt-br` para
`public/images/sempre-bella/` (URLs do CDN `scontent` expiram): `logo.jpg` (foto de perfil),
`post-01.jpg` a `post-07.jpg` (capas de posts reais do salão). Os destaques foram usados apenas
como referência de paleta (preto/branco/marfim) e removidos após a análise.

Nenhum preço ou depoimento foi inventado. A lista de serviços e os textos descritivos estão
explicitamente sinalizados como ilustrativos para a demo.

## 1. `/prototype` — direção visual derivada da identidade real

**Direção**: editorial *vinho & marfim*, com acentos rosa/coral extraídos da logo e dos posts.
Paleta medida dos arquivos reais (convertida para OKLCH):

| Token | Hex medido | OKLCH | Origem |
|---|---|---|---|
| `--sb-vinho` | `#700000` | `oklch(0.3423 0.1405 29.2)` | 90,3% da foto de perfil (logo) |
| `--sb-vinho-profundo` | `#2d0907` | `oklch(0.2044 0.0599 27.3)` | capa de post (fundo escuro) |
| `--sb-marfim` | `#f5f3e6` | `oklch(0.9622 0.0173 99.6)` | capa de post / destaques |
| `--sb-branco` | `#fdffff` | `oklch(0.9985 0.0021 197.1)` | letras da logo |
| `--sb-rose` | `#a1424a` | `oklch(0.5083 0.1262 17.7)` | detalhe da logo (usado em texto sobre fundo claro) |
| `--sb-coral` | `#ec8c72` | `oklch(0.7359 0.1234 36.0)` | tons quentes dos posts (bordas/destaques decorativos) |
| `--sb-bronze` | `#865123` | `oklch(0.4869 0.0931 58.6)` | destaque 05 / estrelas |

- Tipografia: Cormorant Garamond (exibição) + DM Sans (corpo), `display: "swap"`.
- **Logo real** no cabeçalho e no selo sobreposto à foto do hero.
- **Foto real** (`post-03.jpg`) no hero com `next/image` (`preload`, `fetchPriority="high"`) e
  **galeria de 6 posts reais** (`#galeria`), cada um linkando para `@semprebellaam`.
- Ordem de leitura: orientação local → promessa (bio real) + CTAs → galeria real → serviços
  ilustrativos → prova social (4,5 / 139 + 57K seguidores) → FAQ → contato/endereço → rodapé
  + barra mobile fixa.

Comparação: a iteração anterior usava paleta inventada ("ameixa & champanhe") e monograma "SB"
sem fotos. A identidade real do perfil tem vinho puro `#700000`, fundos quase pretos e marfim —
a paleta foi rederivada e o monograma substituído pela logo oficial.

## 2. `/animate` — especificação de movimento

- Easing único: `cubic-bezier(0.23, 1, 0.32, 1)`.
- Entrada: `sb-subir` 480ms, `opacity` + `translateY(14px)`, atraso escalonado de 120ms na mídia.
- Interação: botões/cards com `transform`/`box-shadow` 220–280ms; press state `:active {
  scale(0.975) }`; galeria com reveal de legenda no hover/foco; FAQ via `<details>` nativo.
- Acessibilidade: `@media (prefers-reduced-motion: reduce)` desativa animações e transições;
  foco visível com outline coral 3px; skip link `#conteudo`.

## 3. `/break-ui` — auditoria de pior caso

| Caso extremo | Comportamento verificado |
|---|---|
| Nome longo / endereço longo | `overflow-wrap: anywhere`, `min-width: 0`, `minmax(0, 1fr)` |
| Valores ausentes | `facebookUrl: null` omitido; sem ícones/cards vazios |
| Listas vazias | `servicos`, `perguntas` e `galeria` têm mensagens de fallback |
| Contagem grande de avaliações | linha `flex-wrap: wrap`, sem largura fixa |
| Imagens de CDN expiradas | assets baixados localmente em `public/images/sempre-bella/` |
| Viewport 320px / 390px | sem overflow horizontal; nav recolhida; barra mobile sem sobrepor rodapé |
| Zoom / 200% e texto longo | alturas automáticas, `aspect-ratio` sem `max-height` rígido no mobile |

Validação em navegador (agent-browser + axe-core):
- 1440×900: 9 imagens carregadas, **0 quebradas**, `scrollWidth 1440`, 7 links de galeria,
  axe WCAG 2 A/AA: **0 violações**.
- 390×844 e 320×640: **0 imagens quebradas**, `scrollWidth === clientWidth`, rodapé sem
  sobreposição pela barra fixa, axe: **0 violações**.
- Contraste: coral `#ec8c72` usado apenas em decoração/bordas; textos sobre fundo claro usam
  vinho `#700000` ou rosa `#a1424a`, e sobre fundo vinho usam marfim `#f5f3e6`.

## 4. `/review-animations` — Before / After / Why

| | Antes (templates `clinic-*`) | Iteração 1 (identidade inventada) | Depois (identidade real) |
|---|---|---|---|
| Logo | sem logo | monograma "SB" fictício | foto de perfil real da Sempre Bella |
| Fotos | `/images/*-hero.jpg` inexistentes | painel tipográfico sem fotos | hero + galeria com 7 posts reais do `@semprebellaam` |
| Paleta | `#667eea → #764ba2` genérica | ameixa + champanhe inventados | vinho `#700000` + marfim + rosa/coral medidos |
| Prova social | depoimentos fictícios | 4,5 / 139 | 4,5 / 139 + 57K seguidores + bio real |
| Conversão | `target="tel"` inválido, links `#` | `wa.me`, `tel:`, mapa, Instagram | mesmos CTAs reais + galeria clicável |
| A11y | `lang="en"`, sem skip link | axe 0 violações | axe 0 violações, `next/image` com alt descritivo |

**Status**: APPROVE (sem bloqueios).

## 5. `/learn-taste` — regras para futuras demos de cliente

1. **Antes de desenhar, buscar a identidade pública real do cliente** (logo, bio, cores e fotos do
   Instagram/site). Nunca inventar paleta ou monograma quando o negócio já tem marca.
2. Baixar imagens de CDNs com URL assinada/expirável para `public/images/<cliente>/`; usar
   `next/image` com `alt` descritivo e `preload` + `fetchPriority="high"` na imagem LCP.
3. Medir a paleta dos assets reais (ex.: `image-analysis/extract-colors.js`) e convertê-la para
   OKLCH; garantir que tons claros/corais sejam decorativos e textos atinjam WCAG AA.
4. Dados do scraper são sagrados: nota PT-BR (`4,5`), telefone/WhatsApp E.164, endereço e
   Instagram exatamente como capturados. Dados do Instagram complementam (bio, seguidores).
5. Conteúdo ilustrativo precisa de sinalização visível e explícita perto do conteúdo e no rodapé.
6. Evitar `new Date()` em Server Components com `cacheComponents: true` (usar ano nos dados).
7. QA obrigatório em 1440px, 390px e 320px: axe-core, `scrollWidth`, imagens quebradas, CTAs, FAQ.
