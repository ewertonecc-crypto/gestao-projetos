import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useAuditLog(tenantId: string | undefined, limit = 30) {
  return useQuery({
    queryKey: ["audit_log", tenantId, limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("audit_log")
        .select(`
          id, acao, modulo, registro_nome, campos_alterados, ip_address, criado_em,
          usuario:usuario_id(id, nome)
        `)
        .eq("tenant_id", tenantId!)
        .order("criado_em", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return data;
    },
    enabled: !!tenantId,
    refetchInterval: 30_000, // refresh a cada 30s
  });
}
