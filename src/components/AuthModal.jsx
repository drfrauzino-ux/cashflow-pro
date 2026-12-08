import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X, Eye, EyeOff, ShieldCheck, AlertTriangle } from 'lucide-react'
import {supabase} from "../lib/supabase";

export default function AuthModal({ isOpen, onClose, initialMode = 'signin' }) {
    const [mode, setMode] = useState(initialMode);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [lockedUntil, setLockedUntil] = useState(null);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setSuccessMessage('');

        if (lockedUntil && Date.now() < lockedUntil) {
            setError('Too many attempts. Wait 30 seconds before trying again.');
            return;
        }

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
        const passwordStrong =
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[0-9]/.test(password);

        if (!emailValid || !passwordStrong) {
            const nextAttempts = attempts + 1;
            setAttempts(nextAttempts);

            if (nextAttempts >= 3) {
                setLockedUntil(Date.now() + 30000);
            }

            setError(
                !emailValid
                    ? 'Please enter a valid email address.'
                    : 'Password must have at least 8 characters, 1 uppercase letter, and 1 number.'
            );
            return;
        }

        setAttempts(0);
        setLockedUntil(null);
        if (!supabase) {
            setError('Supabase is not configured.');
            return;
        }
        setLoading(true);
try {
  const { error: authError } =
    mode === 'signin'
      ? await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })
      : await supabase.auth.signUp({
          email: email.trim(),
          password,
        });

  if (authError) {
    setError(authError.message);
    return;
  }

  setSuccessMessage(
    mode === 'signin'
      ? 'Signed in successfully!'
      : 'Account created! Check your email or sign in.'
  );
  setTimeout(() => onClose(), 900);
} finally {
  setLoading(false);
}

    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) onClose();
                    }}
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 relative shadow-2xl"
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
                            aria-label="Close"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium mb-4">
                            <ShieldCheck className="w-4 h-4" />
                            End-to-End Protected
                        </div>

                        <h2 className="text-2xl font-bold text-white mb-6">
                            {mode === 'signin'
                                ? 'Sign in to CashFlow'
                                : 'Create your CashFlow account'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm text-slate-300 mb-1.5">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="your@example.com"
                                    required
                                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-sky-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-slate-300 mb-1.5">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        placeholder="Min. 8 chars, 1 uppercase, 1 number"
                                        required
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 pr-11 text-white focus:outline-none focus:border-sky-500"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((visible) => !visible)}
                                        className="absolute right-3 top-3.5 text-slate-400 hover:text-white cursor-pointer"
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    >
                                        {showPassword
                                            ? <EyeOff className="w-5 h-5" />
                                            : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div className="flex gap-2 items-start rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                                    <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                                    {error}
                                </div>
                            )}

                            {successMessage && (
                                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                                    {successMessage}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold py-3 rounded-xl cursor-pointer transition"
                            >
                                {loading ? 'Please wait...' : mode === 'signin' ? 'Sign in' : 'Create Account'}
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    setMode((currentMode) =>
                                        currentMode === 'signin' ? 'signup' : 'signin'
                                    )
                                }
                                className="w-full text-sm text-slate-400 hover:text-white cursor-pointer"
                            >
                                {mode === 'signin'
                                    ? 'Need an account? Create one'
                                    : 'Already have an account? Sign in'}
                            </button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}