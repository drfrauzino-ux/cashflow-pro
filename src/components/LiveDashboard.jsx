import { useState, useEffect } from 'react'
import { ArrowUpRight, ArrowDownRight, Wallet, Trash2, Plus, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react';
import {supabase} from '../lib/supabase';
import CashFlowChart from './CashFlowChart';
import SettingsView from './SettingsView';
import { translations } from '../translations';
export default function LiveDashboard({user, activeTab = 'overview', setActiveTab, accentColor = 'sky', setAccentColor, language = 'en', setLanguage,}) {
  const t =translations[language] || translations.en;
const [currency, setCurrency] = useState(() => {
  const saved = localStorage.getItem('cashflow_currency');
  return ['$', '€', '£', 'R$'].includes(saved) ? saved : '$';
});


useEffect(() => {
  localStorage.setItem('cashflow_currency', currency);
}, [currency]);const currencySymbols = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  BRL: 'R$',
};
const symbol = currencySymbols[currency] || currency;


const [hideBalances, setHideBalances] = useState(false);
const [spendingAlert, setSpendingAlert] = useState(true);

const [monthlyLimit, setMonthlyLimit] = useState(2000);

const [transactions, setTransactions] = useState([]);

useEffect(() => {
  if (!user || !supabase) {
    setTransactions([]);
    return;
  }

  let isMounted = true;

  supabase
    .from('transactions')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .then(({ data, error }) => {
      if (!isMounted) return;
      if (!error && data) {
        setTransactions(
          data.map((row) => ({
            id: row.id,
            text: row.title,
            amount: Number(row.amount),
            type: row.type,
          }))
        );
      }
    });

  return () => {
    isMounted = false;
  };
}, [user]);

const rates = { '$': 1, '€': 0.92, '£': 0.79, 'R$': 5.5 };
const rate = rates[currency] || 1;
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [justAdded, setJustAdded] = useState(false);
  const [type, setType] = useState('income')
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('');


  const totalIncome = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0)
  const totalExpenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amount, 0)
    const balance = totalIncome - totalExpenses;
 const filteredTransactions = transactions.filter((transaction) => {
  const matchesType = filter === 'all' ? true : transaction.type === filter;
  const matchesSearch = transaction.text
    .toLowerCase()
    .includes(searchQuery.trim().toLowerCase());
  return matchesType && matchesSearch;
});

  

 async function handleAdd(event) {
    event.preventDefault()
    const value = parseFloat(amount)

    if (!description.trim() || Number.isNaN(value) || value <= 0) return
 
    if (user && supabase) {
  const { data, error } = await supabase
    .from('transactions')
    .insert({
      title: description.trim(),
      amount: value,
      type,
      user_id: user.id,
    })
    .select()
    .single();


  if (!error && data) {
    setTransactions([
      { id: data.id, text: data.title, amount: Number(data.amount), type: data.type },
      ...transactions,
    ]);
  }
} else {
  setTransactions([
    { id: Date.now(), text: description.trim(), amount: value, type },
    ...transactions,
  ]);
}

    setDescription('')
    setAmount('')
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

 async function handleDelete(id) {
if (user && supabase) {
  await supabase.from('transactions').delete().eq('id', id);
     }
    setTransactions(transactions.filter((transaction) => transaction.id !== id))
  }
const handleExportCSV = () => {
  if (!transactions || transactions.length === 0) return;

  const headers = ['Data,Descricao,Tipo,Valor'];
  const rows = transactions.map((t) => {
    const date = t.created_at ? new Date(t.created_at).toLocaleDateString('pt-BR') : 'Hoje';
    const desc = `"${String(t.description || '').replace(/"/g, '""')}"`;
    const type = t.type === 'income' ? 'Income' : 'Expense';
    const amount = Number(t.amount || 0).toFixed(2);
    return `${date},${desc},${type},${amount}`;
  });

  const csvContent = '\uFEFF' + [headers, ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `cashflow-extrato-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
  if (activeTab === 'settings') {
    return (
      <SettingsView
  user={user}
  currency={currency}
  setCurrency={setCurrency}
  hideBalances={hideBalances}
  setHideBalances={setHideBalances}
  spendingAlert={spendingAlert}
  setSpendingAlert={setSpendingAlert}
  accentColor={accentColor}
  setAccentColor={setAccentColor}
  language={language}
  setLanguage={setLanguage}
/>
    );
  }

 if (activeTab === 'budgets') {
    const progressPct =
      monthlyLimit > 0 ? Math.min(100, Math.round((totalExpenses / monthlyLimit) * 100)) : 0;
    const isOverAlert = spendingAlert && progressPct >= 80;

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">{t.budgetsTitle}</h2>
          <p className="text-sm text-slate-400 mt-1">
            {t.budgetsSubtitle}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-300">{t.monthlyLimitLabel}</span>
            <input
              type="number"
              value={monthlyLimit}
              onChange={(e) => setMonthlyLimit(Number(e.target.value) || 0)}
              className="w-36 rounded-xl bg-slate-950 border border-white/15 px-3 py-2 text-right font-semibold text-white"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-slate-400">
                Gasto atual: {currency}{totalExpenses.toFixed(2)}
              </span>
              <span className={isOverAlert ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                {progressPct}% utilizado
              </span>
            </div>
            <div className="h-3.5 w-full rounded-full bg-slate-800 overflow-hidden p-0.5">
              <div
                style={{ width: `${progressPct}%` }}
                className={`h-full rounded-full transition-all duration-500 ${
                  isOverAlert ? 'bg-rose-500' : 'bg-emerald-400'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }
const themeStyles = {
  sky: {
    primaryBtn: 'bg-sky-500 hover:bg-sky-400 text-slate-950',
    filterPill: 'bg-sky-500',
  },
  amber: {
    primaryBtn: 'bg-amber-500 hover:bg-amber-400 text-slate-950',
    filterPill: 'bg-amber-500',
  },
  violet: {
    primaryBtn: 'bg-violet-500 hover:bg-violet-400 text-white',
    filterPill: 'bg-violet-500',
  },
};
const currentTheme = themeStyles[accentColor] || themeStyles.sky;

  return (
    <section id="demo" className="max-w-5xl mx-auto px-6 py-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">{activeTab === 'overview' ? t.navOverview : t.navTransactions}</h2>
        <select
          value={currency}
          onChange={(event) => setCurrency(event.target.value)}
          className="bg-slate-700 rounded-lg px-3 py-2 text-white"
        >
          <option value="$">USD</option>
          <option value="€">EUR</option>
          <option value="£">GBP</option>
          <option value="R$">BRL</option>
        </select>
      </div>
      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-slate-400 text-sm flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4 text-emerald-400" /> {t.income}
              </p>
              <p className="text-2xl font-bold text-emerald-400 mt-2 tabular-nums">
                {currency}{totalIncome.toFixed(2)}
              </p>
            </motion.div>
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-slate-400 text-sm flex items-center gap-2">
                <ArrowDownRight className="w-4 h-4 text-red-400" /> {t.expenses}
              </p>
              <p className="text-2xl font-bold text-red-400 mt-2 tabular-nums">
                {currency}{totalExpenses.toFixed(2)}
              </p>
            </motion.div>
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-slate-400 text-sm flex items-center gap-2">
                <Wallet className="w-4 h-4 text-cyan-400" /> {t.balance}
              </p>
              <p className="text-2xl font-bold text-cyan-400 mt-2 tabular-nums">
                {currency}{balance.toFixed(2)}
              </p>
            </motion.div>
          </div>
          <CashFlowChart income={totalIncome} expense={totalExpenses} symbol={currency} />
          {/* Alerta Inteligente de Limite Mensal */}
{spendingAlert && monthlyLimit > 0 && totalExpenses >= monthlyLimit * 0.8 && (
  <div
    className={`mt-6 rounded-2xl border p-4 flex items-center justify-between gap-4 ${
      totalExpenses >= monthlyLimit
        ? 'bg-red-500/10 border-red-500/30 text-red-300'
        : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
    }`}
  >
    <div className="text-sm">
      <p className="font-semibold">
        {totalExpenses >= monthlyLimit
          ? language === 'pt'
            ? '⚠️ Limite mensal ultrapassado!'
            : '⚠️ Monthly spending limit exceeded!'
          : language === 'pt'
          ? '⚡ Atenção: você já usou mais de 80% do seu limite mensal.'
          : '⚡ Heads up: you have used over 80% of your monthly limit.'}
      </p>
      <p className="text-xs opacity-80 mt-0.5">
        {language === 'pt'
          ? `Gasto atual: ${currency}${totalExpenses.toFixed(2)} de ${currency}${monthlyLimit.toFixed(2)}`
          : `Current spending: ${currency}${totalExpenses.toFixed(2)} of ${currency}${monthlyLimit.toFixed(2)}`}
      </p>
    </div>
    <button
      type="button"
      onClick={() => setActiveTab && setActiveTab('budgets')}
      className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
    >
      {language === 'pt' ? 'Ajustar Meta' : 'Adjust Limit'}
    </button>
  </div>
)}

{/* Resumo das Últimas 3 Movimentações */}
<div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-xl p-5">
  <div className="flex items-center justify-between mb-4">
    <h3 className="text-sm font-semibold text-white">
      {language === 'pt' ? 'Últimas Movimentações' : 'Recent Activity'}
    </h3>
    <button
      type="button"
      onClick={() => setActiveTab && setActiveTab('transactions')}
      className="text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
    >
      {language === 'pt' ? 'Ver todas →' : 'View all →'}
    </button>
  </div>

  {transactions.length === 0 ? (
    <p className="text-xs text-slate-400 py-4 text-center">
      {language === 'pt'
        ? 'Nenhuma movimentação registrada ainda.'
        : 'No transactions recorded yet.'}
    </p>
  ) : (
    <div className="space-y-2.5">
      {transactions.slice(0, 3).map((item) => {
        const isIncome = item.type === 'income';
        return (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 border border-white/5"
          >
            <div className="flex items-center gap-3">
              <span
                className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                  isIncome ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'
                }`}
              >
                {isIncome ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              </span>
              <span className="text-sm font-medium text-white">{item.text}</span>
            </div>
            <span className={`text-sm font-semibold ${isIncome ? 'text-emerald-400' : 'text-red-400'}`}>
              {isIncome ? '+' : '-'}
              {currency}
              {item.amount.toFixed(2)}
            </span>
          </div>
        );
      })}
    </div>
  )}
</div>

        </>
      )}

      {activeTab === 'transactions' && (
        <>
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-xl p-5 mb-6 shadow-xl">
  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
    {language === 'pt' ? 'Novo Lançamento' : 'New Transaction'}
  </p>

          <form onSubmit={handleAdd} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder={t.descriptionPlaceholder}
              required
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2 text-white"
            />
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder={t.amountPlaceholder}
              required
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2 text-white"
            />
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2 text-white"
            >
              <option value="income" className="bg-slate-900 text-white">{t.income}</option>
              <option value="expense" className="bg-slate-900 text-white">{t.expenses}</option>
            </select>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              className={`flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl text-slate-950 cursor-pointer transition-colors duration-300 ${
                justAdded
                  ? 'bg-emerald-500 shadow-lg shadow-emerald-500/40'
                  : currentTheme.primaryBtn
              }`}
            >
              {justAdded ? (
                <><Check className="w-4 h-4" /> Added!</>
              ) : (
                <><Plus className="w-4 h-4" /> Add</>
              )}
            </motion.button>
          </form>
          </div>

          <div className="inline-flex p-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl mb-6">
            {['all', 'income', 'expense'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`relative cursor-pointer transition-colors rounded-lg px-4 py-2 capitalize ${
                  filter === option ? 'text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="relative z-10">
                  {option === 'all' ? t.filterAll : option === 'income' ? t.income : t.expenses}
                </span>
                {filter === option && (
                  <motion.span
                    layoutId="activeFilter"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 ${currentTheme.filterPill} rounded-lg z-0`}
                  />
                )}
              </button>
            ))}
            <button
              type="button"
              onClick={handleExportCSV}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-all cursor-pointer"
            >
              {t.exportCsv}
            </button>
          </div>

          <div className="space-y-3">
<AnimatePresence mode="popLayout">
  {filteredTransactions.length === 0 ? (
    <motion.div
      key="empty-state"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="rounded-2xl border border-dashed border-white/15 bg-slate-900/40 p-10 text-center"
    >
      <p className="text-sm font-medium text-slate-300">
        {language === 'pt'
          ? 'Nenhuma transação encontrada neste filtro.'
          : 'No transactions found for this filter.'}
      </p>
      <p className="text-xs text-slate-500 mt-1">
        {language === 'pt'
          ? 'Adicione um novo lançamento acima ou limpe a busca.'
          : 'Add a new transaction above or clear your search.'}
      </p>
    </motion.div>
  ) : (
    filteredTransactions.map((transaction) => {
      const isIncome = transaction.type === 'income';
      return (
        <motion.div
          key={transaction.id}
          layout
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="flex items-center justify-between bg-slate-900/70 hover:bg-slate-800/80 backdrop-blur-md border border-white/10 hover:border-white/20 rounded-2xl px-5 py-4 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div
              className={`h-10 w-10 rounded-xl flex items-center justify-center border ${
                isIncome
                  ? 'bg-emerald-500/15 border-emerald-500/25 text-emerald-400'
                  : 'bg-red-500/15 border-red-500/25 text-red-400'
              }`}
            >
              {isIncome ? (
                <ArrowUpRight className="w-5 h-5" />
              ) : (
                <ArrowDownRight className="w-5 h-5" />
              )}
            </div>
            <div>
              <p className="font-semibold text-white">{transaction.text}</p>
              <p className={`text-sm font-medium ${isIncome ? 'text-emerald-400' : 'text-red-400'}`}>
                {isIncome ? '+' : '-'}
                {currency}
                {transaction.amount.toFixed(2)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleDelete(transaction.id)}
            className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
            aria-label={`Delete ${transaction.text}`}
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </motion.div>
      );
    })
  )}
</AnimatePresence>

          </div>
        </>
      )}
    </section>
  )
}
