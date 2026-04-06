import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { toast } from "sonner";

type ProjetoInsert = Database["public"]["Tables"]["projetos"]["Insert"];

export function useProjetos(tenantId: string | undefined, programaId?: string) {
  return useQuery({
    queryKey: ["projetos", tenantId, programaId],
    queryFn: async () => {
      let q = supabase
        .from("projetos")
        .select(`
          id, codigo, nome, objetivo, progresso_percentual,
          data_inicio_prevista, data_fim_prevista,
          status:status_id(id, nome, cor),
          prioridade:prioridade_id(id, nome, cor),
          gerente:gerente_projeto_id(id, nome),
          programa:programa_id(id, nome, codigo)
        `)
        .eq("tenant_id", tenantId!)
        .order("criado_em");
      if (programaId) q = q.eq("programa_id", programaId);
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
    enabled: !!tenantId,
  });
}

export function useProjetoById(id: string | undefined) {
  return useQuery({
    queryKey: ["projetos", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projetos")
        .select("*")
        .eq("id", id!)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateProjeto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: ProjetoInsert) => {
      const { data, error } = await supabase.from("projetos").insert(payload).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projetos"] });
      toast.success("Projeto criado com sucesso!");
    },
    onError: (e: Error) => toast.error("Erro ao criar projeto: " + e.message),
  });
}

export function useUpdateProjeto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<ProjetoInsert> & { id: string }) => {
      const { data, error } = await supabase.from("projetos").update(payload).eq("id", id).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projetos"] });
      toast.success("Projeto atualizado!");
    },
    onError: (e: Error) => toast.error("Erro: " + e.message),
  });
}
