import {Wallet} from 'lucide-react';
import {useState} from 'react';
import {motion} from 'motion/react';
import {supabase} from "../lib/supabase";


export default function Navbar ({onOpenAuth, user}) {
    const [hoveredLink, setHoveredLink] = useState(null);
    const navLinks = [
        {href: '#features', label:'Features'},
        { href: '#demo', label:'Live Demo'},
        { href:'#pricing', label: 'Pricing'},
    ];
    return(
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xl text-white">
                   
                    <Wallet className="w-6 h-6 text-sky-400" />
                    <span>CashFlow</span>
                </div>
                <nav
                 onMouseLeave={() => setHoveredLink(null)}
                className="hidden md:flex items-center gap-1 rounded-x1 border border-white/10 bg-white/5 p-1 text-sm text-slate-300"
                 >
                   {navLinks.map((link) => (
  <a
    key={link.href}
    href={link.href}
    onMouseEnter={() => setHoveredLink(link.href)}
    className="relative px-3.5 py-1.5 rounded-lg transition-colors hover:text-white"
  >
    {hoveredLink === link.href && (
      <motion.span
        layoutId="navPill"
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        className="absolute inset-0 rounded-lg bg-sky-500/20 border border-sky-400/30 z-0"
      />
    )}
    <span className="relative z-10">{link.label}</span>
  </a>
))}
                </nav>
                <div className="flex items-center gap-3">
                    {user ? (
                        <>
                            <span className="hidden sm:inline text-xs text-slate-300 truncate max-w-[160px]">
                                {user.email}
                            </span>
                            <button
                                type="button"
                                onClick={() => supabase?.auth.signOut()}
                                className="px-3.5 py-2 rounded-lg text-sm font-medium border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
                            >
                                Sign Out
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                            onClick={() => onOpenAuth('signin')}
                                className="text-sm text-slate-300 hover:text-white transition-colors"
                            >
                                Sign In
                            </button>
                            <button
                                onClick={() => onOpenAuth('signup')}
                                className="px-4 py-2 rounded-lg text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors"
                            >
                                Get Started
                            </button>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}                 
