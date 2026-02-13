import { motion } from 'framer-motion';
import { UserCheck, HeartHandshake, Globe2, Clock, Shield } from 'lucide-react';

const features = [
    { icon: Clock, title: "זמינות 24/7", desc: "תמיד יש מישהו ער שמטפל בתיק שלכם, בכל אזור זמן.", color: "text-brand-orange" },
    { icon: HeartHandshake, title: "ניהול ישראלי קפדני", desc: "כתובת אחת ברורה ודיסקרטית בעברית, עם כוח גלובלי מאחוריה.", color: "text-purple-400" },
    { icon: Globe2, title: "רשת גלובלית", desc: "מומחי OSINT ומשפטנים דיגיטליים בארה\"ב, מזרח אירופה ואסיה.", color: "text-blue-400" },
    { icon: Shield, title: "דיסקרטיות מוחלטת", desc: "כל המידע מוצפן ומאובטח בפרוטוקולים צבאיים.", color: "text-green-400" },
];

export function HumanSupport() {
    return (
        <section id="network" className="py-24 relative overflow-hidden bg-transparent border-t border-black/5">
            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 space-y-4"
                >
                    <span className="text-black/40 font-mono text-[10px] uppercase tracking-[0.5em] block">Global Network</span>
                    <h2 className="text-4xl md:text-7xl font-black text-black leading-tight font-heading">
                        רשת מבצעית <span className="bg-[#93D929] px-4">סיסטם</span>
                    </h2>
                </motion.div>

                {/* Split layout */}
                <div className="flex flex-col lg:flex-row items-stretch gap-6 max-w-5xl mx-auto">

                    {/* LEFT: Feature cards */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-[calc(50%-20px)] space-y-3"
                    >
                        <p className="text-white/40 text-[11px] leading-relaxed mb-8 font-mono uppercase tracking-wider" dir="rtl">
                            פשעי סייבר והדלפות לא מכירים גבולות.
                            CARVODEFENSE פועלת במודל של DECENTRALIZED_DEFENSE.
                        </p>
                        {features.map((feat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-lorica p-6 rounded-none border-white/5 group hover:border-[#93D929]/30 transition-all duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <feat.icon className={`h-4 w-4 ${feat.color}`} />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-black text-[11px] uppercase tracking-widest mb-1 font-heading">{feat.title}</h4>
                                        <p className="text-black/50 text-[10px] leading-relaxed font-mono uppercase" dir="rtl">{feat.desc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Center gap */}
                    <div className="hidden lg:block w-[40px]"></div>

                    {/* RIGHT: Glass stat card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-[calc(50%-20px)] flex items-center"
                    >
                        <div className="relative w-full">
                            <div className="relative glass-lorica p-12 text-center space-y-10 rounded-none border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
                                <div className="w-20 h-20 mx-auto rounded-none bg-white/5 border border-white/10 flex items-center justify-center">
                                    <UserCheck className="h-10 w-10 text-[#93D929]" />
                                </div>
                                <div className="space-y-1">
                                    <div className="text-6xl font-black text-black font-heading tracking-tighter">94.7%</div>
                                    <div className="text-black/20 text-[9px] font-mono uppercase tracking-[0.3em]">AVG_SUCCESS_RATE</div>
                                </div>
                                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
                                    <div>
                                        <div className="text-xl font-black text-[#93D929] font-heading">3.2K</div>
                                        <div className="text-[8px] text-black/20 font-mono uppercase">Clients</div>
                                    </div>
                                    <div>
                                        <div className="text-xl font-black text-black/60 font-heading">12+</div>
                                        <div className="text-[8px] text-black/20 font-mono uppercase">Nodes</div>
                                    </div>
                                    <div>
                                        <div className="text-xl font-black text-[#F22613] font-heading">&lt; 2h</div>
                                        <div className="text-[8px] text-black/20 font-mono uppercase">Response</div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => window.open('https://wa.me/972500000000', '_blank')}
                                    className="btn-lorica-primary w-full py-5"
                                >
                                    צור קשר // ESTABLISH_LINK
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
