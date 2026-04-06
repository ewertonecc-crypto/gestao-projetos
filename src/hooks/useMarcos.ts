import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { toast } from "sonner";

type MarcoInsert = Database["public"]["Tables"]["marcos"]["Insert"];

export function useMarcos(tenantId: string | undefined) {
  return useQuery({
    queryKey: ["marcos", tenantId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("marcos")
        .select(`
          id, nome, data_prevista, data_real, status, is_critico, cor,
          projeto:projeto_id(id, nome, codigo),
          programa:programa_id(id, nome, codigo),
          portfolio:portfolio_id(id, nome, codigo)
        `)
        .eq("tenant_id", tenantId!)
        .order("data_prevista");
      if (error) throw error;
      return data;
    },
    enabled: !!tenantId,
  });
}

export function useCreateMarco() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: MarcoInsert) => {
      const { data, error } = await supabase.from("marcos").insert(payload).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["marcos"] });
      toast.success("Marco criado!");
    },
    onError: (e: Error) => toast.error("Erro: " + e.message),
  });
}
