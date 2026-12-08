import { motion } from 'motion/react'
import LiquidGlowButton from './LiquidGlowButton'

const features = [
    {
        title: 'Multi-Currency Ledger',
        description: 'Switch instantly between USD, EUR, GBP, and BRL with clean tabular alignment'
    },
    {
        title: 'Real-Time Cash Flow',
        description: 'Track income, expenses, and net balance live with instant category filtering'
    },
    {
        title: 'Bank-Grade Isolation',
        description: 'Strict Row Level Security ensures your financial records stay private to your account.'
    }
]

export default function FeaturesAndPricing({ onOpenAuth }) {
    
    return (
        <div className="relative z-10">
            <section id="features" className="max-w-5xl mx-auto px-6 py-24">
                <h2 className="text-3xl font-bold text-white text-center mb-12">
                    Built for total financial clarity
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.article
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="rounded-2xl border border-white/10 bg-white/5 p-6"
                        >
                            <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                            <p className="mt-3 text-white/70">{feature.description}</p>
                        </motion.article>
                    ))}
                </div>

            </section>
            <section id="pricing" className="max-w-4x1 mx-auto px-6 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <motion.div className="flex flex-col rounded-2x1 border border-white/10 bg-white/5 backdrop-blur-md p-8">
                    <h3 className='text-x1 font-bold text-white'>Starter</h3>
                    <h3 className="text-3x1 font-bold text-white mt-4">$0<span className='text-sm font-normal text-slate-400'>/ month</span></h3>
                    <ul className="mb-8 mt-6 space-y-2 text-sm text-slate-300">

                       <li>• Up to 50 transactions/month</li>
                       <li>• 4 supported currencies</li>
                       <li>• Real-time balance tracking</li>
                       </ul>
                       <LiquidGlowButton onClick={() => onOpenAuth('signup')}className="py-3 mt-auto w-full cursor-pointer rounded-xl border border-white/15 bg-white/10 py-3 font-semibold text-white hover:bg-white/20 transition-colors py-3">Start Free</LiquidGlowButton>
    
                </motion.div>
                    <motion.div className="flex flex-col rounded-2x1 border border-sky-500/60 bg-slate-900/80 backdrop-blur-md p-8 shadow-lg shadow-sky-500/">
                    <h3 className="text-xl font-bold text-white">Pro</h3>
                     <h3 className="text-3xl font-bold text-white mt-4">$9 <span className="text-sm font-normal text-slate-400">/ month</span></h3>
                      <ul className="mb-8 mt-6 space-y-2 text-sm text-slate-300">
                         <li>• Unlimited transactions</li>
                         <li>• Cloud sync with RLS security</li>
                         <li>• Priority CSV & PDF exports</li>
                         </ul>
                         <LiquidGlowButton onClick={() => onOpenAuth('signup')}className=" py-3 mt-auto w-full cursor-pointer rounded-xl bg-sky-500 py-3 font-semibold text-slate-950 hover:bg-sky-400 transition-colors ">Get Pro</LiquidGlowButton>
                         
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
