import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { User, Briefcase, Eye, Shield, Zap } from 'lucide-react';

const capabilities = [
    {
        icon: User,
        title: "הגנת פרטיות",
        subtitle: "PERSONAL PROTECTION",
        desc: "מחיקת תמונות, סרטונים והדלפות שהופצו ללא אישור. טיפול בטלגרם, וואטסאפ ורשתות חברתיות.",
        side: "left"
    },
    {
        icon: Briefcase,
        title: "ניהול מוניטין",
        subtitle: "REPUTATION MGMT",
        desc: "דחיקת תוצאות שליליות בגוגל, הסרת ביקורות מזויפות וניטור קבוע של שם המותג.",
        side: "right"
    },
    {
        icon: Eye,
        title: "מודיעין סייבר",
        subtitle: "OSINT INTEL",
        desc: "איתור פרופילים מתחזים, סריקת הרשת האפלה וזיהוי איומים מתהווים בזמן אמת.",
        side: "left"
    },
    {
        icon: Shield,
        title: "ניהול משברים",
        subtitle: "CRISIS CONTROL",
        desc: "קצין מקרה צמוד 24/7 לאירועים בפרופיל גבוה. אסטרטגיות בלימה מיידיות.",
        side: "right"
    },
    {
        icon: Zap,
        title: "תגובה מהירה",
        subtitle: "RAPID RESPONSE",
        desc: "צוות חירום זמין מסביב לשעון עם זמן תגובה ממוצע של פחות משעתיים.",
        side: "left"
    },
];

export function DataStory() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const headerY = useTransform(scrollYProgress, [0, 1], [-80, 80]);

    return (
        <section ref={containerRef} className="py-24 relative overflow-hidden bg-transparent border-t border-black/5" id="services">
            <div className="container mx-auto px-4 relative z-10">
                {/* Section Header with Parallax */}
                <motion.div
                    style={{ y: headerY }}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24 space-y-4"
                >
                    <span className="text-black/40 font-mono text-xs uppercase tracking-[0.4em] block">Core Capabilities</span>
                    <h2 className="text-7xl md:text-[10rem] font-black text-black uppercase tracking-tighter leading-[0.8] font-heading">
                        יכולות <span className="bg-[#93D929] px-4">סיסטם</span>
                    </h2>
                    <p className="text-black/30 text-sm max-w-2xl mx-auto font-mono uppercase tracking-[0.3em]" dir="rtl">
                        Institutional Cyber Defense // Private Pursuit™
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="space-y-4 max-w-6xl mx-auto">
                    {capabilities.map((cap, i) => {
                        const isLeft = cap.side === 'left';

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05, duration: 0.5 }}
                                className={`flex ${isLeft ? 'lg:justify-start' : 'lg:justify-end'}`}
                            >
                                <div className="w-full lg:w-[48%] group">
                                    <div className="glass-lorica p-10 rounded-none border-white/5 relative overflow-hidden transition-all duration-500 hover:border-[#93D929]/30">
                                        <div className="flex items-start gap-8">
                                            <div className="p-4 bg-white/5 border border-white/10 text-[#93D929] group-hover:bg-[#93D929]/10 transition-all rounded-none">
                                                <cap.icon className="h-6 w-6" />
                                            </div>
                                            <div className="flex-1 text-right" dir="rtl">
                                                <div className="text-xs font-mono text-[#F22613] mb-2 tracking-[0.2em] uppercase">{cap.subtitle}</div>
                                                <h3 className="text-3xl font-black text-black mb-4 tracking-tighter font-heading">{cap.title}</h3>
                                                <p className="text-black/60 text-base leading-relaxed font-mono uppercase">{cap.desc}</p>
                                            </div>
                                        </div>

                                        {/* Tech Footer in Card */}
                                        <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-none bg-[#93D929] animate-pulse" />
                                                <span className="text-xs font-mono text-[#93D929] uppercase tracking-widest">Active</span>
                                            </div>
                                            <div className="text-xs font-mono text-black/30 tracking-widest uppercase">NODE_0x0{i + 1}</div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
