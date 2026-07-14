import { useState, useEffect } from 'react';
import TopBar from './TopBar';
import type { ViewKey } from './TopBar';
import HomeView from './HomeView';
import CareerView from './CareerView';
import CompaniesView from './CompaniesView';
import ArticlesView from './ArticlesView';
import CompanyModal from './CompanyModal';
import { COMPANIES } from './data';
import type { Company } from './data';

export default function App() {
  const [view, setView]                     = useState<ViewKey>('main');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [companiesShown, setCompaniesShown] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  function switchView(v: ViewKey) {
    setView(v);
    if (v === 'companies') setCompaniesShown(true);
  }

  function goToCompany(name: string) {
    const company = COMPANIES.find(c => c.name === name);
    if (!company) return;
    switchView('companies');
    setTimeout(() => setSelectedCompany(company), 60);
  }

  function goToDesk(_deskName: string) {
    setSelectedCompany(null);
    switchView('career');
  }

  function goToDeskObj() {
    setSelectedCompany(null);
    switchView('career');
  }

  return (
    <>
      <TopBar currentView={view} onSwitch={switchView} darkMode={darkMode} onToggleDark={() => setDarkMode(d => !d)} />

      {view === 'main' && (
        <HomeView onGoToDesk={goToDeskObj} onGoToCompany={goToCompany} />
      )}

      {view === 'career' && (
        <CareerView onGoToCompany={goToCompany} />
      )}

      {companiesShown && (
        <div style={{ display: view === 'companies' ? 'contents' : 'none' }}>
          <CompaniesView onOpenModal={setSelectedCompany} />
        </div>
      )}

      {view === 'articles' && <ArticlesView />}

      <CompanyModal
        company={selectedCompany}
        onClose={() => setSelectedCompany(null)}
        onGoToDesk={goToDesk}
      />

      <footer>Prototype — structure based on a working taxonomy of finance and accounting tracks.</footer>
    </>
  );
}
