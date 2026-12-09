
import Lenis from "lenis";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import WarpBackground from './components/WarpBackground';
import Navbar from "./components/Navbar";
import LiveDashboard from './components/LiveDashboard';
import {useEffect, useRef, useState} from 'react';
import AuthModal from './components/AuthModal';
import FeaturesAndPricing from "./components/FeaturesAndPricing";
import LiquidGlowButton from "./components/LiquidGlowButton";
import {supabase} from './lib/supabase';
import AppLayout from './components/AppLayout';

export default function App() {
  const [activeTab , setActiveTab] = useState('overview');
const [accentColor, setAccentColor] = useState(() => {
  return localStorage.getItem('cashflow_accent') || 'sky';
  });
    const [language, setLanguage] = useState(() => {
    return localStorage.getItem('cashflow_lang') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('cashflow_lang', language);
  }, [language]);


useEffect(() => {
  localStorage.setItem('cashflow_accent', accentColor);
}, [accentColor]);

  const containerRef = useRef(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState('signin');
  function handleOpenAuth(mode){setAuthMode(mode);
  setAuthOpen(true);
  }

  useEffect(() => {
    const lenis = new Lenis();
    const update = (time) => lenis.raf(time * 1000);

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      
      lenis.destroy();
    };
  }, []);
  useEffect(() => {
  if (!supabase) {
    setAuthLoading(false);
    return;
  }

  supabase.auth.getSession().then(({ data: { session } }) => {
    setUser(session?.user ?? null);
    setAuthLoading(false);
  });

  const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
    setUser(session?.user ?? null);
  });

  return () => subscription.unsubscribe();
}, []);


  useGSAP(
    () => {
      gsap.from(".animar", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
      });
    },
    { scope: containerRef },
  );
  if (authLoading) {
    return(
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-sky-400 font-medium">
        Loading CashFlow
      </div>
    );
  }
if (user) {
  return (
    <AppLayout
      user={user}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      accentColor={accentColor}
      language={language}
    >
      <LiveDashboard
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        accentColor={accentColor}
        setAccentColor={setAccentColor}
        language={language}
        setLanguage={setLanguage}
      />
    </AppLayout>
  );
}

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-950 text-white">
      <Navbar onOpenAuth={handleOpenAuth} user={user} />
     
      <WarpBackground>
      <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
        <span className="animar mb-6 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-sm text-sky-400">
          Global Personal Finance SaaS
        </span>
        <h1 className="animar max-w-3xl text-5xl font-bold md:text-6xl">
          Master your money with CashFlow
        </h1>
        <p className="animar mt-5 max-w-xl text-lg text-slate-300">
          Track income, expenses, and multi-currency balances in USD, EUR, GBP,
          and BRL.
        </p>
        <div className="animar mt-8 flex gap-4">
          <LiquidGlowButton
            type="button"
            onClick={() => handleOpenAuth('signup')}
            className="cursor-pointer rounded-xl bg-sky-500 px-6 py-3 font-bold text-slate-950 hover:bg-sky-400"
          >
            Get Started Free
          </LiquidGlowButton>
          <a
            href="#demo"
            className="cursor-pointer rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 font-medium text-white hover:bg-slate-800"
          >
            Live Demo
          </a>
        </div>
      </section>
      </WarpBackground>
      <LiveDashboard user={user} />
      <FeaturesAndPricing onOpenAuth={handleOpenAuth} />
      <footer className="relative z-10 border-t border-white/10 bg-slate-950/60 backdrop-blur-md py-10 px-6 text-center text-sm text-slate-400">
      <p className="text-slate-300 font-medium">7-Day Money-Back Guarantee Secure Cloud Sync</p>
      <div className="mt-3 flex flex-wrap justify-center gap-6"><span>Privacy Policy</span>
      <span>Terms of Service</span>
      <p className="mt-4 text-xs text-slate-500">CashFlow Pro. All rights reserved.</p>
      </div>
      </footer>
      <AuthModal
        key={authOpen ? authMode : 'closed'}
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        initialMode={authMode}
      />
    </div>
  );
}