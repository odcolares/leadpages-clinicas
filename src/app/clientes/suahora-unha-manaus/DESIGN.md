# Sua Hora Unha Manaus — DESIGN.md

## Cliente
- Nome: Sua Hora Unha Manaus
- Categoria (CSV): Beauty salon
- Telefone: (92) 98421-2777
- WhatsApp: +5592984212777 (dúvidas, não agendamento — atendimento sem hora marcada)
- Endereço (CSV/Maps): Centro Comercial Premium Center - Av. João Valério, 250 - Sala 07 - São Geraldo, Manaus - AM, 69053-358 (idêntico no CSV e no Maps; bairro São Geraldo vem do CSV/Maps, a bio não cita bairro)
- Instagram: @suahoraunhamanaus (1.297 seguidores / 289 publicações em 29/12/2026; capturas anteriores: 1.296 / 285)
- Facebook: "—" no CSV → não exibido
- Nota/avaliações (CSV): 5 / 87 (Maps ao vivo 29/12/2026: 5,0 / 86 — mantemos o CSV e informamos a leitura ao vivo)
- Google Maps CID: 13470828203888933478 → https://www.google.com/maps?cid=13470828203888933478
- Horário (Maps): seg–sáb 9h às 18h30; dom fechado
- Biossegurança (bio): "Kit descartável – esterilização em autoclave" + destaque "Biossegurança"

## CSV — 12 colunas (linha 15 da base)
| Nome | Categoria | Telefone | WhatsApp | E-mail | Site | Nota | Avaliações | Endereço | Instagram | Facebook | Link Google Maps |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sua Hora Unha Manaus - UNHAS E ESCOVA SEM HORA MARCADA | Beauty salon | (92) 98421-2777 | (vazio) | (vazio) | https://www.instagram.com/suahoraunhamanaus/ | 5 | 87 | Centro Comercial Premium Center - Av. João Valério, 250 - Sala 07 - São Geraldo, Manaus - AM, 69053-358 | — | — | (vazio) |

## Serviços (âncoras reais)
- Unhas (sem hora marcada) — bio "Unhas & ESCOVA SEM HORA MARCADA" + nome da ficha do Google; chips "manicure" (2) e "pés" (2)
- Escova (sem hora marcada) — bio e nome da ficha do Google

## QA real (29/12/2026)
- `npm run lint`: exit 0
- `npm run build`: exit 0 (Next 16.5.3 Turbopack)
- `npm run test:identidade`: 8/8 OK
- HTTP 200 em `/clientes/suahora-unha-manaus`; `lang="pt-BR"`
- Overflow horizontal: 0 em 320/390/1440
- Imagens quebradas: 0 (14 imgs, width/height conferem com Pillow)
- CTAs: wa.me/5592984212777, tel:+5592984212777, Maps CID correto, Instagram oficial, 0 links facebook.com
- Textos/botões de contato/WhatsApp falam em tirar dúvidas, não em reservar horário
- Barra mobile × rodapé: sem sobreposição
- axe-core (wcag2a, wcag2aa, wcag21a, wcag21aa): 0 violações em 320/390/1440
- 5 skills aplicadas: hero com CTA único WhatsApp, moldura arqueada, selo Google flutuante, card info sobreposto, scroll indicator, animações com prefers-reduced-motion

## Conteúdo a confirmar com o salão
- Tipos de esmaltação/alongamento, tipos de escova, produtos e valores
- Tempo de espera no dia e fluxo em feriados
- Autorização de uso comercial de fotos/vídeos públicos do Instagram

## Notas de proveniência (rodapé público)
- Página de demonstração com dados públicos do CSV, da ficha do Google Maps e do Instagram oficial @suahoraunhamanaus, consultados em 29/12/2026.
- Cards reúnem áreas e temas com fonte real (bio do Instagram e nome da ficha do Google); procedimentos específicos, valores, textos descritivos e disponibilidade são ilustrativos e devem ser confirmados com o estabelecimento.
- Nota 5 e 87 avaliações conforme o CSV (a ficha do Maps em 29/12/2026 exibia 5,0 e 86 avaliações).
- Endereço idêntico no CSV e no Maps; o bairro São Geraldo vem do CSV/Maps (a bio não cita bairro).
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