# Pacote Completo — Landing Page para Clínicas e Negócios de Beleza

> Versão única (pacote único) do serviço. Documento de referência para orçamento,
> contrato e conversa comercial.

## Resumo

| Item | Definição |
|---|---|
| **Setup (uma vez)** | **R$ 1.000** (R$ 800 promocional para os primeiros clientes) |
| **Mensalidade** | **R$ 100/mês** |
| **Inclui** | Planejamento, criação, desenvolvimento, publicação, **1 domínio por cliente** (`.com.br` ou `.com`), hospedagem, SSL, backups e suporte contínuo |
| **Suporte** | Até 3 alterações simples/mês (fotos, textos, preços dos serviços, horários, WhatsApp, links); resposta em até 24h úteis e execução em até 72h úteis; seg–sex 9h–18h |
| **Não inclui** | Novas páginas/seções, layout novo, blog, CRM, automações, tráfego pago, criação de fotos/vídeos, agendamento/pagamento online |
| **Excedente** | R$ 30 por alteração simples avulsa ou R$ 150/h para desenvolvimento |
| **Reajuste** | Anual |
| **Pagamento** | Setup via Pix ou cartão em até 3x; mensalidade recorrente |

## 1) O que entra no setup

1. **Planejamento**
   - Briefing com o cliente (oferta, público, diferenciais reais).
   - Definição da oferta/CTA principal (WhatsApp, ligação, mapa).
   - Arquitetura de seções da página.
   - Coleta da identidade visual real (logo, fotos, bio, paleta medida do Instagram/Google Maps).

2. **Criação**
   - Copy com dados reais (sem preços, depoimentos ou serviços inventados).
   - Layout responsivo mobile-first (320/360/390/1440px).
   - Seções: hero, destaques do Instagram, galeria real, serviços confirmados, prova social, FAQ, contato.
   - Acessibilidade AA (contraste ≥ 7:1 em texto principal; acento decorativo < 4,5:1).

3. **Desenvolvimento**
   - Next.js + Tailwind, componentes reutilizáveis por nicho.
   - CTAs funcionando: WhatsApp (wa.me), ligação (tel:), Google Maps, Instagram oficial.
   - SEO básico (título, meta, `lang="pt-BR"`, Open Graph) e performance.

4. **Publicação**
   - Registro/apontamento do domínio, hospedagem, SSL, deploy.
   - QA técnico/visual: lint, build, 0 imagens quebradas, 0 overflow, axe-core 0 violações.

## 2) O que entra na mensalidade (suporte)

- Hospedagem, SSL, backups e monitoramento.
- **Até 3 alterações simples por mês**, sendo "simples":
  - trocar foto;
  - alterar texto;
  - atualizar preço de serviço prestado pelo cliente;
  - mudar horário;
  - trocar número de WhatsApp ou link.
- Cada alteração até ~15 min de execução.
- SLA: resposta em até 24h úteis; execução em até 72h úteis (alterações simples).

## 3) O que não está incluso

- Novas páginas ou seções complexas
- Blog, CRM, automações, integrações externas
- Tráfego pago / gestão de anúncios
- Criação de fotos, vídeos ou identidade visual nova
- Sistemas de agendamento, pagamento ou reservas
- Suporte fora do horário comercial

## 4) Regras do domínio

- **1 domínio por cliente**, incluso no pacote (`.com.br` ou `.com`).
- **Renovação anual** gerenciada pela Leadpages, automática, com aviso ao cliente 45 dias antes e alerta interno 60 dias antes.
- **Teto incluso:** até **R$ 80/ano**. Domínio premium acima disso: diferença cobrada à parte.
- **Titularidade:** no **nome do cliente** (CPF/CNPJ), com a Leadpages como contato técnico/administrativo (o domínio é do cliente; o gerenciamento fica com a Leadpages).
- **Cliente que já tem domínio:** mantém o preço do pacote; só é feita a apontagem de DNS.
- **Cancelamento:** domínio transferido ao cliente sem custo.

## 5) Fidelidade, cancelamento e pagamentos

- **Fidelidade mínima de 6 meses.**
- Em cancelamento antes de 12 meses, cobra-se o **saldo do domínio já pago** (custo, não multa).
- Aviso prévio de cancelamento: 30 dias.
- Atraso de mensalidade > 30 dias: notificação formal; renovação do domínio garantida somente com pagamento em dia.
- Reajuste anual (IPCA ou IGPM).

## 6) Custos diretos (referência para margem)

| Item | Custo aproximado |
|---|---|
| Domínio `.com.br` | ~R$ 40–60/ano (Registro.br) |
| Domínio `.com` | ~R$ 60–80/ano |
| Hospedagem (Cloudflare Pages/Render, sites estáticos) | ~R$ 0 |
| Suporte | ~1h/mês por cliente (com limite de 3 alterações) |

Reserva sugerida por cliente: ~R$ 7/mês de domínio (R$ 80/ano) + hospedagem ≈ **R$ 7–10/mês** de custo direto.

## 7) Comparativo de margem

| Cenário (receita R$ 100/mês) | Custo/mês | Margem/mês |
|---|---|---|
| 4 clientes | ~R$ 40 | ~R$ 360 |
| 10 clientes | ~R$ 90 | ~R$ 910 |
| 20 clientes | ~R$ 180 | ~R$ 1.820 |

## 8) Hospedagem (opcional — VPS multi-cliente)

Quando houver volume (~8–10+ clientes) ou necessidade de backend, é possível hospedar todos em **1 VPS + Docker + proxy reverso (Caddy/Traefik)**:

- Cada domínio aponta para o mesmo IP do VPS; SSL automático via Let's Encrypt.
- Sites estáticos servidos por um único Caddy (`sites/<slug>/`), ou 1 container `nginx:alpine` por cliente.
- Custo fixo: ~R$ 25–60/mês para dezenas de sites.
- Migrar é simples: trocar o DNS para o IP novo.

## 9) Pontos de atenção comercial

- Não prometer resultados ("aumento de X% em vendas").
- Não enviar preço no primeiro contato (ver `CONTATO-SUAVE.md`).
- Demo usa fotos públicas do Instagram → confirmar autorização de uso antes de publicar/expor.
- Contrato deve conter: escopo, limite de alterações, SLA, domínio, cancelamento, LGPD e reajuste.
