
import type { Category, CategoryKey } from './types';
import { 
    LayoutDashboard, 
    Users, 
    HeartPulse, 
    ClipboardCheck, 
    GraduationCap, 
    FileWarning,
    Shield,
    HardHat,
    Search,
    ListChecks,
    Target,
    Biohazard,
    Flame,
    Wrench,
    Building,
    HelpCircle,
    Info
} from 'lucide-react';

export const CATEGORIES: Record<CategoryKey, Category> = {
    dashboard: { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, tabs: [{ id: 'principal', name: 'Dashboard Principal' }] },
    colaboradores: { id: 'colaboradores', name: 'Colaboradores', icon: Users, tabs: [{ id: 'cadastro', name: 'Cadastro' }, { id: 'pesquisa', name: 'Pesquisa' }] },
    acidentes: { id: 'acidentes', name: 'Acidentes', icon: HeartPulse, tabs: [{ id: 'registro', name: 'Registro' }, { id: 'dashboard', name: 'Dashboard por Setores' }] },
    treinamentos: { id: 'treinamentos', name: 'Treinamentos', icon: GraduationCap, tabs: [{ id: 'cadastros', name: 'Cadastros' }, { id: 'lista_presenca', name: 'Lista de Presença' }, { id: 'dashboard', name: 'Dashboard' }] },
    aso: { id: 'aso', name: 'ASO', icon: ClipboardCheck, tabs: [{ id: 'controle', name: 'Controle de Exames' }] },
    advertencias: { id: 'advertencias', name: 'Advertências', icon: FileWarning, tabs: [{ id: 'registro', name: 'Registro' }, { id: 'relatorios', name: 'Relatórios' }] },
    epi: { id: 'epi', name: 'EPI', icon: HardHat, tabs: [{ id: 'ficha_cadastro', name: 'Ficha de Cadastro' }, { id: 'movimentacao', name: 'Movimentação' }, { id: 'estoque', name: 'Estoque' }, { id: 'controle_ca', name: 'Controle de C.A.' }] },
    auditoria: { id: 'auditoria', name: 'Auditoria', icon: Search, tabs: [{ id: 'auditorias', name: 'Auditorias' }, { id: 'desvios', name: 'Desvios' }, { id: 'dashboard', name: 'Dashboard' }] },
    plano_de_acao: { id: 'plano_de_acao', name: 'Plano de Ação', icon: ListChecks, tabs: [{ id: '5w2h', name: '5W2H' }, { id: 'imprimir', name: 'Imprimir' }, { id: 'dashboard', name: 'Dashboard' }] },
    riscos_ambientais: { id: 'riscos_ambientais', name: 'Riscos Ambientais', icon: Biohazard, tabs: [{ id: 'identificacao_avaliacao', name: 'Identificação e Avaliação' }] },
    extintores_e_hidrantes: { id: 'extintores_e_hidrantes', name: 'Extintores e Hidrantes', icon: Flame, tabs: [{ id: 'controle', name: 'Controle' }] },
    maquinas_e_equipamentos: { id: 'maquinas_e_equipamentos', name: 'Máquinas e Equipamentos', icon: Wrench, tabs: [{ id: 'cadastros', name: 'Cadastros' }, { id: 'manutencao', name: 'Manutenção' }, { id: 'pesquisa', name: 'Pesquisa' }] },
    cipa: { id: 'cipa', name: 'CIPA', icon: Building, tabs: [{ id: 'gestao_membros', name: 'Gestão de Membros' }, { id: 'cronograma', name: 'Cronograma de Atividades' }] },
    ajuda_e_sobre: { id: 'ajuda_e_sobre', name: 'Ajuda e Sobre', icon: HelpCircle, tabs: [{ id: 'ajuda', name: 'Ajuda' }, { id: 'sobre', name: 'Sobre' }] },
};

// FIX: Use 'as const' to infer literal types for object properties,
// ensuring 'changeType' is typed as 'good' | 'bad' instead of string.
export const MOCK_KPIS = [
    { title: "Acidentes com Afastamento", value: "2", change: "+1", changeType: "bad" },
    { title: "Acidentes sem Afastamento", value: "8", change: "-2", changeType: "good" },
    { title: "Treinamentos Concluídos", value: "89%", change: "+5%", changeType: "good" },
    { title: "Planos de Ação Atrasados", value: "4", change: "+1", changeType: "bad" },
] as const;

// FIX: Use 'as const' to infer literal types for object properties,
// ensuring 'level' is typed as 'warning' | 'danger' | 'info' instead of string.
export const MOCK_ALERTS = [
    { title: "Vencimento ASO", description: "3 ASOs vencem nos próximos 7 dias.", level: "warning" },
    { title: "Vencimento C.A. EPI", description: "C.A. do capacete (lote 12) vence em 15 dias.", level: "warning" },
    { title: "Recarga de Extintor", description: "Extintor do Almoxarifado vencido.", level: "danger" },
    { title: "Auditoria Pendente", description: "Auditoria do Setor de Produção agendada para amanhã.", level: "info" },
] as const;

export const MOCK_COLABORADORES = [
    { id: '001', nome: 'Carlos Silva', cpf: '123.456.789-00', setor: 'Produção', statusAso: 'Apto' },
    { id: '002', nome: 'Mariana Costa', cpf: '234.567.890-11', setor: 'Logística', statusAso: 'Apto com Restrição' },
    { id: '003', nome: 'João Pereira', cpf: '345.678.901-22', setor: 'Administrativo', statusAso: 'Vencido' },
    { id: '004', nome: 'Ana Souza', cpf: '456.789.012-33', setor: 'Produção', statusAso: 'Apto' },
];

export const MOCK_ACIDENTES_SETORES = {
  labels: ['Produção', 'Logística', 'Manutenção', 'Administrativo', 'Qualidade'],
  datasets: [
    {
      name: 'Com Afastamento',
      data: [5, 2, 3, 0, 1],
    },
    {
      name: 'Sem Afastamento',
      data: [12, 8, 5, 1, 3],
    },
  ],
};