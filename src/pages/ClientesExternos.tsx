import { useTenant } from "@/hooks/useTenant";
 from "@/hooks/";}

export default function ClientesExternos() {
  const { data: tenant } = useTenant();

  return (
    <div className="flex flex-col flex-1">
      <div className="px-7 pt-6 pb-5 border-b border-white/[0.04] flex-shrink-0">
        <h1 className="font-display font-bold text-[22px] tracking-tight text-[var(--text-primary)]">Clientes Externos</h1>
        <p className="text-[12px] text-[var(--text-muted)] font-mono mt-0.5">Portal de aceite</p>
      </div>
      <div className="p-7">
        <div className="border border-dashed border-white/[0.12] rounded-2xl p-12 text-center">
          <div className="font-display font-bold text-[15px] text-[var(--text-primary)] mb-2">Clientes Externos</div>
          <div className="text-[12.5px] text-[var(--text-muted)]">
            Conectado ao tenant: {tenant?.id ?? "carregando..."}
          </div>
          <div className="text-[11px] font-mono text-[var(--text-muted)] mt-2">
            Pessoa 2 implementa esta tela no branch dev/sistema
          </div>
        </div>
      </div>
    </div>
  );
}
