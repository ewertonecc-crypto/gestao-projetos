import { useTenant } from "@/hooks/useTenant";
import { useAtividades } from "@/hooks/useAtividades";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { StatusBadge, PrioBadge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";
import { cn, fmtDate, dateColor } from "@/lib/utils";
import { useState } from "react";

export default function Atividades() {
  const { data: tenant } = useTenant();
  const { data: atividades = [], isLoading } = useAtividades(tenant?.id);
  const [tab, setTab] = useState("todas");

  const aguardando = atividades.filter(a => a.status_aceite === "enviada" || ((a.status as any)?.nome ?? "").toLowerCase().includes("revis")).length;

  const filtered = atividades.filter(a => {
    if (tab === "todas") return true;
    const n = ((a.status as any)?.nome ?? "").toLowerCase();
    const ac = a.status_aceite ?? "";
    if (tab === "fazer") return n.includes("fazer") || n.includes("fazer");
    if (tab === "andamento") return n.includes("andamento");
    if (tab === "revisao") return n.includes("revis") || ac === "enviada";
    if (tab === "aceitas") return ac === "aceita" || n.includes("conclu");
    return true;
  });

  const tabs = [
    { key: "todas",    label: `Todas (${atividades.length})` },
    { key: "fazer",    label: "A Fazer" },
    { key: "andamento",label: "Em Andamento" },
    { key: "revisao",  label: `Ag. Revisão${aguardando > 0 ? ` (${aguardando})` : ""}` },
    { key: "aceitas",  label: "Aceitas" },
  ];

  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        title="Atividades"
        subtitle={`${atividades.length} atividade(s) · ${aguardando} aguardando revisão`}
        actions={
          <>
            <Button variant="secondary" size="sm">⊟ Filtros</Button>
            <Button size="sm">+ Nova Atividade</Button>
          </>
        }
      />
      <div className="px-7 pt-5 flex flex-col gap-4">
        <div className="flex gap-0 border-b border-white/[0.04]">
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={cn(
                "px-4 py-2.5 text-[12.5px] cursor-pointer border-b-2 -mb-px transition-all whitespace-nowrap",
                tab === t.key ? "text-[var(--accent-bright)] border-indigo-500" : "text-[var(--text-muted)] border-transparent hover:text-[var(--text-secondary)]"
              )}>
              {t.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="text-[12px] font-mono text-[var(--text-muted)]">Carregando...</div>
        ) : filtered.length === 0 ? (
          <EmptyState icon="✦" title="Nenhuma atividade encontrada" description="Crie atividades e associe-as aos projetos." actionLabel="+ Nova Atividade" />
        ) : (
          <div className="flex flex-col gap-2.5 pb-7">
            {filtered.map((a, i) => {
              const pct = Math.round(a.percentual_concluido ?? 0);
              const statusCor = (a.status as any)?.cor ?? "#818CF8";
              const atrasado = a.data_fim_prevista && new Date(a.data_fim_prevista) < new Date() && pct < 100;
              return (
                <div key={a.id} className="bg-[#141424] border border-white/[0.08] rounded-2xl px-4 py-3.5 flex items-center gap-3.5 hover:border-indigo-500/30 cursor-pointer transition-all">
                  <div className="w-0.5 h-9 rounded-full flex-shrink-0" style={{ background: statusCor }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-[var(--text-primary)] truncate">{a.nome}</div>
                    <div className="flex items-center gap-2.5 mt-1 flex-wrap">
                      <span className="font-mono text-[10.5px] text-[var(--text-muted)]">{a.codigo ?? "—"}</span>
                      <span className="font-mono text-[10.5px] text-[var(--accent-bright)]">{(a.projeto as any)?.codigo ?? (a.projeto as any)?.nome ?? "—"}</span>
                      <StatusBadge nome={(a.status as any)?.nome} />
                      <PrioBadge nome={(a.prioridade as any)?.nome} />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <Avatar nome={(a.responsavel as any)?.nome} index={i} />
                    <span className={cn("text-[10.5px] font-mono", atrasado ? "text-rose-400" : dateColor(a.data_fim_prevista))}>
                      {atrasado ? "⏱ ATRASO" : `⏱ ${fmtDate(a.data_fim_prevista)}`}
                    </span>
                    <div className="w-[80px]"><ProgressBar value={pct} /></div>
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
