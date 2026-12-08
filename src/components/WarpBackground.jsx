import { motion } from 'motion/react'

export default function WarpBackground({ children }) {
    return (
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950">
            <div className="pointer-events-none absolute inset-0 overflow-hidden [perspective:600px]">
                <div className="absolute inset-x-[-20%] bottom-[-20%] h-[85%] [transform:rotateX(55deg)] [background-image:linear-gradient(to_right,rgba(56,189,248,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.18)_1px,transparent_1px)] [background-size:48px_48px]">
                    <motion.div
                        animate={{ y: ['-100%', '200%'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        className="absolute left-[28%] top-0 h-36 w-[2px] bg-gradient-to-b from-transparent via-sky-400 to-transparent"
                    />
                    <motion.div
                        animate={{ y: ['-100%', '200%'] }}
                        transition={{ duration: 5.5, repeat: Infinity, ease: 'linear', delay: 1.5 }}
                        className="absolute left-[72%] top-0 h-44 w-[2px] bg-gradient-to-b from-transparent via-indigo-400 to-transparent"
                    />
                </div>
            </div>
            <div className="relative z-10">{children}</div>
        </div>
    )
}
