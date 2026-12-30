# Sempre Bella Centro de Beleza — DESIGN.md

## Cliente
- Nome: Sempre Bella Centro de Beleza
- Categoria (CSV): Beauty salon
- Telefone: (92) 98436-0907
- WhatsApp oficial: +5592984360907 (link-in-bio bit.ly/ContatoSempreBella redireciona ao mesmo WhatsApp com mensagem "Olá! Gostaria de saber mais sobre vocês")
- Endereço (CSV/Maps): R. Rio Mar, 136 - Nossa Sra. das Graças, Manaus - AM, 69053-580 (bio cita "Rua Rio Mar, n° 136. Vieiralves" — mesmo nº 136)
- Instagram: @semprebellaam (57K seguidores na meta / 56,9 mil no cabeçalho; 8.843 publicações em 29/12/2026)
- Facebook: "—" no CSV → não exibido
- Nota/avaliações (CSV): 4,5 / 139 (Maps ao vivo 29/12/2026: 4,5 / 139)
- Google Maps CID: 1191948862850877638 → https://www.google.com/maps?cid=1191948862850877638
- Horário (Maps ao vivo): seg–sáb 8h às 19h; dom fechado (bio não informa horário)
- Acessibilidade (aba Sobre do Maps): entrada com acessibilidade para cadeira de rodas, estacionamento acessível, "se identifica como empresa de empreendedoras"

## CSV — 12 colunas (linha 11 da base)
| Nome | Categoria | Telefone | WhatsApp | E-mail | Site | Nota | Avaliações | Endereço | Instagram | Facebook | Link Google Maps |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sempre Bella Centro de Beleza | Beauty salon | (92) 98436-0907 | (vazio) | (vazio) | https://www.instagram.com/semprebellaam | 4,5 | 139 | Sempre Bella Centro de Beleza - R. Rio Mar, 136 - Nossa Sra. das Graças, Manaus - AM, 69053-580 | — | — | (vazio) |

## Serviços (âncoras reais)
- Make — destaque "Make"
- Nails (unhas) — destaque "Nails" + chip Google "manicure" (2 menções)
- Estética — destaque "Estética" + chip Google "esteticista" (3 menções)

## QA real (29/12/2026)
- `npm run lint`: exit 0
- `npm run build`: exit 0 (Next 16.5.3 Turbopack)
- `npm run test:identidade`: 8/8 OK
- HTTP 200 em `/clientes/sempre-bella-centro-de-beleza`; `lang="pt-BR"`
- Overflow horizontal: 0 em 320/390/1440
- Imagens quebradas: 0 (14 imgs, width/height conferem com Pillow)
- CTAs: wa.me/5592984360907, tel:+5592984360907, Maps CID correto, Instagram oficial, 0 links facebook.com
- Barra mobile × rodapé: sem sobreposição
- axe-core (wcag2a, wcag2aa, wcag21a, wcag21aa): 0 violações em 320/390/1440
- 5 skills aplicadas: hero com CTA único WhatsApp, moldura arqueada, selo Google flutuante, card info sobreposto, scroll indicator, animações com prefers-reduced-motion

## Conteúdo a confirmar com o salão
- Procedimentos específicos, valores, disponibilidade e horários em feriados
- Autorização de uso comercial de fotos/vídeos públicos do Instagram

## Notas de proveniência (rodapé público)
- Página de demonstração com dados públicos do CSV, da ficha do Google Maps e do Instagram oficial @semprebellaam, consultados em 29/12/2026.
- Cards reúnem áreas e temas com fonte real (destaques do Instagram e chips de avaliações do Google); procedimentos específicos, valores, textos descritivos e disponibilidade são ilustrativos e devem ser confirmados com o estabelecimento.
- Nota 4,5 e 139 avaliações conforme o CSV e a ficha do Maps em 29/12/2026.
- Endereço: bairro "Nossa Sra. das Graças" no CSV/Maps e "Vieiralves" na bio para o mesmo nº 136 da Rua Rio Mar; prefixo "Sempre Bella Centro de Beleza - " do CSV removido.
- Horário conforme Maps (a bio não informa horário). Facebook consta como "—" no CSV e não é exibido.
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