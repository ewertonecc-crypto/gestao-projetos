import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { toast } from "sonner";

type RiscoInsert = Database["public"]["Tables"]["riscos"]["Insert"];

export function useRiscos(tenantId: string | undefined, projetoId?: string) {
  return useQuery({
    queryKey: ["riscos", tenantId, projetoId],
    queryFn: async () => {
      let q = supabase
        .from("riscos")
        .select(`
          id, descricao, causa, consequencia, probabilidade, impacto,
          nivel_risco, estrategia, plano_resposta, status,
          projeto:projeto_id(id, nome, codigo),
          responsavel:responsavel_id(id, nome)
        `)
        .eq("tenant_id", tenantId!)
        .order("criado_em", { ascending: false });
      if (projetoId) q = q.eq("projeto_id", projetoId);
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
    enabled: !!tenantId,
  });
}

export function useCreateRisco() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: RiscoInsert) => {
      const { data, error } = await supabase.from("riscos").insert(payload).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["riscos"] });
      toast.success("Risco registrado!");
    },
    onError: (e: Error) => toast.error("Erro: " + e.message),
  });
}
