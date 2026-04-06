import { useTenant } from "@/hooks/useTenant";
import { useMarcos } from "@/hooks/useMarcos";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { cn, fmtDate, dateColor } from "@/lib/utils";

const statusMap: Record<string, string> = {
  atingido: "badge-concluido", pendente: "badge-rascunho",
  "em andamento": "badge-execucao", atrasado: "badge-cancelado",
};

export default function Marcos() {
  const { data: tenant } = useTenant();
  const { data: marcos = [], isLoading } = useMarcos(tenant?.id);
  return (
    <div className="flex flex-col flex-1">
      <PageHeader title="Marcos" subtitle={`${marcos.length} marco(s) cadastrados`}
        actions={<Button size="sm">+ Novo Marco</Button>} />
      <div className="p-7">
        {isLoading ? <div className="text-[12px] font-mono text-[var(--text-muted)]">Carregando...</div>
        : marcos.length === 0 ? <EmptyState icon="⊕" title="Nenhum marco cadastrado" description="Marcos são milestones dos projetos, programas e portfólios." actionLabel="+ Novo Marco" />
        : (
          <div className="bg-[#141424] border border-white/[0.08] rounded-2xl overflow-hidden">
            <table className="w-full border-collapse">
              <thead><tr>{["Marco","Vínculo","Data Prevista","Data Real","Status","Crítico"].map(h => (
                <th key={h} className="px-5 py-2.5 text-left text-[10px] font-mono uppercase tracking-[0.1em] text-[var(--text-muted)] border-b border-white/[0.04]">{h}</th>
              ))}</tr></thead>
              <tbody>
                {marcos.map(m => {
                  const vinculo = (m.projeto as any)?.codigo ?? (m.programa as any)?.codigo ?? (m.portfolio as any)?.codigo ?? "—";
                  const sCls = statusMap[(m.status ?? "pendente").toLowerCase()] ?? "badge-rascunho";
                  const sLabel = m.status ? m.status.charAt(0).toUpperCase() + m.status.slice(1) : "Pendente";
                  return (
                    <tr key={m.id} className="border-b border-white/[0.04] last:border-0 hover:bg-indigo-500/[0.04] cursor-pointer">
                      <td className="px-5 py-3 text-[13px] font-medium text-[var(--text-primary)]">{m.nome}</td>
                      <td className="px-5 py-3 font-mono text-[11px] text-[var(--text-muted)]">{vinculo}</td>
                      <td className={cn("px-5 py-3 font-mono text-[11px]", dateColor(m.data_prevista))}>{fmtDate(m.data_prevista)}</td>
                      <td className="px-5 py-3 font-mono text-[11px]" style={{ color: m.data_real ? "#10B981" : "var(--text-muted)" }}>{m.data_real ? fmtDate(m.data_real) : "—"}</td>
                      <td className="px-5 py-3"><span className={cn("inline-flex items-center gap-1.5 text-[10.5px] font-mono px-2 py-0.5 rounded-full", sCls)}><span className="w-[5px] h-[5px] rounded-full bg-current" />{sLabel}</span></td>
                      <td className="px-5 py-3 text-center">{m.is_critico ? <span className="text-rose-400 text-[11px] font-mono">CRÍTICO</span> : <span className="text-[var(--text-dim)]">—</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
