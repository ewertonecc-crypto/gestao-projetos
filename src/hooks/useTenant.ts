import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useTenant() {
  return useQuery({
    queryKey: ["tenant"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("tenants")
        .select("id, nome, slug, plano, status")
        .limit(1)
        .single();
      if (error) throw error;
      return data;
    },
    staleTime: Infinity,
  });
}

export function useTenantConfig(tenantId: string | undefined) {
  return useQuery({
    queryKey: ["configuracoes_tenant", tenantId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("configuracoes_tenant")
        .select("*")
        .eq("tenant_id", tenantId!)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!tenantId,
  });
}
