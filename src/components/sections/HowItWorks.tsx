import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Search, Globe, Shield, CheckCircle } from 'lucide-react';

const steps = [
    {
        icon: Search,
        title: "סריקה וזיהוי",
        subtitle: "PHASE 01 // DETECTION",
        desc: "חשיפת מקור האיום, איתור המפיצים וניתוח טביעת הרגל הדיגיטלית של התוכן הפוגעני.",
        side: "left"
    },
    {
        icon: Shield,
        title: "בלימה מבצעית",
        subtitle: "PHASE 02 // CONTAINMENT",
        desc: "הפעלת פרוטוקולי הסרה מיידיים מול פלטפורמות, ספקי אחסון ומנועי חיפוש.",
        side: "right"
    },
    {
        icon: Globe,
        title: "ניקוי גלובלי",
        subtitle: "PHASE 03 // ERADICATION",
        desc: "וידוא הסרה מלאה מכל ה-Cache, מחיקת עקבות והטמעת הגנה אקטיבית למניעת העלאה חוזרת.",
        side: "left"
    },
];

export function HowItWorks() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const headerY = useTransform(scrollYProgress, [0, 1], [-80, 80]);

    return (
        <section ref={containerRef} className="py-24 relative bg-transparent overflow-hidden" id="process">
            <div className="container mx-auto px-4 relative z-10">
                {/* Header with Parallax */}
                <motion.div
                    style={{ y: headerY }}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24 space-y-4"
                >
                    <span className="text-black/40 font-mono text-[10px] uppercase tracking-[0.5em] block">Operational Workflow</span>
                    <h2 className="text-7xl md:text-[9rem] font-black text-black uppercase tracking-tighter leading-none font-heading">
                        פרוטוקול <span className="bg-[#93D929] px-4">הפעלה</span>
                    </h2>
                </motion.div>

                {/* Steps */}
                <div className="relative space-y-12">
                    {steps.map((step, i) => {
                        const isLeft = i % 2 === 0;

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className={`flex ${isLeft ? 'justify-start' : 'justify-end'}`}
                            >
                                <div className="w-full md:w-[60%] lg:w-[45%]">
                                    <div className="glass-lorica p-12 rounded-none border-white/5 relative group transition-all duration-500 hover:border-[#93D929]/40 overflow-hidden">
                                        <div className="absolute top-4 left-4 text-[10rem] font-black text-black/[0.03] select-none font-mono tracking-tighter leading-none">
                                            {i + 1}
                                        </div>

                                        <div className="relative z-10 flex flex-col items-center text-center">
                                            <div className="w-20 h-20 bg-white/[0.02] border border-white/10 rounded-none flex items-center justify-center text-[#93D929] mb-8 group-hover:bg-[#93D929]/10 transition-all duration-500">
                                                <step.icon className="h-8 w-8" />
                                            </div>

                                            <div className="text-[10px] font-mono text-[#F22613] mb-3 tracking-[0.4em] uppercase">{step.subtitle}</div>
                                            <h3 className="text-4xl font-black text-black mb-6 tracking-tighter font-heading">{step.title}</h3>
                                            <p className="text-black/50 text-sm font-mono leading-relaxed max-w-sm uppercase" dir="rtl">
                                                {step.desc}
                                            </p>

                                            <div className="mt-10 flex items-center gap-3 px-6 py-2 bg-black/5 rounded-none border border-black/10">
                                                <CheckCircle className="h-4 w-4 text-[#93D929]" />
                                                <span className="text-[9px] font-mono text-black/40 tracking-[0.2em] uppercase">SYSTEM_READY</span>
                                            </div>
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
