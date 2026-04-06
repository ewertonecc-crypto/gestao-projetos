export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      tenants: {
        Row: { id: string; nome: string; slug: string | null; plano: string | null; status: string | null; trial_ate: string | null; criado_em: string | null; atualizado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["tenants"]["Row"], "id" | "criado_em" | "atualizado_em">;
        Update: Partial<Database["public"]["Tables"]["tenants"]["Insert"]>;
      };
      configuracoes_tenant: {
        Row: { id: string; tenant_id: string; logo_url: string | null; cor_primaria: string | null; nome_sistema: string | null; exigir_aprovacao_interna: boolean | null; dias_aviso_prazo: number | null; permitir_cliente_comentar: boolean | null; modulo_riscos: boolean | null; modulo_recursos: boolean | null; modulo_financeiro: boolean | null; modulo_calendario: boolean | null; modulo_agenda: boolean | null; modulo_gantt: boolean | null; modulo_kanban: boolean | null; modulo_mapa_estrategico: boolean | null; prefixo_portfolio: string | null; prefixo_programa: string | null; prefixo_projeto: string | null; prefixo_atividade: string | null; atualizado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["configuracoes_tenant"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["configuracoes_tenant"]["Insert"]>;
      };
      status: {
        Row: { id: string; tenant_id: string; modulo: string; nome: string; descricao: string | null; cor: string | null; icone: string | null; ordem: number; fase: string | null; is_inicial: boolean | null; is_final: boolean | null; is_ativo: boolean | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["status"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["status"]["Insert"]>;
      };
      prioridades: {
        Row: { id: string; tenant_id: string; nome: string; cor: string | null; ordem: number; is_ativo: boolean | null };
        Insert: Omit<Database["public"]["Tables"]["prioridades"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["prioridades"]["Insert"]>;
      };
      papeis: {
        Row: { id: string; tenant_id: string | null; nome: string; descricao: string | null; nivel: number; permissoes: Json | null; is_sistema: boolean | null; is_ativo: boolean | null };
        Insert: Omit<Database["public"]["Tables"]["papeis"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["papeis"]["Insert"]>;
      };
      tipos_cadastro: {
        Row: { id: string; tenant_id: string; modulo: string; nome: string; descricao: string | null; is_ativo: boolean | null };
        Insert: Omit<Database["public"]["Tables"]["tipos_cadastro"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["tipos_cadastro"]["Insert"]>;
      };
      categorias_atividade: {
        Row: { id: string; tenant_id: string; nome: string; cor: string | null; is_ativo: boolean | null };
        Insert: Omit<Database["public"]["Tables"]["categorias_atividade"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["categorias_atividade"]["Insert"]>;
      };
      tipos_recurso: {
        Row: { id: string; tenant_id: string; nome: string; descricao: string | null; is_ativo: boolean | null };
        Insert: Omit<Database["public"]["Tables"]["tipos_recurso"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["tipos_recurso"]["Insert"]>;
      };
      usuarios: {
        Row: { id: string; tenant_id: string; nome: string; email: string; telefone: string | null; cargo: string | null; departamento: string | null; avatar_url: string | null; papel_global: string; is_ativo: boolean | null; convidado_por: string | null; convidado_em: string | null; ultimo_acesso: string | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["usuarios"]["Row"], "criado_em">;
        Update: Partial<Database["public"]["Tables"]["usuarios"]["Insert"]>;
      };
      clientes_externos: {
        Row: { id: string; tenant_id: string; nome: string; email: string; empresa: string | null; telefone: string | null; token_portal: string | null; token_expira_em: string | null; projetos_ids: string[] | null; is_ativo: boolean | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["clientes_externos"]["Row"], "id" | "criado_em" | "token_portal">;
        Update: Partial<Database["public"]["Tables"]["clientes_externos"]["Insert"]>;
      };
      recursos: {
        Row: { id: string; tenant_id: string; tipo_recurso_id: string | null; usuario_id: string | null; nome: string; descricao: string | null; capacidade_horas_semana: number | null; custo_hora: number | null; moeda: string | null; disponivel_de: string | null; disponivel_ate: string | null; status_id: string | null; tags: string[] | null; observacoes: string | null; is_ativo: boolean | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["recursos"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["recursos"]["Insert"]>;
      };
      alocacoes_recurso: {
        Row: { id: string; tenant_id: string; recurso_id: string; projeto_id: string; atividade_id: string | null; data_inicio: string; data_fim: string | null; horas_alocadas_semana: number | null; percentual_alocacao: number | null; custo_estimado: number | null; custo_realizado: number | null; alocado_por: string | null; aprovado_por: string | null; status: string | null; observacoes: string | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["alocacoes_recurso"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["alocacoes_recurso"]["Insert"]>;
      };
      portfolios: {
        Row: { id: string; tenant_id: string; tipo_id: string | null; status_id: string | null; prioridade_id: string | null; codigo: string | null; nome: string; objetivo: string; justificativa: string; descricao: string | null; patrocinador_id: string | null; gestor_id: string | null; orcamento_previsto: number | null; custo_realizado: number | null; data_inicio_prevista: string | null; data_fim_prevista: string | null; data_inicio_real: string | null; data_fim_real: string | null; resultado_final: string | null; licoes_aprendidas: string | null; aceite_em: string | null; aceite_por: string | null; cor_mapa: string | null; anexos: string[] | null; observacoes: string | null; criado_por: string | null; criado_em: string | null; atualizado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["portfolios"]["Row"], "id" | "criado_em" | "atualizado_em">;
        Update: Partial<Database["public"]["Tables"]["portfolios"]["Insert"]>;
      };
      programas: {
        Row: { id: string; tenant_id: string; portfolio_id: string; tipo_id: string | null; status_id: string | null; prioridade_id: string | null; codigo: string | null; nome: string; objetivo: string; justificativa: string; escopo: string | null; patrocinador_id: string | null; gestor_id: string | null; orcamento_previsto: number | null; custo_realizado: number | null; data_inicio_prevista: string | null; data_fim_prevista: string | null; data_inicio_real: string | null; data_fim_real: string | null; resultado_final: string | null; licoes_aprendidas: string | null; aceite_em: string | null; aceite_por: string | null; cor_mapa: string | null; anexos: string[] | null; observacoes: string | null; criado_por: string | null; criado_em: string | null; atualizado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["programas"]["Row"], "id" | "criado_em" | "atualizado_em">;
        Update: Partial<Database["public"]["Tables"]["programas"]["Insert"]>;
      };
      projetos: {
        Row: { id: string; tenant_id: string; programa_id: string; tipo_id: string | null; status_id: string | null; prioridade_id: string | null; codigo: string | null; nome: string; objetivo: string; justificativa: string; escopo: string; fora_do_escopo: string | null; criterios_sucesso: string | null; restricoes: string | null; premissas: string | null; patrocinador_id: string | null; gerente_projeto_id: string | null; responsavel_tecnico_id: string | null; orcamento_previsto: number | null; custo_estimado_recursos: number | null; custo_realizado: number | null; data_inicio_prevista: string | null; data_fim_prevista: string | null; data_inicio_real: string | null; data_fim_real: string | null; progresso_percentual: number | null; resultado_final: string | null; licoes_aprendidas: string | null; avaliacao_equipe: string | null; aceite_em: string | null; aceite_por: string | null; cor_mapa: string | null; icone_mapa: string | null; posicao_x: number | null; posicao_y: number | null; reticencias_mapa: string | null; anexos: string[] | null; observacoes: string | null; criado_por: string | null; criado_em: string | null; atualizado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["projetos"]["Row"], "id" | "criado_em" | "atualizado_em">;
        Update: Partial<Database["public"]["Tables"]["projetos"]["Insert"]>;
      };
      atividades: {
        Row: { id: string; tenant_id: string; projeto_id: string; categoria_id: string | null; status_id: string | null; prioridade_id: string | null; codigo: string | null; nome: string; descricao: string; criterio_aceitacao: string; responsavel_id: string | null; revisor_interno_id: string | null; data_inicio_prevista: string | null; data_fim_prevista: string; data_inicio_real: string | null; data_fim_real: string | null; estimativa_horas: number | null; horas_realizadas: number | null; custo_estimado: number | null; custo_realizado: number | null; percentual_concluido: number | null; depende_de_ids: string[] | null; coluna_kanban_ordem: number | null; kanban_cor_etiqueta: string | null; is_evento_agenda: boolean | null; hora_inicio: string | null; hora_fim: string | null; recorrencia: string | null; recorrencia_ate: string | null; status_aceite: string | null; iteracao: number | null; enviada_ao_cliente_em: string | null; aceita_em: string | null; aceita_por: string | null; motivo_rejeicao: string | null; evidencias: string[] | null; anexos: string[] | null; observacoes: string | null; criado_por: string | null; criado_em: string | null; atualizado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["atividades"]["Row"], "id" | "criado_em" | "atualizado_em">;
        Update: Partial<Database["public"]["Tables"]["atividades"]["Insert"]>;
      };
      marcos: {
        Row: { id: string; tenant_id: string; portfolio_id: string | null; programa_id: string | null; projeto_id: string | null; nome: string; descricao: string | null; data_prevista: string; data_real: string | null; hora_inicio: string | null; is_critico: boolean | null; cor: string | null; status: string | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["marcos"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["marcos"]["Insert"]>;
      };
      riscos: {
        Row: { id: string; tenant_id: string; projeto_id: string; descricao: string; causa: string | null; consequencia: string | null; probabilidade: string | null; impacto: string | null; nivel_risco: string | null; estrategia: string | null; plano_resposta: string | null; responsavel_id: string | null; status: string | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["riscos"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["riscos"]["Insert"]>;
      };
      mudancas_escopo: {
        Row: { id: string; tenant_id: string; projeto_id: string; descricao: string; justificativa: string; impacto_prazo: number | null; impacto_custo: number | null; solicitado_por: string | null; aprovado_por: string | null; status: string | null; data_solicitacao: string | null; data_aprovacao: string | null };
        Insert: Omit<Database["public"]["Tables"]["mudancas_escopo"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["mudancas_escopo"]["Insert"]>;
      };
      stakeholders: {
        Row: { id: string; tenant_id: string; portfolio_id: string | null; programa_id: string | null; projeto_id: string | null; usuario_id: string | null; cliente_externo_id: string | null; nome_avulso: string | null; email_avulso: string | null; papel_descricao: string | null; interesse: string | null; influencia: string | null; observacoes: string | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["stakeholders"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["stakeholders"]["Insert"]>;
      };
      licoes_aprendidas: {
        Row: { id: string; tenant_id: string; portfolio_id: string | null; programa_id: string | null; projeto_id: string | null; categoria: string | null; descricao: string; impacto: string | null; recomendacao: string; registrado_por: string | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["licoes_aprendidas"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["licoes_aprendidas"]["Insert"]>;
      };
      comentarios: {
        Row: { id: string; tenant_id: string; entidade_tipo: string; entidade_id: string; autor_id: string; texto: string; resposta_de_id: string | null; criado_em: string | null; editado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["comentarios"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["comentarios"]["Insert"]>;
      };
      eventos_agenda: {
        Row: { id: string; tenant_id: string; portfolio_id: string | null; programa_id: string | null; projeto_id: string | null; titulo: string; descricao: string | null; tipo: string | null; data_inicio: string; hora_inicio: string | null; data_fim: string | null; hora_fim: string | null; dia_inteiro: boolean | null; recorrencia: string | null; recorrencia_ate: string | null; responsavel_id: string | null; participantes: string[] | null; local: string | null; link_reuniao: string | null; cor: string | null; lembrete_min: number | null; criado_por: string | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["eventos_agenda"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["eventos_agenda"]["Insert"]>;
      };
      usuario_projeto_papel: {
        Row: { id: string; tenant_id: string; usuario_id: string; papel_id: string; portfolio_id: string | null; programa_id: string | null; projeto_id: string | null; atribuido_por: string | null; atribuido_em: string | null; valido_ate: string | null; is_ativo: boolean | null };
        Insert: Omit<Database["public"]["Tables"]["usuario_projeto_papel"]["Row"], "id" | "atribuido_em">;
        Update: Partial<Database["public"]["Tables"]["usuario_projeto_papel"]["Insert"]>;
      };
      notificacoes: {
        Row: { id: string; tenant_id: string; usuario_id: string | null; cliente_id: string | null; tipo: string; titulo: string; mensagem: string | null; link: string | null; entidade_tipo: string | null; entidade_id: string | null; lida: boolean | null; lida_em: string | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["notificacoes"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["notificacoes"]["Insert"]>;
      };
      audit_log: {
        Row: { id: string; tenant_id: string | null; usuario_id: string | null; acao: string; modulo: string; registro_id: string | null; registro_nome: string | null; dados_antes: Json | null; dados_depois: Json | null; campos_alterados: string[] | null; ip_address: string | null; user_agent: string | null; criado_em: string | null };
        Insert: Omit<Database["public"]["Tables"]["audit_log"]["Row"], "id" | "criado_em">;
        Update: Partial<Database["public"]["Tables"]["audit_log"]["Insert"]>;
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

// Convenience row types
export type Tenant = Database["public"]["Tables"]["tenants"]["Row"];
export type Portfolio = Database["public"]["Tables"]["portfolios"]["Row"];
export type Programa = Database["public"]["Tables"]["programas"]["Row"];
export type Projeto = Database["public"]["Tables"]["projetos"]["Row"];
export type Atividade = Database["public"]["Tables"]["atividades"]["Row"];
export type Marco = Database["public"]["Tables"]["marcos"]["Row"];
export type Risco = Database["public"]["Tables"]["riscos"]["Row"];
export type Recurso = Database["public"]["Tables"]["recursos"]["Row"];
export type AlocacaoRecurso = Database["public"]["Tables"]["alocacoes_recurso"]["Row"];
export type Usuario = Database["public"]["Tables"]["usuarios"]["Row"];
export type ClienteExterno = Database["public"]["Tables"]["clientes_externos"]["Row"];
export type Status = Database["public"]["Tables"]["status"]["Row"];
export type Prioridade = Database["public"]["Tables"]["prioridades"]["Row"];
export type Papel = Database["public"]["Tables"]["papeis"]["Row"];
export type CategoriaAtividade = Database["public"]["Tables"]["categorias_atividade"]["Row"];
export type TipoRecurso = Database["public"]["Tables"]["tipos_recurso"]["Row"];
export type EventoAgenda = Database["public"]["Tables"]["eventos_agenda"]["Row"];
export type AuditLog = Database["public"]["Tables"]["audit_log"]["Row"];
export type Notificacao = Database["public"]["Tables"]["notificacoes"]["Row"];
export type ConfiguracoesTenant = Database["public"]["Tables"]["configuracoes_tenant"]["Row"];
