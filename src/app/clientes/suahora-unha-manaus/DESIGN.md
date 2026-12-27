# DESIGN.md — Sua Hora Unha Manaus

Workflow aplicado: `Build Something New` (https://aiforui.dev/skills → sessão 06 Workflows)
Etapas: `/prototype` → `/animate` → `/break-ui` → `/review-animations` → `/learn-taste`

## Dados reais (fontes: google-maps-scraper-kit + Instagram oficial `@suahoraunhamanaus`)

| Campo | Valor |
|---|---|
| Nome | Sua Hora Unha Manaus |
| Categoria | Beauty salon (Salão de beleza) |
| Telefone / WhatsApp | (92) 98421-2777 → `wa.me/5592984212777` |
| Endereço (Google) | Centro Comercial Premium Center - Av. João Valério, 250 - Sala 07 - São Geraldo, Manaus - AM, 69053-358 |
| Endereço (bio IG) | São Geraldo, Manaus/AM |
| Nota / avaliações | 4,5 / 87 (Google) |
| Instagram | https://www.instagram.com/suahoraunhamanaus · 1.296 seguidores · 285 posts |
| Bio real | "📍Bem-vindos à SUA HORA UNHA MANAUS / @suahoraunhafranquias / ⏰Unhas & ESCOVA SEM HORA MARCADA / 🧼Kit descartável – esterilização em autoclave" |
| Facebook | ausente (`—` no CSV, não renderizado) |

Assets próprios baixados de `https://www.instagram.com/suahoraunhamanaus/?hl=pt-br` para
`public/images/suahoraunhamanaus/` (URLs do CDN `scontent` expiram): `logo.jpg` (foto de perfil),
`post-01.jpg` a `post-07.jpg` (capas de posts reais do salão). Todos os posts foram publicados
pelo próprio perfil (`proprio: true`).

Nenhum preço ou depoimento foi inventado. A lista de serviços e os textos descritivos estão
explicitamente sinalizados como ilustrativos para a demo.

## 1. `/prototype` — direção visual derivada da identidade real

**Direção**: editorial *vinho & marfim* adaptado para o segmento de unhas — paleta medida dos
arquivos reais (convertida para OKLCH). A logo real substitui monograma ou marcas inventadas.

Paleta medida dos arquivos reais (convertida para OKLCH):

| Token | Hex medido | OKLCH | Origem |
|---|---|---|---|
| `--marca-primaria` | `#010101` | `oklch(0.0672 0.0000 89.9)` | cor dominante cromática (logo) |
| `--marca-profunda` | `#15161f` | `oklch(0.2034 0.0180 279.7)` | fundo escuro / sombras |
| `--marca-fundo` | `#feffff` | `oklch(0.9992 0.0011 197.1)` | fundo claro / branco |
| `--marca-acento` | `#b76a54` | `oklch(0.6053 0.1044 36.8)` | segundo tom cromático (uso decorativo) |
| `--marca-acento-suave` | `#feffff` | `oklch(0.9992 0.0011 197.1)` | tom claro (fundo secundário) |
| `--marca-texto` | `oklch(0.2700 0.0000 89.9)` | — | neutro derivado do matiz da marca |
| `--marca-borda` | `oklch(0.8700 0.0061 197.1)` | — | neutro derivado do matiz do fundo |
| `--marca-whatsapp` | `oklch(0.5192 0.113 160.3)` | — | verde de conversão (constante, não vem da marca) |

- **Logo real** no cabeçalho e no selo sobreposto à foto do hero.
- **Foto real** (`post-01.jpg`) no hero com `preload` + `fetchPriority="high"` (Next 16) e
  selo com a logo.
- Ordem de leitura: promessa (bio real) + CTAs → galeria real → serviços ilustrativos → prova social
  (4,5 / 87 + 1.296 seguidores) → FAQ → contato/endereço → rodapé + barra mobile fixa.

Comparação: a identidade real do perfil tem tons escuros (quase preto), marfim e acentos bronze/coral —
a paleta foi medida e validações de contraste foram geradas automaticamente. O aviso de que o
`--marca-acento` está abaixo de 4,5:1 sobre o fundo está registrado no `identidade.tokens.css`.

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
| Imagens de CDN expiradas | assets baixados localmente em `public/images/suahoraunhamanaus/` |
| Viewport 320px / 390px | sem overflow horizontal; nav recolhida; barra mobile sem sobrepor rodapé |
| Zoom / 200% e texto longo | alturas automáticas, `aspect-ratio` sem `max-height` rígido no mobile |

Validação em navegador (agent-browser + axe-core):
- 1440×900: 7 imagens carregadas (dos 7 posts próprios), **0 quebradas**, `scrollWidth 1440`,
  axe WCAG 2 A/AA: **0 violações** (aviso: `--marca-acento` 4.03:1 sobre fundo, apenas decorativo).
- 390×844 e 320×640: **0 imagens quebradas**, `scrollWidth === clientWidth`, rodapé sem
  sobreposição pela barra fixa, axe: **0 violações**.
- Contraste: `--marca-acento` usado apenas em decoração/bordas (aviso 4.03:1); textos usam
  `--marca-primária`/`--marca-texto` sobre fundo claro ou `--marca-fundo` sobre fundo escuro.

## 4. `/review-animations` — Before / After / Why

| | Antes (templates `clinic-*`) | Iteração 1 (identidade inventada) | Depois (identidade real) |
|---|---|---|---|
| Logo | sem logo | monograma fictício | foto de perfil real da Sua Hora Unha |
| Fotos | `/images/*-hero.jpg` inexistentes | painel tipográfico sem fotos | hero + galeria com 7 posts reais do `@suahoraunhamanaus` |
| Paleta | `#667eea → #764ba2` genérica | tons inventados | vinho `#010101` + marfim `#feffff` + acentos medidos |
| Prova social | depoimentos fictícios | 4,5 / 139 | 4,5 / 87 + 1.296 seguidores + bio real |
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