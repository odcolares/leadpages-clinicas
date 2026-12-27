# Leadpages para Clínicas

Serviço de criação e landing pages para clínicas (estética, odontologia, ótica), cobrando pelo desenvolvimento inicial + suporte mensal.

## Objetivo

Converter visitante → WhatsApp/ligação/formulário rapidamente. Template reutilizável por subnicho com regras de conversão, QA via workflows Emil e deploy gratuito no Render.

## Stack

- **Next.js 16.5.3** (App Router, TypeScript)
- **Tailwind CSS** v4
- **shadcn/ui** (componentes base)
- **Render** (Static Site - gratuito, CDN global, sem "sleep")
- **Vercel** (alternativa se necessário: Edge Functions/SSR)
- **GA4** (eventos: click_whatsapp, click_tel, form_submit)

## Pacotes Oferecidos

| Pacote | Criação (one-time) | Suporte (mensal) |
|---|---|---|
| **Essencial** | 1 landing, oferta, WhatsApp/form/mapa, tracking básico, 1 revisão | Hospedagem/manutenção, correções, troca de textos/fotos/horários, 1 otimização/mês |
| **Conversão** | Essencial + copy por subnicho + prova/antes-depois + mensagens WhatsApp + QA mobile + 2 revisões | Incluso |
| **Crescimento** | Conversão + estrutura para campanhas (seções/variantes de CTA) + handoff/analytics | Incluso |

## O que NÃO está incluso

- Novas páginas complexas
- Automações/CRM avançado
- Redesign completo
- Gestão de tráfego pago

## Identidade visual real de cada cliente

Antes de montar qualquer demo nova, coletar logo, fotos, bio e paleta do perfil público:

```powershell
# No PowerShell, mantenha as aspas: @ é caractere de splatting
npm run identidade -- "@semprebellaam"
```

O script baixa os assets para `public/images/<slug>/` (URLs do CDN expiram), mede as cores
dominantes em OKLCH e gera `identidade.json` + `identidade.tokens.css` em
`src/app/clientes/<slug>/`. Processo completo, revisão humana e checklist de QA:
[docs/PADRAO-IDENTIDADE-CLIENTE.md](docs/PADRAO-IDENTIDADE-CLIENTE.md).
Caso de referência: `src/app/clientes/sempre-bella-centro-de-beleza/DESIGN.md`.
Comando de demanda recorrente (global): `/demo-cliente-identidade-real @handle` — "Demo de Cliente com Identidade Real".

## Workflows Emil (QA)

- **Criação:** `Build Something New` → `prototype` → `animate` → `break-ui` → `review-animations` → `learn-taste`
- **Mobile:** `Build for Mobile` → `pick-ui-library` → `gestures` → `mobile-native` → `animation-performance`
- **Pré-lançamento:** `Polish Your Product` → `break-ui` → `fix-layout-shift` → `mobile-native` → `review-animations` → `emil-design-eng`
- **Suporte:** `Fix an Existing App` → `remove-animations` → `improve-animations` → `find-animation-opportunities` → `animation-performance`

## Deploy

### Render Static Site (recomendado)

1. Conectar repositório GitHub ao Render
2. Novo Static Site
3. Framework: Vite/Next.js (auto-detect)
4. Deploy automático a cada push
5. HTTPS gratuito (Let's Encrypt)
5. Domínio personalizado (Render inclui 2 domínios no plano Hobby)

### Vercel (alternativa)

1. Importar repositório
2. Framework: Next.js
3. Hobby plan gratuito
4. Atenção: instância free "dorme" após 15 min sem tráfego (ruim para CTA WhatsApp)

## Onboarding do Cliente

### Coletar (primeira reunião)

- Logotipo (PNG/SVG transparente)
- Fotos da clínica/equipe (autorizadas)
- 3-4 serviços-âncora + preços "a partir de"
- Endereço + CEP + horário
- WhatsApp (DDD)
- Avaliações Google atuais ou autorização para buscar
- Convênios (se houver)
- Referências de páginas que gostam

### Entregas Iniciais

- Landing page publicada (URL provisória ou domínio do cliente)
- Acesso ao GA4 (configuração inicial)
- Credenciais WhatsApp Business (se houver)
- Checklist de conteúdo preenchido

### Primeiros 30 dias de Suporte

- Correção de textos/imagens solicitadas
- 1 otimização de CTA/headline (A/B com aprovação)
- Monitoramento de eventos de tracking
- Relatório mensal (cliques WhatsApp, visitas, origem)

## Pronto (Done Criteria)

- [ ] Landing publicada e acessível no domínio/cliente
- [ ] CTA WhatsApp funcional (mensagem abre)
- [ ] Click-to-call funcional
- [ ] Mapa exibe localização correta
- [ ] Tracking: clique WhatsApp/evento enviado ao GA4
- [ ] Mobile: testado em iPhone + Android
- [ ] Performance: LCP < 2.5s, CLS < 0.1 (PageSpeed Insights)
- [ ] Acessibilidade básica (contraste 4.5:1, labels, foco)
- [ ] Copy e serviços preenchidos conforme onboarding
- [ ] Cliente aprovou a versão final

## Rodar Localmente

```powershell
# 1. Instalar dependências
npm install

# 2. Rodar dev server
npm run dev

# 3. Acessar:
#   http://localhost:3000/clinic-estetica
#   http://localhost:3000/clinica-odontologia
#   http://localhost:3000/clinica-otica
#   http://localhost:3000/clientes/sempre-bella-centro-de-beleza  (demo com identidade real)
```

## Estrutura do Projeto

```
leadpages-clinicas/
├─ src/
│  ├─ app/                     # App Router do Next.js
│  │  ├─ clinic-estetica/      # Página estética
│  │  ├─ clinica-odontologia/  # Página odontologia
│  │  └─ clinica-otica/        # Página ótica
│  ├─ components/              # Componentes reutilizáveis
│  │  ├─ hero.tsx              # Seção hero + CTA
│  │  ├─ servicos.tsx          # Lista de serviços-âncora
│  │  ├─ depoimentos.tsx       # Depoimentos de pacientes
│  │  ├─ faq.tsx               # Perguntas frequentes
│  │  ├─ cta-contato.tsx       # CTA final (WhatsApp/telefone/mapa)
│  │  └─ footer-lgpd.tsx       # Rodapé LGPD
│  └─ lib/                     # Utilitários (analytics, whatsapp)
├─ package.json
├─ tailwind.config.ts
├─ next.config.mjs
└─ tsconfig.json
```

## Licença

Proprietário - para uso interno do serviço Leadpages Clínicas.