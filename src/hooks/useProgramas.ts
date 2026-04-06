import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { toast } from "sonner";

type ProgramaInsert = Database["public"]["Tables"]["programas"]["Insert"];

export function useProgramas(tenantId: string | undefined, portfolioId?: string) {
  return useQuery({
    queryKey: ["programas", tenantId, portfolioId],
    queryFn: async () => {
      let q = supabase
        .from("programas")
        .select(`
          id, codigo, nome, objetivo, data_fim_prevista,
          status:status_id(id, nome, cor),
          prioridade:prioridade_id(id, nome, cor),
          gestor:gestor_id(id, nome),
          portfolio:portfolio_id(id, nome, codigo)
        `)
        .eq("tenant_id", tenantId!)
        .order("criado_em");
      if (portfolioId) q = q.eq("portfolio_id", portfolioId);
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
    enabled: !!tenantId,
  });
}

export function useCreatePrograma() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: ProgramaInsert) => {
      const { data, error } = await supabase.from("programas").insert(payload).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["programas"] });
      toast.success("Programa criado com sucesso!");
    },
    onError: (e: Error) => toast.error("Erro ao criar programa: " + e.message),
  });
}
