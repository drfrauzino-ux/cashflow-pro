import React from 'react';
import { motion } from 'framer-motion';
import { translations } from '../translations';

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
  language = 'en',
  setLanguage,
}) {
  const t = translations[language] || translations.en;

  const currencies = [
    { code: '$', label: '$' },
    { code: '€', label: '€' },
    { code: '£', label: '£' },
    { code: 'R$', label: 'R$' },
  ];

  const accents = [
    { id: 'sky', label: t.skyBlue, dot: 'bg-sky-400' },
    { id: 'amber', label: t.amber, dot: 'bg-amber-400' },
    { id: 'violet', label: t.violet, dot: 'bg-violet-400' },
  ];

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'pt', label: 'Português' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">{t.settingsTitle}</h2>
        <p className="text-sm text-slate-400 mt-1">{t.settingsSubtitle}</p>
      </div>

      {/* Group 1: Appearance, Language & Theme */}
      <section className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">
          {t.appearanceGroup}
        </p>
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-xl divide-y divide-white/10 overflow-hidden">
          {/* Language Switcher */}
          <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">{t.languageLabel}</p>
              <p className="text-xs text-slate-400">{t.languageDesc}</p>
            </div>
            <div className="grid grid-cols-2 bg-slate-950/80 p-1 rounded-xl border border-white/10 min-w-[200px]">
              {languages.map((item) => {
                const active = language === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLanguage && setLanguage(item.code)}
                    className={`relative py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cupertinoLangPill"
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

          {/* Accent Color */}
          <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">{t.accentLabel}</p>
              <p className="text-xs text-slate-400">{t.accentDesc}</p>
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

          {/* Default Currency (Symbols Only) */}
          <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">{t.defaultCurrencyLabel}</p>
              <p className="text-xs text-slate-400">{t.defaultCurrencyDesc}</p>
            </div>
            <div className="grid grid-cols-4 bg-slate-950/80 p-1 rounded-xl border border-white/10 min-w-[200px]">
              {currencies.map((item) => {
                const active = currency === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setCurrency(item.code)}
                    className={`relative py-1.5 text-sm font-bold rounded-lg transition-colors cursor-pointer ${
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

      {/* Group 2: Privacy & Notifications */}
      <section className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">
          {t.privacyGroup}
        </p>
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-xl divide-y divide-white/10 overflow-hidden">
          <div className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">{t.privacyModeLabel}</p>
              <p className="text-xs text-slate-400">{t.privacyModeDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => setHideBalances(!hideBalances)}
              className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer ${
                hideBalances ? 'bg-sky-500' : 'bg-slate-700'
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
              <p className="text-sm font-medium text-white">{t.limitAlertLabel}</p>
              <p className="text-xs text-slate-400">{t.limitAlertDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => setSpendingAlert(!spendingAlert)}
              className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer ${
                spendingAlert ? 'bg-sky-500' : 'bg-slate-700'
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

      {/* Group 3: Account & Security */}
      <section className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">
          {t.accountGroup}
        </p>
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-xl divide-y divide-white/10 overflow-hidden">
          <div className="p-4 flex items-center justify-between text-sm">
            <span className="text-slate-400">{t.authEmailLabel}</span>
            <span className="font-medium text-white">{user?.email}</span>
          </div>
          <div className="p-4 flex items-center justify-between text-sm">
            <span className="text-slate-400">{t.dbProtectionLabel}</span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/20">
              {t.rlsActive}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
