import React, { useState } from 'react';

export default function CashFlowChart({ income, expense, symbol, language = 'en' }) {
  const [hoveredBar, setHoveredBar] = useState(null);

  const total = income + expense;
  const incomePct = total > 0 ? Math.round((income / total) * 100) : 0;
  const expensePct = total > 0 ? Math.round((expense / total) * 100) : 0;
  const savingsRate = income > 0 ? Math.max(0, Math.round(((income - expense) / income) * 100)) : 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Cash Flow Analytics</h3>
          <p className="text-sm text-slate-400">
            {language === 'pt'
            ? 'Proporçãõ em tempo real entre entradas e saídas'
            : 'Real-time ratio between income and expenses'}
          </p>
        </div>
        
        <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3.5 py-2 border border-white/10">
          <span className="text-xs uppercase tracking-wider text-slate-400">
            {language === 'pt' ? 'Taxa de Economia' : 'Saving Rate'}
          </span>
          <span className="text-sm font-bold text-cyan-400">{savingsRate}%</span>
        </div>
      </div>

      {/* Barra de proporção visual */}
      <div className="mb-6">
        <div className="flex justify-between text-xs font-medium mb-2">
          <span className="text-emerald-400">Income ({incomePct}%)</span>
          <span className="text-rose-400">Expenses ({expensePct}%)</span>
        </div>

        <div className="h-4 w-full overflow-hidden rounded-full bg-slate-800 flex p-0.5 border border-white/5">
          {total === 0 ? (
            <div className="h-full w-full rounded-full bg-slate-700/50" />
          ) : (
            <>
              <div
                style={{ width: `${incomePct}%` }}
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500 rounded-l-full"
              />
              <div
                style={{ width: `${expensePct}%` }}
                className="h-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all duration-500 rounded-r-full"
              />
            </>
          )}
        </div>
      </div>

      {/* Colunas comparativas interativas */}
      <div className="grid grid-cols-2 gap-4 pt-2">
        <div
          onMouseEnter={() => setHoveredBar('income')}
          onMouseLeave={() => setHoveredBar(null)}
          className={`rounded-xl border p-4 transition-all duration-300 ${
            hoveredBar === 'income'
              ? 'border-emerald-400/50 bg-emerald-500/10 scale-[1.01]'
              : 'border-white/10 bg-slate-950/50'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium uppercase tracking-wider text-emerald-400">
              Total Income
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          </div>
          <p className="text-2xl font-bold text-white">
            {symbol}{income.toFixed(2)}
          </p>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              style={{ width: `${incomePct}%` }}
              className="h-full bg-emerald-400 transition-all duration-500"
            />
          </div>
        </div>

        <div
          onMouseEnter={() => setHoveredBar('expense')}
          onMouseLeave={() => setHoveredBar(null)}
          className={`rounded-xl border p-4 transition-all duration-300 ${
            hoveredBar === 'expense'
              ? 'border-rose-400/50 bg-rose-500/10 scale-[1.01]'
              : 'border-white/10 bg-slate-950/50'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium uppercase tracking-wider text-rose-400">
              Total Expenses
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400 shadow-[0_0_10px_#fb7185]" />
          </div>
          <p className="text-2xl font-bold text-white">
            {symbol}{expense.toFixed(2)}
          </p>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              style={{ width: `${expensePct}%` }}
              className="h-full bg-rose-400 transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
