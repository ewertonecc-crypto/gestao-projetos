import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { toast } from "sonner";

type RecursoInsert = Database["public"]["Tables"]["recursos"]["Insert"];

export function useRecursos(tenantId: string | undefined) {
  return useQuery({
    queryKey: ["recursos", tenantId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("recursos")
        .select(`
          id, nome, capacidade_horas_semana, custo_hora, moeda, is_ativo,
          tipo:tipo_recurso_id(id, nome),
          usuario:usuario_id(id, nome)
        `)
        .eq("tenant_id", tenantId!)
        .order("nome");
      if (error) throw error;

      // busca alocações ativas para calcular carga
      const ids = (data ?? []).map((r) => r.id);
      if (ids.length === 0) return data ?? [];

      const { data: alocs } = await supabase
        .from("alocacoes_recurso")
        .select("recurso_id, horas_alocadas_semana")
        .in("recurso_id", ids)
        .eq("status", "ativa");

      const horasMap: Record<string, number> = {};
      (alocs ?? []).forEach((a) => {
        horasMap[a.recurso_id] = (horasMap[a.recurso_id] ?? 0) + (a.horas_alocadas_semana ?? 0);
      });

      return (data ?? []).map((r) => ({
        ...r,
        horas_alocadas: horasMap[r.id] ?? 0,
      }));
    },
    enabled: !!tenantId,
  });
}

export function useCreateRecurso() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: RecursoInsert) => {
      const { data, error } = await supabase.from("recursos").insert(payload).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["recursos"] });
      toast.success("Recurso cadastrado!");
    },
    onError: (e: Error) => toast.error("Erro: " + e.message),
  });
}
