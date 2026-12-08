import React from 'react';
import { motion } from 'framer-motion';

export default function SettingsView({
  user,
  currency,
  setCurrency,
  hideBalances,
  setHideBalances,
  spendingAlert,
  setSpendingAlert,
  accentColor,
  setAccentColor,
}) {
  const currencies = [
    { symbol: '$', label: 'USD' },
    { symbol: '€', label: 'EUR' },
    { symbol: '£', label: 'GBP' },
    { symbol: 'R$', label: 'BRL' },
  ];

  const accents = [
    { id: 'sky', label: 'Azul Céu', dot: 'bg-sky-400' },
    { id: 'emerald', label: 'Esmeralda', dot: 'bg-emerald-400' },
    { id: 'violet', label: 'Violeta', dot: 'bg-violet-400' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">Configurações</h2>
        <p className="text-sm text-slate-400 mt-1">
          Personalize a aparência, privacidade e moeda padrão do seu workspace.
        </p>
      </div>

      {/* Grupo 1: Aparência e Cor de Destaque */}
      <section className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">
          Aparência & Tema
        </p>
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-xl divide-y divide-white/10 overflow-hidden">
          <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Cor de Destaque</p>
              <p className="text-xs text-slate-400">Define o realce visual dos controles ativos</p>
            </div>
            <div className="flex items-center gap-2 bg-slate-950/80 p-1.5 rounded-xl border border-white/10">
              {accents.map((item) => {
                const active = accentColor === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAccentColor(item.id)}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cupertinoAccentPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-white/10 border border-white/15"
                      />
                    )}
                    <span className={`relative z-10 h-2.5 w-2.5 rounded-full ${item.dot}`} />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Controle Segmentado Estilo iOS para Moeda */}
          <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Moeda Padrão</p>
              <p className="text-xs text-slate-400">Conversão automática em todo o painel</p>
            </div>
            <div className="grid grid-cols-4 bg-slate-950/80 p-1 rounded-xl border border-white/10 min-w-[220px]">
              {currencies.map((item) => {
                const active = currency === item.symbol;
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => setCurrency(item.symbol)}
                    className={`relative py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cupertinoCurrencyPill"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-white/15 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Grupo 2: Privacidade & Alertas com Switches Estilo iOS */}
      <section className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">
          Privacidade & Notificações
        </p>
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-xl divide-y divide-white/10 overflow-hidden">
          <div className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Modo Privacidade (Ocultar Saldos)</p>
              <p className="text-xs text-slate-400">
                Substitui valores monetários por pontos na Visão Geral
              </p>
            </div>
            <button
              type="button"
              onClick={() => setHideBalances(!hideBalances)}
              className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer ${
                hideBalances ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                className={`h-5 w-5 rounded-full bg-white shadow-md ${
                  hideBalances ? 'ml-auto' : 'ml-0'
                }`}
              />
            </button>
          </div>

          <div className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Alerta de Limite Mensal</p>
              <p className="text-xs text-slate-400">
                Destaca visualmente quando os gastos passam de 80% da meta
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSpendingAlert(!spendingAlert)}
              className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer ${
                spendingAlert ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                className={`h-5 w-5 rounded-full bg-white shadow-md ${
                  spendingAlert ? 'ml-auto' : 'ml-0'
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Grupo 3: Informações da Conta */}
      <section className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">
          Conta & Segurança
        </p>
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-xl divide-y divide-white/10 overflow-hidden">
          <div className="p-4 flex items-center justify-between text-sm">
            <span className="text-slate-400">E-mail autenticado</span>
            <span className="font-medium text-white">{user?.email}</span>
          </div>
          <div className="p-4 flex items-center justify-between text-sm">
            <span className="text-slate-400">Proteção de banco de dados</span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
              Supabase RLS Ativo
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
