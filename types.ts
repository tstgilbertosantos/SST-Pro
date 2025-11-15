
import { LucideIcon } from "lucide-react";

export interface Tab {
    id: string;
    name: string;
}

export interface Category {
    id: CategoryKey;
    name: string;
    icon: LucideIcon;
    tabs: Tab[];
}

export type CategoryKey = 
    'dashboard' | 
    'colaboradores' | 
    'acidentes' | 
    'treinamentos' | 
    'aso' | 
    'advertencias' | 
    'epi' | 
    'auditoria' | 
    'plano_de_acao' | 
    'riscos_ambientais' |
    'extintores_e_hidrantes' |
    'maquinas_e_equipamentos' |
    'cipa' |
    'ajuda_e_sobre';

