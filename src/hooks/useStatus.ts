import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useStatus(tenantId: string | undefined, modulo?: string) {
  return useQuery({
    queryKey: ["status", tenantId, modulo],
    queryFn: async () => {
      let q = supabase
        .from("status")
        .select("id, nome, cor, ordem, modulo, is_final, is_inicial")
        .eq("tenant_id", tenantId!)
        .eq("is_ativo", true)
        .order("ordem");
      if (modulo) q = q.eq("modulo", modulo);
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
    enabled: !!tenantId,
    staleTime: 1000 * 60 * 10,
  });
}

export function usePrioridades(tenantId: string | undefined) {
  return useQuery({
    queryKey: ["prioridades", tenantId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("prioridades")
        .select("id, nome, cor, ordem")
        .eq("tenant_id", tenantId!)
        .eq("is_ativo", true)
        .order("ordem");
      if (error) throw error;
      return data;
    },
    enabled: !!tenantId,
    staleTime: 1000 * 60 * 10,
  });
}

export function useCategoriasAtividade(tenantId: string | undefined) {
  return useQuery({
    queryKey: ["categorias_atividade", tenantId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categorias_atividade")
        .select("id, nome, cor")
        .eq("tenant_id", tenantId!)
        .eq("is_ativo", true)
        .order("nome");
      if (error) throw error;
      return data;
    },
    enabled: !!tenantId,
    staleTime: 1000 * 60 * 10,
  });
}
