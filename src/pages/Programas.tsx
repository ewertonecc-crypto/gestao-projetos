import { useTenant } from "@/hooks/useTenant";
import { useProgramas } from "@/hooks/useProgramas";
import { useProjetos } from "@/hooks/useProjetos";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { StatusBadge, PrioBadge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Avatar } from "@/components/ui/avatar";
import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import { cn, fmtDate, dateColor } from "@/lib/utils";

export default function Programas() {
  const { data: tenant } = useTenant();
  const { data: programas = [], isLoading } = useProgramas(tenant?.id);
  const { data: projetos = [] } = useProjetos(tenant?.id);

  const countByProg = projetos.reduce<Record<string, number>>((acc, p) => {
    acc[p.programa_id] = (acc[p.programa_id] ?? 0) + 1;
    return acc;
  }, {});

  const avgByProg = projetos.reduce<Record<string, number>>((acc, p) => {
    const cnt = countByProg[p.programa_id] ?? 1;
    acc[p.programa_id] = ((acc[p.programa_id] ?? 0) + (p.progresso_percentual ?? 0)) / cnt;
    return acc;
  }, {});

  const emExec = programas.filter(p => ((p.status as any)?.nome ?? "").toLowerCase().includes("execu")).length;
  const comAtraso = programas.filter(p => p.data_fim_prevista && new Date(p.data_fim_prevista) < new Date()).length;

  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        title="Programas"
        subtitle={`${programas.length} programa(s) · tabela: programas`}
        actions={<Button size="sm">+ Novo Programa</Button>}
      />
      <div className="p-7 flex flex-col gap-6">
        <div className="grid grid-cols-4 gap-3">
          <StatCard label="Total Programas" value={programas.length} accent="indigo" />
          <StatCard label="Em Execução" value={emExec} accent="cyan" delta="ativos" deltaType="up" />
          <StatCard label="Projetos Vinculados" value={projetos.length} accent="emerald" delta="no tenant" deltaType="up" />
          <StatCard label="Com Atraso" value={comAtraso} accent="amber" delta={comAtraso > 0 ? "⚠ atenção" : "— ok"} deltaType={comAtraso > 0 ? "warn" : "neutral"} />
        </div>

        <div className="bg-[#141424] border border-white/[0.08] rounded-2xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-white/[0.04]">
            <span className="font-display font-bold text-[13px] text-[var(--text-primary)]">Todos os Programas</span>
          </div>
          {isLoading ? (
            <div className="px-5 py-6 text-[12px] font-mono text-[var(--text-muted)]">Carregando...</div>
          ) : programas.length === 0 ? (
            <div className="p-6"><EmptyState icon="◉" title="Nenhum programa cadastrado" description="Crie programas para agrupar projetos dentro de um portfólio." actionLabel="+ Novo Programa" /></div>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr>{["Código","Programa","Portfólio","Gestor","Status","Projetos","Progresso","Prazo"].map(h => (
                  <th key={h} className="px-5 py-2.5 text-left text-[10px] font-mono uppercase tracking-[0.1em] text-[var(--text-muted)] border-b border-white/[0.04]">{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {programas.map((p, i) => {
                  const cnt = countByProg[p.id] ?? 0;
                  const avg = Math.round(avgByProg[p.id] ?? 0);
                  const gestorNome = (p.gestor as any)?.nome;
                  const portCodigo = (p.portfolio as any)?.codigo ?? (p.portfolio as any)?.nome ?? "—";
                  return (
                    <tr key={p.id} className="border-b border-white/[0.04] hover:bg-indigo-500/[0.04] cursor-pointer transition-colors last:border-0">
                      <td className="px-5 py-3 font-mono text-[11px] text-[var(--text-muted)]">{p.codigo ?? "—"}</td>
                      <td className="px-5 py-3 text-[13px] font-medium text-[var(--text-primary)]">{p.nome}</td>
                      <td className="px-5 py-3"><span className="font-mono text-[10.5px] text-[var(--text-muted)] bg-[#1A1A2E] border border-white/[0.08] px-2 py-0.5 rounded">{portCodigo}</span></td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Avatar nome={gestorNome} index={i} />
                          <span className="text-[12px] text-[var(--text-secondary)]">{gestorNome ?? "—"}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3"><StatusBadge nome={(p.status as any)?.nome} /></td>
                      <td className="px-5 py-3"><span className="font-mono text-[12px] text-[var(--accent-bright)]">{cnt} projeto{cnt !== 1 ? "s" : ""}</span></td>
                      <td className="px-5 py-3 w-[120px]"><ProgressBar value={avg} /></td>
                      <td className={cn("px-5 py-3 font-mono text-[11px]", dateColor(p.data_fim_prevista))}>{fmtDate(p.data_fim_prevista)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
