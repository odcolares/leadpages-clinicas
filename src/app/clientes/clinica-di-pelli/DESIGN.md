# Clínica di Pelli — DESIGN.md

## Cliente
- Nome: Clínica di Pelli - Medicina e Estética Avançada
- Categoria (CSV): Beauty salon; bio do Instagram: Clínica Dermatológica e Estética Avançada
- Telefone: (92) 99492-4400 → `wa.me/5592994924400` e `tel:+5592994924400` (a coluna WhatsApp do CSV está vazia; o link usa o telefone informado)
- Endereço (CSV): Av. Jacira Reis, Salas 11 e 12, 1005 - Dom Pedro, Manaus - AM, 69040-270
- Instagram: https://www.instagram.com/clinicadipelli · @clinicadipelli · 18K seguidores · 3.720 publicações (30/12/2026)
- Facebook: não informado no CSV → não exibido
- Nota/avaliações (CSV): 5 / 2 (ficha do Google Maps não consultada ao vivo nesta coleta)
- Link Google Maps: ausente no CSV → usado link de busca por endereço
- Horário: não informado no CSV nem na bio do Instagram → confirmar pelo telefone/WhatsApp
- Bio real: "▫️Clínica Dermatológica e Estética Avançada / ▫️Injetáveis 💉 @dralarissamacedo / ▫️Laser 💫 / ▫️Capilar 💆🏻‍♀️ / ▫️Ultraformer MPT / ▫️Informações ⤵️"

## CSV — 12 colunas (linha 42 da base)
| Nome | Categoria | Telefone | WhatsApp | E-mail | Site | Nota | Avaliações | Endereço | Instagram | Facebook | Link Google Maps |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Clínica di Pelli - Medicina e Estética Avançada | Beauty salon | (92) 99492-4400 | (vazio) | (vazio) | https://www.instagram.com/clinicadipelli/ | 5 | 2 | Av. Jacira Reis, Salas 11 e 12 1005 - Dom Pedro, Manaus - AM, 69040-270 | (vazio) | (vazio) | (vazio) |

## Serviços (âncoras reais)
- Injetáveis — bio "Injetáveis 💉 @dralarissamacedo" + destaque "Botox"
- Laser — bio "Laser 💫" + destaque "Laser Quanta ❤️"
- Ultraformer MPT — bio "Ultraformer MPT" + destaque "Ultraformer lll"
- Capilar — bio "Capilar 💆🏻‍♀️" + destaque "Terapia Capilar"

## Destaques do Instagram (8)
7 anos - Clínica · Laser Quanta ❤️ · Botox · Ultraformer lll · Limpeza de Pele · Fotoage · Skinbooster · Terapia Capilar.

## Identidade visual (medida pelo `scripts/identidade_instagram.py`)
Paleta da logo: `#faf9f7` (marfim), `#b5826f` (bronze), `#e4cbbc` (bege). Posts trazem índigo `#2706ac`/`#2c0eba` (laser/Ultraformer) e tons quentes de madeira/pele.

| Token | Valor | Papel |
|---|---|---|
| `--marca-primaria` | `oklch(0.3553 0.2218 273.4)` | índigo; contraste 11,68:1 sobre o fundo |
| `--marca-profunda` | `oklch(0.2322 0.0307 61.0)` | marrom escuro; títulos/contraste |
| `--marca-fundo` | `oklch(0.9823 0.0029 84.6)` | marfim |
| `--marca-acento` | `oklch(0.6523 0.0694 41.3)` | bronze decorativo (3,12:1 — não usar em texto) |
| `--marca-acento-suave` | `oklch(0.93 0.02 53.0)` | superfície bronze suave derivada |
| `--marca-texto` | `oklch(0.2700 0.0300 273.4)` | texto principal |
| `--marca-texto-suave` | `oklch(0.42 0.03 273.4)` | texto secundário |
| `--marca-borda` | `oklch(0.8700 0.0079 84.6)` | borda |
| `--marca-whatsapp` | `oklch(0.5192 0.113 160.3)` | verde de conversão constante |

Direção: clínica premium em marfim + índigo profundo, com bronze apenas em detalhes; tipografia Cormorant Garamond (exibição) + DM Sans (corpo), como nos demais clientes.

## Workflow (5 skills)
- **/prototype**: identidade real coletada do Instagram em 30/12/2026 (`identidade.json`, `identidade.tokens.css`, 16 assets em `public/images/clinica-di-pelli`); revisão humana registrada neste documento.
- **/animate**: reveal no scroll via `RevelarScroll`, hover/press, easing tokenizado e `prefers-reduced-motion` completo.
- **/break-ui**: 320/390/1440 sem overflow; 0 imagens quebradas; links de WhatsApp, telefone, mapa e Instagram validados.
- **/review-animations**: entradas de seção com 520ms `cubic-bezier(0.23, 1, 0.32, 1)`, delay escalonado; sem animação em ações de teclado; reduced-motion desliga movimento e mantém cor/opacidade.
- **/learn-taste**: usar sempre o CSV + Instagram como fonte; não inventar horário nem valores; registrar divergências/ausências no DESIGN.md.

## QA real (30/12/2026)
- `npm run lint`: exit 0
- `npx tsc --noEmit`: exit 0
- HTTP 200 em `/clientes/clinica-di-pelli`; `lang="pt-BR"`
- Overflow horizontal: 0 em 390/1440
- Imagens quebradas: 0 (após scroll)
- axe-core (wcag2a, wcag2aa): 0 violações em 390/1440
- CTAs: `wa.me/5592994924400`, `tel:+5592994924400`, Google Maps por busca de endereço, Instagram oficial
- Rodapé compartilhado com Política de Privacidade (`/politica-de-privacidade`)

## Notas de proveniência (rodapé público)
- Página de demonstração com dados públicos do CSV da base e do Instagram oficial @clinicadipelli, consultados em 30/12/2026.
- A ficha do Google Maps não foi consultada ao vivo nesta coleta; nota 5 e 2 avaliações vêm do CSV.
- Horário de funcionamento não informado no CSV nem na bio; confirmar pelo telefone/WhatsApp.
- A coluna WhatsApp do CSV está vazia; o link de WhatsApp usa o telefone (92) 99492-4400.
- Serviços e textos descritivos são ilustrativos, com fonte indicada em cada card; confirmar procedimentos, valores e disponibilidade com a clínica.
- Logo, fotos e vídeos são publicações públicas do perfil oficial — autorização de uso comercial a confirmar.

## Conteúdo a confirmar com a clínica
- Horário de funcionamento e política de feriados
- Procedimentos específicos, indicações, valores e disponibilidade
- Se o telefone (92) 99492-4400 atende no WhatsApp
- Autorização de uso comercial de fotos/vídeos públicos do Instagram
