# Leadpages para Clínicas

Serviço de criação de landing pages para clínicas e negócios de beleza (estética, odontologia, ótica, cabelos, unhas, pele, podologia), com foco em conversão para WhatsApp/ligação/mapa.

## Objetivo

Converter visitante em contato (WhatsApp, ligação, formulário/mapa) rapidamente, com identidade visual real do cliente e estrutura reutilizável por nicho.

## Stack / Tecnologias

- **Next.js 16.5.3** (App Router, TypeScript)
- **Tailwind CSS v4** (via `@tailwindcss/turbopack`)
- **next/font/google** (tipografia por arquétipo do cliente)
- **agent-browser + Pillow (Python)** (coleta de identidade visual pública do Instagram)
- **Scripts Node/Python** (importação de leads CSV e pipeline de identidade/scaffold)
- **ESLint** (qualidade de código)
- **Render Static Site** (recomendado: CDN global, sem "sleep") / **Vercel** (alternativa)

> Backlog (não implementar por padrão sem demanda): shadcn/ui, GA4 avançado, integrações extras.

## Arquitetura & melhorias da estrutura (fluxo oficial)

Esta seção define o fluxo padrão para evitar duplicidade e manter consistência.

### 1) Fonte de leads (google-maps-scraper-kit)
- A fonte oficial de leads é o **CSV padronizado** gerado no `google-maps-scraper-kit`, armazenado em `google-maps-scraper-kit/leads/`.
- Formato: separador `;`, UTF-8 com BOM, 12 colunas, nota em PT-BR (ex.: `4,7`), vazio como `-`.
- O CSV é consumido por caminho (`--source "C:\...\google-maps-scraper-kit\leads\arquivo.csv"`); não há cópia manual em `leadpages-clinicas`.
- O CSV permanece como **fonte**; o leadpages gera `data/out/<slug>.lead.json` como **artefato normalizado interno** (não substitui o CSV).
- Repositórios não acoplados: o kit gera o lead; o leadpages consome o arquivo.

### 2) Criação ponta a ponta (demo do cliente)
1. Importar/ler o CSV e localizar a linha exata do cliente pelo nome.
2. Normalizar dados reais (nome, categoria, telefone/WhatsApp, endereço, nota/avaliações, Instagram/Facebook, site/mapa).
3. Extrair o `@instagram` do lead e coletar identidade real: `npm run identidade -- "@handle" --slug <slug>`.
4. Gerar/scaffold da demo com dados reais + identidade visual real.
5. Revisão humana (conteúdo, contraste, direito de uso das imagens).
6. QA (técnico + conversão + acessibilidade) e build/deploy.

### 3) Identidade visual (anti-genérico)
- Cada cliente nasce da **marca real**: logo, fotos, bio, métricas e paleta medida do perfil público.
- Tokens OKLCH com papéis semânticos (alvo): `--surface-* / --ink-* / --accent-brand` (com alias de compatibilidade `--marca-*`).
- Regra de contraste: texto principal com contraste forte (meta ≥ 7:1 quando aplicável); acento usado para CTA/destaque (não para texto com contraste insuficiente).
- **Nada inventado**: não criar preços, depoimentos, serviços, CNPJ, fotos ou claims sem confirmação.

### 4) Frontend / componentes
- Base unificada em `src/components/landing/*` (evolução dos componentes genéricos), com variantes por necessidade:
  - Hero: `split` / `editorial`
  - Serviços: `bento` / `list`
  - Prova social: rating/marquee real; `before-after` só com imagens reais
  - FAQ: nativo/acessível (`details/summary` ou equivalente)
  - CTA contato + Footer LGPD
- Mobile-first (360/390px), acessibilidade, performance e microinterações com `prefers-reduced-motion`.
- Leadpages genéricas (`clinic-estetica`, `clinica-odontologia`, `clinica-otica`) permanecem como base/legado e devem migrar para o mesmo sistema de tokens/componentes (sem dados fake).

### 5) QA / Deploy
- Validação: `npm run lint`, `npm run build`, `npm run test:identidade` (+ testes do pipeline quando aplicável).
- QA visual/técnico: 0 imagem quebrada, 0 overflow (360/390/1440), CTAs reais, h1 único, `alt` válido.
- Checklists de apoio: `lp-builder` (construção/conversão) + `lp-qa` (auditoria) + workflows Emil (polimento), adaptados às regras do projeto.
- Deploy alvo: **Render Static Site** (`output: 'export'` / `out/`) com assets/fontes compatíveis com export estático.

## Padrão de organização (obrigatório)

Todos os clientes devem seguir este padrão:

```text
leadpages-clinicas/
  data/
    out/                                # JSON normalizado derivado (interno)
  public/
    images/
      <slug>/                           # logo/fotos reais baixadas
  src/
    app/
      clientes/
        <slug>/                         # demo do cliente (obrigatório)
          cliente.ts
          layout.tsx
          page.tsx
          *.module.css
          DESIGN.md
```

## Como gerar nova demo (papéis)

### Seu papel
1. Gerar o lead no `google-maps-scraper-kit` (CSV em `google-maps-scraper-kit/leads/`).
2. Informar o caminho do CSV.
3. Informar qual cliente gerar: **arquivo + nome exato do cliente**.

Exemplo:
```text
/demo-cliente-identidade-real @../google-maps-scraper-kit/leads/saloes_manaus_11b63529.csv "Sua Hora Unha Manaus"
```

### Meu papel
1. Ler a linha do cliente no CSV e normalizar os dados.
2. Coletar identidade visual real pelo Instagram do lead.
3. Montar a demo em `src/app/clientes/<slug>/` com identidade visual real (sem layout genérico).
4. Rodar QA técnico/visual/conversão e validar build.

Comando de identidade (fallback/manual): 
```powershell
npm run identidade -- "@handle-do-instagram" --slug nome-do-cliente
```

## Contrato de dados do CSV (kit)

Colunas esperadas:
`Nome;Categoria;Telefone;WhatsApp;E-mail;Site;Nota;Avaliações;Endereço;Instagram;Facebook;Link Google Maps`

Regras:
- `-` ou vazio = dado ausente (não inventar).
- Usar telefone/WhatsApp/endereço/nota/avaliações conforme o CSV.
- Instagram é a chave para coletar identidade visual (se ausente, confirmar antes de seguir).

## Pacote Oferecido (único)

| Item | Definição |
|---|---|
| **Setup (uma vez)** | **R$ 1.000** (R$ 800 promocional para os primeiros clientes) |
| **Mensalidade** | **R$ 100/mês** |
| **Inclui** | Planejamento, criação, desenvolvimento, publicação, **1 domínio por cliente** (`.com.br` ou `.com`), hospedagem, SSL, backups e suporte contínuo |
| **Suporte** | Até 3 alterações simples/mês (fotos, textos, preços dos serviços, horários, WhatsApp, links); resposta ≤ 24h úteis; execução ≤ 72h úteis; seg–sex 9h–18h |
| **Não inclui** | Novas páginas/seções, layout novo, blog, CRM, automações, tráfego pago, criação de fotos/vídeos, agendamento/pagamento online |
| **Excedente** | R$ 30 por alteração simples avulsa ou R$ 150/h para desenvolvimento |
| **Fidelidade** | Mínimo de 6 meses; domínio transferido ao cliente no cancelamento |
| **Pagamento** | Setup via Pix/cartão em até 3x; mensalidade recorrente |

Detalhamento completo (domínio, renovação, regras de suporte, margem e hospedagem): [`docs/PACOTES-E-PRECOS.md`](docs/PACOTES-E-PRECOS.md).

## O que NÃO está incluso

- Novas páginas complexas
- Automações/CRM
- Blog
- Integrações externas
- Tráfego pago

## Workflows Emil (QA)

Skills de projeto registradas em `../.commandcode/skills/`: `/prototype`, `/animate`, `/break-ui`, `/review-animations`, `/learn-taste`, `/lp-builder`, `/lp-qa`.

Aplicar na ordem antes de entregar:

1. **Build Something New** (`/prototype` → `/animate` → `/break-ui` → `/review-animations` → `/learn-taste`)
2. **Polish Your Product** (responsivo, performance, a11y, UX)
3. **Fix an Existing App** (debug, corrigir, melhorar progressivamente)
4. **Build for Mobile** (reflow, touch, safe-areas, PWA - se app-like)

Checklists de apoio (adaptados ao projeto):
- **lp-builder**: foco único, dobra inicial clara, CTA principal, prova social real, seções escaneáveis.
- **lp-qa**: CTAs/links reais, responsividade 360/390, SEO/OG, acessibilidade AA, performance/LCP, sem links quebrados.

## Deploy

- **Render (Static Site)** - recomendado: gratuito, build automático a partir do GitHub, CDN global, sem "sleep"
- **Vercel** - alternativa caso precise de Edge Functions/SSR

## Onboarding do Cliente

### Coletar
- Nome, especialidades, ofertas
- Contatos (WhatsApp, telefone, endereço, mapa)
- Convênios
- Horários
- Fotos
- Redes sociais (Instagram/Facebook)
- Link de avaliações Google
- Diferenciais
- Compliance (CRO/CRM)

### Entregar
- Link da landing
- PDF de conteúdo final
- Acesso/treinamento básico
- Canal de suporte
- SLA

### Primeiros 30 dias
- Ajustes rápidos de copy/CTA/horários
- Revisão de métricas (GA4)
- Propostas de melhoria (ticket)

## Pronto (Done Criteria)

- [ ] Lighthouse: performance/a11y OK no mobile
- [ ] Hero: 1 oferta + 1 CTA principal claro
- [ ] CTAs: WhatsApp + ligação + rota funcionando
- [ ] Seções: serviços, prova, FAQ, sobre, contato
- [ ] Tracking: eventos GA4 configurados (quando aplicável)
- [ ] Mobile-first, tipografia/spacing/espaçamento ok
- [ ] Responsividade OK (360/390/desktop)
- [ ] Links e formulários testados
- [ ] Dados reais (sem conteúdo fictício)
- [ ] Identidade visual real (logo/fotos/paleta do cliente)

## Rodar Localmente

```powershell
cd "C:\Users\Usuário\Documents\Leadpages\leadpages-clinicas"
npm install
npm run dev
# http://localhost:3000 (ou 3001 se 3000 estiver ocupada)
```

Comandos úteis:

```powershell
npm run lint
npm run build
npm run test:identidade
npm run identidade -- "@handle-do-instagram" --slug nome-do-cliente
```

## Estrutura do Projeto

```text
leadpages-clinicas/
  docs/
    PADRAO-IDENTIDADE-CLIENTE.md
  data/
    out/                        # JSON derivado normalizado (interno)
  public/
    images/<slug>/              # assets reais por cliente
  scripts/
    identidade_instagram.py     # coleta Instagram + tokens/paleta
    lib/
    tests/
  src/
    app/
      page.tsx                  # home
      layout.tsx
      globals.css
      clientes/
        <slug>/                 # páginas reais por cliente (padrão obrigatório)
      clinic-estetica/          # template genérico/legado
      clinica-odontologia/      # template genérico/legado
      clinica-otica/            # template genérico/legado
    components/
      landing/                  # compartilhados: rodapé, hero, galeria, serviços, ícones, analytics, reveal
      *.tsx                     # componentes base/legado
  next.config.ts
  package.json
  README.md
```

## Documentos relacionados

- `docs/PADRAO-IDENTIDADE-CLIENTE.md` — padrão detalhado de identidade visual real por cliente.
- `src/app/clientes/sempre-bella-centro-de-beleza/DESIGN.md` — caso canônico validado.

## Licença

MIT — Livre para uso e modificação.
