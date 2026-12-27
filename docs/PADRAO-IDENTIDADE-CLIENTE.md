# Padrão: Identidade Visual Real por Cliente

## Por que existe

Uma demo de leadpage precisa começar pela **marca real do negócio**, não por paleta, monograma ou
fotos inventados. Na primeira demo (`Sempre Bella Centro de Beleza`), a identidade editorial
"ameixa & champanhe" foi descartada depois que o perfil público `@semprebellaam` revelou logo
vinho `#700000`, fundos escuros e marfim. Além disso, as URLs de imagem do CDN
`scontent.cdninstagram.com` são assinadas e expiram — por isso os assets são baixados para
`public/images/<slug>/`.

Este documento fixa o processo repetível para todo cliente novo, do lead do scraper à página
validada. Caso canônico: `src/app/clientes/sempre-bella-centro-de-beleza/DESIGN.md`.

## Pré-requisitos

- `agent-browser` (0.43+), `Pillow` (Python 3.13+), `node`/`npm`.
- Testes puros: `npm run test:identidade` (8 casos PT-BR/EN, handle, URL e cores).
- Perfil público do Instagram (perfil privado não expõe `og:image` nem capas).
- Nenhuma dependência nova no `package.json`.

## 1. Coletar identidade

```powershell
# Na raiz de leadpages-clinicas (no PowerShell, aspas são obrigatórias por causa do @)
npm run identidade -- "@semprebellaam"
npm run identidade -- "@semprebellaam" -- --slug sempre-bella-centro-de-beleza --max-posts 7

# Teste em pasta isolada, sem gravar no projeto
python scripts/identidade_instagram.py "@semprebellaam" --diretorio "C:\Temp\identidade-check"
```

O script `scripts/identidade_instagram.py` (módulos puros em `scripts/lib/`):

1. Abre `https://www.instagram.com/<handle>/?hl=pt-br` via `agent-browser`.
2. Lê `og:image` (logo/foto de perfil), `og:description` (seguidores, seguindo, posts),
   `meta[name=description]` (bio completa) e as capas de posts (`img` ≥ 300px).
3. Baixa logo + até `--max-posts` fotos para `public/images/<slug>/` com `User-Agent`/`Referer`
   e `html.unescape` na URL (o HTML do Instagram devolve `&amp;`).
4. Mede as cores dominantes com quantização (Pillow), converte sRGB → OKLCH, mescla as paletas
   com peso igual por imagem e deriva tokens semânticos `--marca-*`.
5. Grava em `src/app/clientes/<slug>/`:
   - `identidade.json` — perfil, métricas, bio, assets, posts (com `autor` e `proprio`),
     paletas medidas, tokens e avisos de contraste.
   - `identidade.tokens.css` — bloco `.root` pronto para copiar ao CSS Module do cliente (sem vazar
     variáveis globais). O relatório traz **avisos parciais de contraste** (primária/acento sobre
     fundo); validar também texto sobre superfícies escuras antes de publicar.
   - Segurança: somente downloads `https`, `Content-Type: image/*`, verificação de integridade e
     limite de 8 MB por arquivo; `--max-posts` limitado a 12.
6. Fecha a sessão do navegador e imprime relatório legível para revisão humana.

Saída real validada para `@semprebellaam`: bio completa, 57K seguidores, 4.070 seguindo, 8.838
posts, logo + 7 posts **todos publicados pelo próprio perfil**, paleta vinho `#780102` medida,
contraste primária/fundo 8,03:1 e aviso de que o tom de acento é decorativo (1,68:1).

## 2. Revisão humana obrigatória (antes de codar)

- [ ] Confirmar que a logo/foto de perfil e os posts pertencem ao estabelecimento (o script
      ordena `proprio: true` primeiro, mas **repostes e fotos de clientes** exigem autorização).
- [ ] Conferir se a bio/endereço do Instagram diverge do Google Maps (ex.: Vieiralves vs.
      Nossa Sra. das Graças) e registrar ambas as fontes no `cliente.ts`.
- [ ] Rodar o script de contraste: qualquer `--marca-acento` abaixo de 4,5:1 sobre o fundo
      só pode ser usado em bordas/decoração; textos usam `--marca-primaria`/`--marca-texto`
      ou `--marca-fundo` sobre fundo escuro.
- [ ] Manter `--marca-whatsapp` verde de conversão (constante, não derivada da marca).
- [ ] Nunca inventar preços, depoimentos, serviços confirmados nem horários; sinalizar
      explicitamente o que é ilustrativo na página e no rodapé.

## 3. Montar a demo do cliente

Estrutura: `src/app/clientes/<slug>/` (não editar templates genéricos `clinic-*`).

| Arquivo | Conteúdo |
|---|---|
| `cliente.ts` | Dados do scraper + `identidade.json`: `ClienteDemo` tipado, `logo`, `fotoHero`, `galeria`, `bioInstagram`, `seguidoresInstagram`, `linksDoCliente` (`wa.me`, `tel:`, mapas). |
| `sempre-bella.module.css` (ou `<cliente>.module.css`) | Tokens OKLCH de `identidade.tokens.css` escopados na classe `.root`; sem cores hardcoded nos componentes. |
| `cabecalho.tsx` | Logo real com `next/image` (dimensões explícitas, `alt` descritivo). |
| `hero.tsx` | Foto real do perfil com `preload` + `fetchPriority="high"` (Next 16: **não** usar `priority`, deprecated) e selo com a logo. |
| `galeria.tsx` | Posts reais em grade responsiva, cada imagem linkando ao perfil oficial. |
| `layout.tsx` | `lang="pt-BR"`, metadata com dados reais, `next/font/google` com `display: "swap"`. |
| `DESIGN.md` | Proveniência dos assets, paleta medida, workflow e relatório de QA. |

Regras do Next.js 16 neste projeto (`AGENTS.md` + `node_modules/next/dist/docs/`):
`cacheComponents: true` bloqueia `new Date()` em pré-render → usar `anoReferencia` nos dados;
`params`/`searchParams` são Promises; imagens locais em `public/` com `next/image`.

## 4. Workflow de design (`aiforui.dev` → `Build Something New`)

`/prototype` (direção e layout derivados da marca real) → `/animate` (easing único, entradas
escalonadas, `prefers-reduced-motion`) → `/break-ui` (nomes/endereços longos, listas vazias,
320/390/1440px, zoom) → `/review-animations` (Before/After/Why + status APPROVE) →
`/learn-taste` (regras extraídas para o próximo cliente). Registrar cada etapa no `DESIGN.md`
do cliente e manter o plano de design em `.tmp/design-plans/<projeto>-<feature>.md`.

## 5. Checklist de QA (obrigatório antes de entregar)

```powershell
npm run lint
npm run build
npm run dev   # inspecionar http://localhost:3000/clientes/<slug>
```

- [ ] `agent-browser` + `axe-core --tags wcag2a,wcag2aa`: **0 violações** em 1440px, 390px e 320px.
- [ ] `scrollWidth === clientWidth` (0 overflow horizontal) nos 3 viewports.
- [ ] 0 imagens quebradas (`img.complete && img.naturalWidth > 0`).
- [ ] CTAs reais: `wa.me/55...`, `tel:+55...`, Google Maps e Instagram abrindo corretamente.
- [ ] FAQ `<details>` abre/fecha sem sobreposição da barra fixa mobile; rodapé não encoberto.
- [ ] Sem fotos, preços ou depoimentos inventados; conteúdo ilustrativo sinalizado.
- [ ] Rota estática listada no `next build` e respondendo HTTP 200.

## Limitações conhecidas

- Perfis privados ou com bloqueio de scraping não retornam `og:image`; nesse caso, solicitar
  logo e fotos autorizadas no onboarding e seguir manualmente as etapas 2–5.
- O script lê apenas o HTML público inicial (sem login, sem scroll infinito): as capas
  disponíveis são as primeiras do perfil.
- A paleta é uma **medida automática** dos assets; a escolha final de contraste e hierarquia
  é decisão de design e exige revisão humana.
