import { useState } from "react";
import { useTenant } from "@/hooks/useTenant";
import { useProjetos } from "@/hooks/useProjetos";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { StatusBadge, PrioBadge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { AvatarStack } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";
import { cn, fmtDate, dateColor } from "@/lib/utils";

export default function Projetos() {
  const { data: tenant } = useTenant();
  const { data: projetos = [], isLoading } = useProjetos(tenant?.id);
  const [tab, setTab] = useState("todos");

  const filtered = projetos.filter(p => {
    if (tab === "todos") return true;
    const n = ((p.status as any)?.nome ?? "").toLowerCase();
    if (tab === "execucao") return n.includes("execu");
    if (tab === "revisao") return n.includes("revis");
    if (tab === "concluidos") return n.includes("conclu");
    return true;
  });

  const counts = {
    todos: projetos.length,
    execucao: projetos.filter(p => ((p.status as any)?.nome ?? "").toLowerCase().includes("execu")).length,
    revisao: projetos.filter(p => ((p.status as any)?.nome ?? "").toLowerCase().includes("revis")).length,
    concluidos: projetos.filter(p => ((p.status as any)?.nome ?? "").toLowerCase().includes("conclu")).length,
  };

  const tabs = [
    { key: "todos", label: "Todos" },
    { key: "execucao", label: "Em Execução" },
    { key: "revisao", label: "Em Revisão" },
    { key: "concluidos", label: "Concluídos" },
  ];

  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        title="Projetos"
        subtitle={`${projetos.length} projeto(s) cadastrados`}
        actions={
          <>
            <Button variant="secondary" size="sm">⊟ Filtros</Button>
            <Button size="sm">+ Novo Projeto</Button>
          </>
        }
      />
      <div className="px-7 pt-5 flex flex-col gap-5">
        <div className="flex gap-0 border-b border-white/[0.04]">
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={cn(
                "px-4 py-2.5 text-[12.5px] cursor-pointer border-b-2 -mb-px transition-all",
                tab === t.key
                  ? "text-[var(--accent-bright)] border-indigo-500"
                  : "text-[var(--text-muted)] border-transparent hover:text-[var(--text-secondary)]"
              )}>
              {t.label} ({counts[t.key as keyof typeof counts]})
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="text-[12px] font-mono text-[var(--text-muted)]">Carregando projetos...</div>
        ) : filtered.length === 0 ? (
          <EmptyState icon="◇" title="Nenhum projeto encontrado"
            description="Crie o primeiro projeto do seu portfólio."
            actionLabel="+ Novo Projeto" />
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4 pb-7">
            {filtered.map(p => {
              const pct = Math.round(p.progresso_percentual ?? 0);
              const gerenteNome = (p.gerente as any)?.nome;
              return (
                <div key={p.id} className="project-card">
                  <div className="flex items-start justify-between mb-3">
                    <span className="font-mono text-[10px] text-[var(--text-muted)] bg-[#1A1A2E] border border-white/[0.04] px-1.5 py-0.5 rounded">
                      {p.codigo ?? "—"}
                    </span>
                    <StatusBadge nome={(p.status as any)?.nome} />
                  </div>
                  <div className="font-display font-bold text-[14px] tracking-tight text-[var(--text-primary)] mb-1.5 leading-snug">{p.nome}</div>
                  <div className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed mb-3.5 line-clamp-2">{p.objetivo ?? "Sem descrição"}</div>
                  <div className="mb-3">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[10px] text-[var(--text-muted)]">Progresso</span>
                      <span className="text-[10px] font-mono text-[var(--accent-bright)]">{pct}%</span>
                    </div>
                    <ProgressBar value={pct} showLabel={false} />
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.04]">
                    <AvatarStack nomes={[gerenteNome]} />
                    <div className="flex items-center gap-2">
                      <PrioBadge nome={(p.prioridade as any)?.nome} />
                      <span className={cn("text-[10.5px] font-mono", dateColor(p.data_fim_prevista))}>
                        ⏱ {fmtDate(p.data_fim_prevista)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="project-card flex items-center justify-center min-h-[180px] border-dashed">
              <div className="text-center"><div className="text-[22px] mb-2 opacity-30">⊕</div><div className="text-[12.5px] text-[var(--text-muted)]">Novo Projeto</div></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
