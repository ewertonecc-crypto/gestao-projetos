# dev/site — Pessoa 3

## Responsabilidades
- Landing page institucional (Lovable ou Webflow)
- Página de preços (planos Starter/Pro/Enterprise)
- Fluxo de cadastro → pagamento → onboarding
- Integração Stripe ou Pagar.me
- Emails transacionais (Resend ou SendGrid)
- SEO: meta tags, sitemap.xml, robots.txt
- Analytics: Google Analytics 4 + Hotjar
- Termos de Uso e Política de Privacidade (LGPD)
- Help center básico

## Fluxo crítico
1. Visitante → Landing page
2. Clica em "Começar grátis" → Página de planos
3. Seleciona plano → Checkout (Stripe)
4. Pagamento confirmado → Webhook cria tenant no Supabase
5. Redirect para sistema com tenant_id novo
6. Email de boas-vindas disparado

## Conexão com Supabase
- Criar tenant via Edge Function (não direto pelo anon key)
- Edge Function: POST /functions/v1/criar-tenant
- Webhook Stripe: POST /functions/v1/stripe-webhook

## Go live: Dia 15 (semana 3)
