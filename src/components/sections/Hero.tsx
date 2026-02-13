import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ScannerWidget } from './ScannerWidget';

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const titleY = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const subtitleY = useTransform(scrollYProgress, [0, 1], [0, 100]);

    return (
        <section ref={containerRef} className="relative min-h-[90vh] flex flex-col pt-12 pb-4 overflow-hidden items-center justify-center bg-transparent" dir="ltr">
            {/* High-speed scan line overlay */}
            <div className="bg-scan-line top-0 opacity-5 pointer-events-none" />

            <div className="container px-4 relative z-10 w-full flex flex-col items-center gap-12">

                {/* Hero Title - Precise Steel Style */}
                <div className="text-center relative max-w-7xl mx-auto w-full">
                    {/* The Shield Icon - Sharper & Techy */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="absolute -top-20 left-1/2 -translate-x-1/2 md:-left-12 md:translate-x-0 z-20"
                    >
                        <div className="glass-lorica w-32 h-32 md:w-48 md:h-48 rounded-none flex items-center justify-center p-6 border-white/10 rotate-[-12deg] shadow-2xl group transition-all duration-700 hover:rotate-0">
                            <div className="text-[#93D929] font-black text-5xl md:text-7xl select-none tracking-tighter font-heading shadow-[0_0_20px_rgba(147,217,41,0.3)]">AI</div>
                            <div className="absolute inset-x-10 -bottom-1 h-px bg-gradient-to-r from-transparent via-[#9373D9] to-transparent opacity-60" />
                            <div className="absolute -top-1 right-10 w-2 h-2 rounded-none bg-[#93D929] animate-pulse" />
                        </div>
                    </motion.div>

                    <motion.h1
                        style={{ y: titleY }}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[14vw] md:text-[14rem] font-black text-black leading-[0.7] tracking-[-0.07em] uppercase relative z-10 select-none pb-4 font-heading"
                    >
                        ביטחון <br />
                        <motion.span style={{ y: subtitleY }} className="bg-[#93D929] text-black px-4 block w-fit mx-auto transform -rotate-1">דיגיטלי</motion.span>
                        <span className="text-black block mt-2 relative">
                            ללא פשרות
                        </span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-col md:flex-row items-center justify-between mt-16 gap-12 border-t border-black/10 pt-10"
                    >
                        <div className="text-right space-y-3 max-w-xl" dir="rtl">
                            <p className="text-black text-xl md:text-3xl font-black tracking-tight leading-none uppercase">
                                המבצר הדיגיטלי שלך בעידן ה-AI.
                                <span className="text-black/40 block text-xl font-mono mt-4 uppercase tracking-[0.2em]">Institutional Defense Active</span>
                            </p>
                            <p className="text-black/30 text-sm font-mono uppercase tracking-[0.3em] font-light">
                                Private Pursuit™ // Secure Ops
                            </p>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href="#contact" className="btn-lorica-primary min-w-[200px]">
                                <span>הפעל הגנת רשת</span>
                                <svg className="w-4 h-4 rotate-[-45deg]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                            <a href="#services" className="btn-lorica-secondary min-w-[200px] !text-black !border-black/20 hover:!bg-black/5">
                                פתרונות אבטחה
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Main Dashboard UI - Sharp & Industrial */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 1 }}
                    className="w-full max-w-6xl relative mx-auto"
                >
                    <div className="glass-lorica rounded-none border-white/5 shadow-[0_60px_120px_rgba(0,0,0,0.2)]">
                        {/* Top Bar */}
                        <div className="flex items-center justify-between px-8 py-4 border-b border-white/5 bg-white/[0.02]">
                            <div className="flex gap-2">
                                <div className="w-2 h-2 rounded-none bg-[#F22613]/40"></div>
                                <div className="w-2 h-2 rounded-none bg-[#93D929]/40"></div>
                                <div className="w-2 h-2 rounded-none bg-white/10"></div>
                            </div>
                            <div className="text-xs font-mono text-black/30 tracking-[0.3em] uppercase font-light">
                                SYSTEM://SECURE_NODE.V4 // <span className="text-[#93D929]">ENCRYPTED</span>
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="p-8 md:p-12 min-h-[400px] relative">
                            <ScannerWidget />
                            <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-[#93D929]/20" />
                            <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-[#93D929]/20" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
