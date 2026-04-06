import { useTenant, useTenantConfig } from "@/hooks/useTenant";
import { useStatus, usePrioridades, useCategoriasAtividade } from "@/hooks/useStatus";
import { PageHeader } from "@/components/ui/page-header";

const ConfigCard = ({ icon, title, description, count }: { icon: string; title: string; description: string; count?: string }) => (
  <div className="bg-[#141424] border border-white/[0.08] rounded-2xl p-4 cursor-pointer hover:border-indigo-500/30 hover:-translate-y-px transition-all">
    <div className="w-9 h-9 rounded-[10px] bg-indigo-500/10 flex items-center justify-center text-base mb-3">{icon}</div>
    <div className="font-display font-bold text-[14px] text-[var(--text-primary)] mb-1">{title}</div>
    <div className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{description}</div>
    {count && <div className="text-[10px] font-mono text-[var(--accent-bright)] mt-2">{count}</div>}
  </div>
);

export default function Configuracoes() {
  const { data: tenant } = useTenant();
  const { data: config } = useTenantConfig(tenant?.id);
  const { data: status = [] } = useStatus(tenant?.id);
  const { data: prioridades = [] } = usePrioridades(tenant?.id);
  const { data: categorias = [] } = useCategoriasAtividade(tenant?.id);

  const modsAtivos = config ? [
    config.modulo_riscos, config.modulo_recursos, config.modulo_gantt,
    config.modulo_kanban, config.modulo_agenda, config.modulo_mapa_estrategico
  ].filter(Boolean).length : 0;

  return (
    <div className="flex flex-col flex-1">
      <PageHeader title="Configurações" subtitle="Tabelas de apoio, papéis e preferências do tenant" />
      <div className="p-7">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3">
          <ConfigCard icon="◈" title="Status por Módulo" description="Status personalizados para projetos, atividades e recursos." count={`↳ ${status.length} status configurados`} />
          <ConfigCard icon="△" title="Prioridades" description="Urgente, Alta, Média, Baixa com cores personalizadas." count={`↳ ${prioridades.length} prioridades: ${prioridades.map(p => p.nome).join(", ")}`} />
          <ConfigCard icon="✦" title="Categorias de Atividade" description="Desenvolvimento, Design, Teste, Documentação e mais." count={`↳ ${categorias.length} categorias: ${categorias.map(c => c.nome).join(", ")}`} />
          <ConfigCard icon="○" title="Papéis e Permissões" description="Admin, Gerente, Membro, Visualizador." count="↳ papeis via tabela papeis" />
          <ConfigCard icon="◉" title="Tipos de Recurso" description="Humano, Equipamento, Sala, Software." count="↳ tipos_recurso no banco" />
          <ConfigCard icon="◇" title="Tipos de Cadastro" description="Tipos de portfólio, programa e projeto." count="↳ tipos_cadastro no banco" />
          <ConfigCard icon="⊘" title="Aparência do Tenant"
            description="Logo, cor primária e prefixos de numeração."
            count={config ? `↳ ${config.prefixo_portfolio}·${config.prefixo_programa}·${config.prefixo_projeto}·${config.prefixo_atividade}` : "↳ carregando..."} />
          <ConfigCard icon="⊕" title="Módulos Ativos"
            description="Riscos, Recursos, Gantt, Kanban, Agenda, Mapa."
            count={config ? `↳ ${modsAtivos}/6 módulos ativos` : "↳ carregando..."} />
        </div>
      </div>
    </div>
  );
}
