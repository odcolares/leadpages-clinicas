# Portas da Beleza — DESIGN.md

## Cliente
- Nome: Portas da Beleza
- Categoria (CSV): Beauty salon
- Telefone: (92) 98155-4167
- WhatsApp oficial: +5592981554167 (link-in-bio abre.bio/PortasdaBeleza, opção AGENDAMENTOS, redireciona ao mesmo WhatsApp)
- Endereço (CSV/Maps): Av. Djalma Batista - São Geraldo, Manaus - AM, 69053-355 (sem número na ficha do Maps; ref. "Andar: 0 · Pátio Gourmet Pátio Djalma"; bio cita "DMALL / Pátio Gourmet-Djalma Batista")
- Instagram: @portasdabeleza (5.949 seguidores / 563 posts em 29/12/2026)
- Facebook: "—" no CSV → não exibido
- Nota/avaliações (CSV): 5 / 206 (Maps ao vivo 29/12/2026: 5,0 / 206)
- Google Maps CID: 802669413974570738 → https://www.google.com/maps?cid=802669413974570738
- Horário (bio + Maps): seg–sáb 8h às 19h30; dom fechado

## CSV — 12 colunas (linha 10 da base)
| Nome | Categoria | Telefone | WhatsApp | E-mail | Site | Nota | Avaliações | Endereço | Instagram | Facebook | Link Google Maps |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Portas da Beleza | Beauty salon | (92) 98155-4167 | (vazio) | (vazio) | https://instagram.com/portasdabeleza?igshid=YmMyMTA2M2Y= | 5 | 206 | Portas da Beleza - Av. Djalma Batista - São Geraldo, Manaus - AM, 69053-355 | — | — | (vazio) |

## Serviços (âncoras reais)
- Unhas e manicure — destaque "Unhas" + chip Google "manicure" (31 menções)
- Cabelos e cachos — destaques "Cabelos" e "Cachos"
- Corte (tema em avaliações) — chip Google "corte" (9 menções)
- Produções e pacotes — destaques "Produções" e "Pacotes"

## QA real (29/12/2026)
- `npm run lint`: exit 0
- `npm run build`: exit 0 (Next 16.5.3 Turbopack)
- `npm run test:identidade`: 8/8 OK
- HTTP 200 em `/clientes/portas-da-beleza`; `lang="pt-BR"`
- Overflow horizontal: 0 em 320/390/1440
- Imagens quebradas: 0 (18 imgs, width/height conferem com Pillow)
- CTAs: wa.me/5592981554167, tel:+5592981554167, Maps CID correto, Instagram oficial, 0 links facebook.com
- Barra mobile × rodapé: sem sobreposição
- axe-core (wcag2a, wcag2aa, wcag21a, wcag21aa): 0 violações em 320/390/1440
- 5 skills aplicadas: hero com CTA único WhatsApp, moldura arqueada, selo Google flutuante, card info sobreposto, scroll indicator, animações com prefers-reduced-motion

## Conteúdo a confirmar com o salão
- Número do endereço (ficha do Maps não informa; bio cita Pátio Djalma/DMALL)
- Procedimentos específicos, valores, disponibilidade e horários em feriados
- Autorização de uso comercial de fotos/vídeos públicos do Instagram

## Notas de proveniência (rodapé público)
- Página de demonstração com dados públicos do CSV da base de leads, da ficha do Google Maps e do Instagram oficial @portasdabeleza, consultados em 29/12/2026.
- Cards reúnem áreas e temas com fonte real (destaques do Instagram e chips de avaliações do Google); procedimentos específicos, valores, textos descritivos e disponibilidade são ilustrativos e devem ser confirmados com o estabelecimento.
- Nota 5 e 206 avaliações conforme o CSV (Maps ao vivo em 29/12/2026: 5,0 e 206).
- Endereço: ficha do Maps sem número e ref. "Andar: 0 · Pátio Gourmet Pátio Djalma"; bio cita "DMALL / Pátio Gourmet-Djalma Batista"; prefixo "Portas da Beleza - " do CSV removido.
- O espaço após "você!" na primeira linha da bio existe no Instagram e é preservado no texto, não ocupando largura visível na quebra de linha do HTML.
- Facebook consta como "—" no CSV e não é exibido.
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