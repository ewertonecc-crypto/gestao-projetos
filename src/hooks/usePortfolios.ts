import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { toast } from "sonner";

type PortfolioInsert = Database["public"]["Tables"]["portfolios"]["Insert"];

export function usePortfolios(tenantId: string | undefined) {
  return useQuery({
    queryKey: ["portfolios", tenantId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("portfolios")
        .select(`
          id, codigo, nome, objetivo, progresso_percentual:orcamento_previsto,
          data_inicio_prevista, data_fim_prevista, cor_mapa,
          status:status_id(id, nome, cor),
          prioridade:prioridade_id(id, nome, cor),
          gestor:gestor_id(id, nome)
        `)
        .eq("tenant_id", tenantId!)
        .order("criado_em");
      if (error) throw error;
      return data;
    },
    enabled: !!tenantId,
  });
}

export function useCreatePortfolio() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: PortfolioInsert) => {
      const { data, error } = await supabase.from("portfolios").insert(payload).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["portfolios"] });
      toast.success("Portfólio criado com sucesso!");
    },
    onError: (e: Error) => toast.error("Erro ao criar portfólio: " + e.message),
  });
}

export function useUpdatePortfolio() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<PortfolioInsert> & { id: string }) => {
      const { data, error } = await supabase.from("portfolios").update(payload).eq("id", id).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["portfolios"] });
      toast.success("Portfólio atualizado!");
    },
    onError: (e: Error) => toast.error("Erro ao atualizar: " + e.message),
  });
}
