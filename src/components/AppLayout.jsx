import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { translations } from '../translations';

export default function AppLayout({ user, activeTab, setActiveTab, accentColor = 'sky', language = 'en', children }) {
  const t = translations[language] || translations.en;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: t.navOverview, icon: '📊' },
    { id: 'transactions', label: t.navTransactions, icon: '💸' },
    { id: 'budgets', label: t.navBudgets, icon: '🎯' },
    { id: 'settings', label: t.navSettings, icon: '⚙️' },
  ];


  const handleSelectTab = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };
const activeNavStyles = {
  sky: 'bg-sky-500/15 text-sky-400 border border-sky-400/30 shadow-sm',
  amber: 'bg-amber-500/15 text-amber-400 border border-amber-400/30 shadow-sm',
  violet: 'bg-violet-500/15 text-violet-400 border border-violet-400/30 shadow-sm',
};

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col md:flex-row">
      {/* Barra superior apenas no celular */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-white/10 bg-slate-900/90 backdrop-blur-xl">
        <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
          CashFlow Pro
        </span>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="px-3 py-1.5 rounded-lg bg-white/10 text-sm font-medium"
        >
          {mobileMenuOpen ? 'Fechar' : 'Menu'}
        </button>
      </div>

      {/* Menu Lateral (Sidebar) */}
      <aside
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 border-r border-white/10 bg-slate-900/70 backdrop-blur-2xl z-30`}
      >
        <div className="p-6 border-b border-white/10 hidden md:block">
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            CashFlow Pro
          </span>
          <p className="text-xs text-slate-400 mt-1">{t.workspaceSubtitle}</p>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? activeNavStyles[accentColor] || activeNavStyles.sky
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Perfil e Sair no rodapé da barra lateral */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/5">
            <p className="text-[11px] uppercase tracking-wider text-slate-500">{t.connectedAccount}</p>
            <p className="text-xs text-slate-300 truncate mt-0.5">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={() => supabase?.auth.signOut()}
            className="w-full py-2.5 px-4 rounded-xl text-sm font-medium text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-colors cursor-pointer"
          >
            Sair da Conta
          </button>
        </div>
      </aside>

      {/* Área Principal de Conteúdo */}
      <main className="flex-1 md:pl-64">
        <div className="max-w-6xl mx-auto p-6 md:p-10">{children}</div>
      </main>
    </div>
  );
}
