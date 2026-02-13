import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Users, Globe, Zap } from 'lucide-react';

const stats = [
    { label: "איומים שנבלמו", value: "24,892", icon: Shield, color: "#F22613", trend: "+12%" },
    { label: "לקוחות מוגנים", value: "1,240", icon: Users, color: "#93D929", trend: "+5%" },
    { label: "מדינות בפעילות", value: "42", icon: Globe, color: "#9373D9", trend: "0%" },
    { label: "זמן תגובה ממוצע", value: "1.2h", icon: Zap, color: "#D9D6D2", trend: "-15%" },
];

export function RealTimeStats() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const headerY = useTransform(scrollYProgress, [0, 1], [-70, 70]);

    return (
        <section ref={containerRef} className="py-24 relative overflow-hidden bg-transparent" id="stats">
            <div className="container mx-auto px-4 relative z-10">
                {/* Massive Header with Parallax */}
                <motion.div
                    style={{ y: headerY }}
                    className="text-center mb-24 space-y-4"
                >
                    <span className="text-black/40 font-mono text-[10px] uppercase tracking-[0.5em] block">Network Status</span>
                    <h2 className="text-7xl md:text-[11rem] font-black text-black uppercase tracking-tighter leading-none font-heading">
                        פעילות <span className="bg-[#93D929] px-4">סיסטם</span>
                    </h2>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-lorica p-8 rounded-none relative group overflow-hidden border-white/5"
                        >
                            <div className="relative z-10 space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="p-3 bg-white/[0.03] border border-white/10 transition-colors duration-500" style={{ color: stat.color }}>
                                        <stat.icon className="h-5 w-5" />
                                    </div>
                                    <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">{stat.trend}</span>
                                </div>

                                <div className="space-y-1 text-right" dir="rtl">
                                    <div className="text-5xl font-black text-white tracking-tighter font-heading">
                                        {stat.value}
                                    </div>
                                    <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest leading-none pt-2">
                                        {stat.label}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Global Status Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-20 glass-lorica py-6 px-10 rounded-full border-[#D9D6D2]/5 flex items-center justify-between max-w-5xl mx-auto"
                >
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#93D929] animate-pulse shadow-[0_0_10px_#93D929]" />
                            <span className="text-[10px] font-mono text-[#93D929] uppercase tracking-[0.2em]">Operational</span>
                        </div>
                        <div className="h-4 w-px bg-[#D9D6D2]/10" />
                        <span className="text-[10px] font-mono text-[#D9D6D2]/40 uppercase tracking-widest">Global Defense Grid Active</span>
                    </div>
                    <div className="text-[10px] font-mono text-[#D9D6D2]/20 uppercase tracking-tighter hidden md:block">
                        SYS: 0x92F1A // NODES: 1,280 // LATENCY: 14MS
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
