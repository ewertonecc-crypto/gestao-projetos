# dev/banco — Pessoa 1

## Responsabilidades
- Migrations adicionais (views v2.0, campos novos)
- RLS policies
- Seeds complementares
- Triggers de auditoria e progresso
- Views: v_agenda, v_gantt, v_kanban, v_mapa_estrategico, v_carga_recurso
- Supabase Edge Functions (se necessário)

## Status do banco
- Supabase project: emdveuuzzauxxenvbvyv (sa-east-1)
- 10 migrations aplicadas ✅
- 25 tabelas + RLS ativa em todas ✅
- Seeds: status(29), prioridades(4), papeis(7), categorias(6), tipos_recurso(4) ✅

## Próximas migrations pendentes
- [ ] 011_views_grupo6 → v_agenda, v_gantt, v_kanban, v_mapa_estrategico
- [ ] 012_storage_buckets → anexos, avatares, logos
- [ ] 013_email_templates → convite, aceite, rejeicao
