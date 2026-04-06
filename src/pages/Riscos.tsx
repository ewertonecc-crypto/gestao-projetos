import { useTenant } from "@/hooks/useTenant";
import { useRiscos } from "@/hooks/useRiscos";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";

const nivelMap: Record<string, { cls: string; label: string }> = {
  crítico: { cls: "bg-rose-500/20 text-rose-300 border border-rose-500/35", label: "CRÍTICO" },
  critico: { cls: "bg-rose-500/20 text-rose-300 border border-rose-500/35", label: "CRÍTICO" },
  alto: { cls: "bg-amber-500/12 text-amber-400 border border-amber-500/25", label: "ALTO" },
  médio: { cls: "bg-indigo-500/12 text-indigo-400 border border-indigo-500/25", label: "MÉDIO" },
  medio: { cls: "bg-indigo-500/12 text-indigo-400 border border-indigo-500/25", label: "MÉDIO" },
  baixo: { cls: "bg-emerald-500/12 text-emerald-400 border border-emerald-500/25", label: "BAIXO" },
};

export default function Riscos() {
  const { data: tenant } = useTenant();
  const { data: riscos = [], isLoading } = useRiscos(tenant?.id);
  const criticos = riscos.filter(r => (r.nivel_risco ?? r.impacto ?? "").toLowerCase().includes("crít") || (r.nivel_risco ?? r.impacto ?? "").toLowerCase().includes("crit")).length;

  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        title="Riscos"
        subtitle={`${riscos.length} risco(s) · ${criticos} crítico(s)`}
        actions={<Button size="sm">+ Registrar Risco</Button>}
      />
      <div className="p-7">
        {isLoading ? (
          <div className="text-[12px] font-mono text-[var(--text-muted)]">Carregando...</div>
        ) : riscos.length === 0 ? (
          <EmptyState icon="△" title="Nenhum risco registrado" description="Identifique e documente os riscos dos projetos para manter controle preventivo." actionLabel="+ Registrar Risco" />
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-3">
            {riscos.map(r => {
              const nivel = (r.nivel_risco ?? r.impacto ?? "médio").toLowerCase();
              const nivelInfo = nivelMap[nivel] ?? nivelMap["médio"];
              return (
                <div key={r.id} className="bg-[#141424] border border-white/[0.08] rounded-2xl p-4 hover:border-indigo-500/30 transition-all cursor-pointer">
                  <div className="flex items-start justify-between mb-2.5 gap-2">
                    <span className="text-[13px] font-medium text-[var(--text-primary)] flex-1 leading-snug">{r.descricao}</span>
                    <span className={cn("text-[9.5px] font-mono font-bold px-2 py-0.5 rounded flex-shrink-0", nivelInfo.cls)}>{nivelInfo.label}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {r.estrategia && <span className="text-[10px] font-mono bg-[#1A1A2E] border border-white/[0.08] text-[var(--text-muted)] px-2 py-0.5 rounded">{r.estrategia}</span>}
                    {r.probabilidade && <span className="text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded">Prob: {r.probabilidade}</span>}
                    {r.impacto && <span className="text-[10px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded">Imp: {r.impacto}</span>}
                    {(r.projeto as any)?.codigo && <span className="text-[10px] font-mono text-[var(--text-muted)] ml-auto">{(r.projeto as any).codigo}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
