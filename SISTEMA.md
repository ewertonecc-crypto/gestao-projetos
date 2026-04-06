# dev/sistema — Pessoa 2

## Responsabilidades
- Telas no Lovable conectadas ao Supabase via Cursor
- Completar as páginas stub: Kanban, Gantt, Agenda, MapaEstrategico, ClientesExternos
- Modais de cadastro (modal-projeto, modal-atividade, etc.)
- Dashboard executivo e operacional
- Portal do cliente (acesso por token, aceite/rejeição)
- Notificações em tempo real (Supabase Realtime)

## Arquitetura
- Cada página lê dados via hooks em src/hooks/
- hooks usam @tanstack/react-query + supabase client
- Não criar queries diretas nas páginas — usar ou criar hooks
- Nomear componentes exatamente como os campos do Supabase (convenção central)

## Páginas para completar
- [ ] Kanban     → v_kanban (status como colunas, drag & drop)
- [ ] Gantt      → v_gantt (barras horizontais, dependências)
- [ ] Agenda     → v_agenda (calendário mensal/semanal/diário)
- [ ] MapaEstrategico → v_mapa_estrategico (árvore PORT→PROG→PROJ)
- [ ] ClientesExternos → token de acesso, aceite/rejeição
- [ ] Modais     → modal-projeto, modal-atividade, modal-risco, etc.

## Branches de origem
Base: main (commit f68bc67)
