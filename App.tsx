
import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/layout/Sidebar';
// FIX: Import CategoryKey directly from types.ts where it is defined.
import { CATEGORIES } from './constants';
import type { CategoryKey } from './types';
import { DashboardPage } from './components/pages/DashboardPage';
import { ColaboradoresPage } from './components/pages/ColaboradoresPage';
import { AcidentesPage } from './components/pages/AcidentesPage';
import { TreinamentosPage } from './components/pages/TreinamentosPage';
import { AsoPage } from './components/pages/AsoPage';
import { AdvertenciasPage } from './components/pages/AdvertenciasPage';
import { EpiPage } from './components/pages/EpiPage';
import { AuditoriaPage } from './components/pages/AuditoriaPage';
import { PlanoDeAcaoPage } from './components/pages/PlanoDeAcaoPage';
import { RiscosAmbientaisPage } from './components/pages/RiscosAmbientaisPage';
import { ExtintoresPage } from './components/pages/ExtintoresPage';
import { MaquinasPage } from './components/pages/MaquinasPage';
import { CipaPage } from './components/pages/CipaPage';
import { AjudaPage } from './components/pages/AjudaPage';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const ActiveComponent = useMemo(() => {
    switch (activeCategory) {
      case 'dashboard':
        return DashboardPage;
      case 'colaboradores':
        return ColaboradoresPage;
      case 'acidentes':
        return AcidentesPage;
      case 'treinamentos':
        return TreinamentosPage;
      case 'aso':
        return AsoPage;
      case 'advertencias':
        return AdvertenciasPage;
      case 'epi':
        return EpiPage;
      case 'auditoria':
        return AuditoriaPage;
      case 'plano_de_acao':
        return PlanoDeAcaoPage;
      case 'riscos_ambientais':
        return RiscosAmbientaisPage;
      case 'extintores_e_hidrantes':
        return ExtintoresPage;
      case 'maquinas_e_equipamentos':
        return MaquinasPage;
      case 'cipa':
        return CipaPage;
      case 'ajuda_e_sobre':
        return AjudaPage;
      default:
        return DashboardPage;
    }
  }, [activeCategory]);

  const handleCategoryChange = (category: CategoryKey) => {
    setActiveCategory(category);
    if(window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }

  return (
    <div className="flex h-screen w-full font-sans text-on-surface">
      <div className={`fixed inset-y-0 left-0 z-30 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:flex md:flex-shrink-0`}>
        <Sidebar activeCategory={activeCategory} setActiveCategory={handleCategoryChange} />
      </div>
      
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      <main className="flex-1 flex flex-col w-full overflow-y-auto">
        <header className="md:hidden sticky top-0 bg-surface shadow-md p-4 z-10 flex items-center">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-on-surface">
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 className="text-xl font-bold text-primary ml-4">{CATEGORIES[activeCategory].name}</h1>
        </header>
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          <ActiveComponent />
        </div>
      </main>
    </div>
  );
};

export default App;