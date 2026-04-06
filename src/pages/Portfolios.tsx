import { useTenant } from "@/hooks/useTenant";
import { usePortfolios } from "@/hooks/usePortfolios";
import { useProgramas } from "@/hooks/useProgramas";
import { useProjetos } from "@/hooks/useProjetos";
import { statusToBadgeClass, prioToClass, cn, fmtDate, progressColor } from "@/lib/utils";

export default function Portfolios() {
  const { data: tenant } = useTenant();
  const { data: portfolios = [], isLoading } = usePortfolios(tenant?.id);
  const { data: programas = [] } = useProgramas(tenant?.id);
  const { data: projetos = [] } = useProjetos(tenant?.id);

  const progsByPort = programas.reduce<Record<string, typeof programas>>((acc, p) => {
    const key = p.portfolio_id ?? "";
    acc[key] = [...(acc[key] ?? []), p];
    return acc;
  }, {});

  const projsByProg = projetos.reduce<Record<string, typeof projetos>>((acc, p) => {
    const key = p.programa_id ?? "";
    acc[key] = [...(acc[key] ?? []), p];
    return acc;
  }, {});

  return (
    <div className="flex flex-col flex-1">
      <div className="px-7 pt-6 pb-5 border-b border-white/[0.04] flex items-start justify-between flex-shrink-0">
        <div>
          <h1 className="font-display font-bold text-[22px] tracking-tight text-[var(--text-primary)]">Portfólios</h1>
          <p className="text-[12px] text-[var(--text-muted)] font-mono mt-0.5">{portfolios.length} portfólio(s) · Hierarquia completa</p>
        </div>
        <button className="mt-0.5 px-3 py-[6px] text-[12px] font-medium text-white bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-[10px] shadow-[0_3px_12px_rgba(99,102,241,0.3)] hover:shadow-[0_5px_18px_rgba(99,102,241,0.4)] hover:-translate-y-px transition-all">
          + Novo Portfólio
        </button>
      </div>
      <div className="p-7">
        {isLoading ? (
          <div className="text-[12px] text-[var(--text-muted)] font-mono">Carregando...</div>
        ) : portfolios.length === 0 ? (
          <div className="border border-dashed border-white/[0.12] rounded-2xl p-12 text-center">
            <div className="text-[20px] mb-3 opacity-40">◈</div>
            <div className="font-display font-bold text-[15px] text-[var(--text-primary)] mb-1">Nenhum portfólio cadastrado</div>
            <div className="text-[12.5px] text-[var(--text-muted)] mb-4">Crie o primeiro portfólio para estruturar sua gestão</div>
            <button className="px-4 py-2 text-[12px] font-medium text-white bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-[10px]">+ Criar Portfólio</button>
          </div>
        ) : (
          <div className="flex flex-col gap-1.5">
            {portfolios.map(port => {
              const progs = progsByPort[port.id] ?? [];
              const statusNome = (port.status as any)?.nome ?? "";
              const prioNome = (port.prioridade as any)?.nome ?? "";
              return (
                <div key={port.id}>
                  <div className="flex items-center gap-2.5 p-2.5 border border-white/[0.04] rounded-[10px] cursor-pointer hover:border-indigo-500/35 hover:bg-indigo-500/[0.04] transition-all">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,1)] flex-shrink-0" />
                    <span className="text-[13px] font-medium text-[var(--text-primary)] flex-1">{port.nome}</span>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">{port.codigo ?? "—"}</span>
                    {statusNome && <span className={cn("badge text-[10.5px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1.5", statusToBadgeClass(statusNome))}><span className="w-[5px] h-[5px] rounded-full bg-current" />{statusNome}</span>}
                    {prioNome && <span className={prioToClass(prioNome)}>{prioNome.toUpperCase()}</span>}
                  </div>
                  {progs.map(prog => {
                    const projs = projsByProg[prog.id] ?? [];
                    const progStatus = (prog.status as any)?.nome ?? "";
                    return (
                      <div key={prog.id}>
                        <div className="ml-6 flex items-center gap-2.5 p-2.5 border border-white/[0.04] rounded-[10px] cursor-pointer hover:border-cyan-400/35 hover:bg-cyan-400/[0.03] transition-all mt-1">
                          <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)] flex-shrink-0" />
                          <span className="text-[13px] font-medium text-[var(--text-primary)] flex-1">{prog.nome}</span>
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">{prog.codigo ?? "—"}</span>
                          {progStatus && <span className={cn("badge text-[10.5px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1.5", statusToBadgeClass(progStatus))}><span className="w-[5px] h-[5px] rounded-full bg-current" />{progStatus}</span>}
                        </div>
                        {projs.map(pj => {
                          const pct = Math.round(pj.progresso_percentual ?? 0);
                          const pjPrio = (pj.prioridade as any)?.nome ?? "";
                          return (
                            <div key={pj.id} className="ml-12 flex items-center gap-2.5 p-2.5 border border-white/[0.04] rounded-[10px] cursor-pointer hover:border-violet-400/35 transition-all mt-1">
                              <div className="w-2 h-2 rounded-full bg-violet-400 flex-shrink-0" />
                              <span className="text-[13px] font-medium text-[var(--text-primary)] flex-1">{pj.nome}</span>
                              <span className="font-mono text-[10px] text-[var(--text-muted)]">{pj.codigo ?? "—"}</span>
                              {pjPrio && <span className={prioToClass(pjPrio)}>{pjPrio.toUpperCase()}</span>}
                              <div className="flex items-center gap-1.5 w-[90px]">
                                <div className="flex-1 h-1 bg-[#050508] rounded-full overflow-hidden">
                                  <div className={cn("h-full rounded-full bg-gradient-to-r", progressColor(pct))} style={{ width: `${pct}%` }} />
                                </div>
                                <span className="text-[10px] font-mono text-[var(--accent-bright)]">{pct}%</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
