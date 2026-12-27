# Sua Hora Unha Manaus — Demo de Leadpage

**Cliente**: Sua Hora Unha Manaus · Manaus · AM  
**Categoria**: Beauty salon · Unhas & Escova sem hora marcada  
**Lead (google-maps-scraper-kit)**: Beauty salon · (92) 98421-2777 · 5 / 87 avaliações · Centro Comercial Premium Center - Av. João Valério, 250 - Sala 07 - São Geraldo, Manaus - AM, 69053-358  
**Instagram**: @suahoraunhamanaus · 1.296 seguidores · 285 posts  
**Facebook**: ausente (`—`)  
**WhatsApp**: https://wa.me/5592984212777  
**Avaliação Google**: 4,5 (87)  

---

## Entradas

1. **Lead do scraper**: nome, categoria, telefone, endereço, nota/avaliações, Instagram/Facebook.
2. **@handle** do Instagram (`@suahoraunhamanaus`) — fonte da logo, fotos, bio e prova social.
3. **Slug**: `suahora-unha-manaus`.

---

## Passos (padrão `/demo-cliente-identidade-real`)

1. **Coletar identidade**: já executado via `npm run identidade -- "@suahoraunhamanaus" --projeto` (gera `identidade.json` + `identidade.tokens.css` em `docs/identidade/` e assets em `public/images/suahoraunhamanaus/`).
2. **Revisão humana obrigatória**: conferir autoria/direito de uso das fotos (`proprio`), divergência de endereço Google vs. Instagram, avisos de contraste WCAG e ausência de dados inventados.
3. **Montar a demo** em `src/app/clientes/suahora-unha-manaus/`:
   - `cliente.ts` tipado com dados reais + `identidade.json`
   - CSS Module escopado com tokens OKLCH do `identidade.tokens.css`
   - Logo real no cabeçalho (`next/image` com `alt` descritivo)
   - Foto real no hero (`preload` + `fetchPriority="high"`)
   - Galeria de posts reais
   - Bio/seguidores reais
   - CTAs `wa.me` / `tel:` / mapas / Instagram
4. **Workflow `Build Something New`**: `/prototype → /animate → /break-ui → /review-animations → /learn-taste`, registrado no `DESIGN.md` do cliente.
5. **QA antes de entregar**: `npm run lint`, `npm run build`, `agent-browser` + axe-core WCAG 2 A/AA em 1440/390/320px, 0 overflow, 0 imagens quebradas, CTAs e FAQ validados.

---

## Regras rígidas

- Nunca inventar logo, paleta, fotos, preços ou depoimentos; conteúdo ilustrativo deve estar sinalizado na página e no rodapé.
- Dados do scraper são sagrados: separador `;`, 12 colunas, nota PT-BR (`4,5`), Instagram/Facebook presentes (`—` quando ausente).
- Baixar imagens de CDN assinado para `public/images/<slug>/`; URLs do `scontent.cdninstagram.com` expiram.
- Next.js 16 com `cacheComponents: true`: sem `new Date()` em pré-render, sem `priority` deprecated em `next/image`.
- Pedir aprovação antes de gravar/editar arquivos.

---

## Referências

- Padrão completo: `docs/PADRAO-IDENTIDADE-CLIENTE.md` (leadpages-clinicas)
- Script: `scripts/identidade_instagram.py` + `scripts/lib/{identidade_cores,identidade_dados}.py`
- Caso canônico: `src/app/clientes/sempre-bella-centro-de-beleza/` (dentro de leadpages-clinicas)
- Dados coletados: `@suahoraunhamanaus` → bio real, 1.296 seguidores, 14 seguindo, 285 posts, logo + 7 posts próprios, paleta dominantes medidos, contraste `--marca-acento` 4.03:1 (avisado como decorativo)

---

## Comandos úteis

```powershell
# Recoletar identidade (já feito)
npm run identidade -- "@suahoraunhamanaus" --projeto "C:\Users\Usuário\Documents\Leadpages\sua-hora-unha-manaus"

# Testes puros (independentes do projeto)
npm run test:identidade

# Desenvolvimento local
npm run dev

# Build de produção
npm run build
```