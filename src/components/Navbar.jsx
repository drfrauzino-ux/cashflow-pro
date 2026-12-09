import {Wallet} from 'lucide-react';
import {useState} from 'react';
import {motion} from 'motion/react';
import {supabase} from "../lib/supabase";

import React from 'react';

export default function Navbar({ onOpenAuth, user }) {
  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-5 py-3 rounded-2xl bg-slate-900/75 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/40">
        {/* Logo */}
        <a
          href="#"
          className="font-bold text-lg tracking-tight bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent"
        >
          CashFlow Pro
        </a>

        {/* Links centralizados */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/5">
          <a
            href="#features"
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            Pricing
          </a>
          <a
            href="#demo"
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            Live Demo
          </a>
        </div>

        {/* Botões de ação */}
        <div className="flex items-center gap-2.5">
          {!user && (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/25 active:scale-95 transition-all cursor-pointer"
              >
                Get Started
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
