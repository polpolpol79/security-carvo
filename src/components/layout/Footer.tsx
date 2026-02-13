import { motion } from 'framer-motion';
import { Shield, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export function Footer() {
    return (
        <footer className="relative pt-20 pb-4 overflow-hidden bg-transparent" dir="rtl">
            <div className="container mx-auto px-4 relative z-10">

                {/* Main Footer Container */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="glass-lorica rounded-none p-10 md:p-16 max-w-6xl mx-auto shadow-2xl border-white/5"
                >
                    <div className="grid md:grid-cols-4 gap-12 text-right">
                        {/* Brand & Mission */}
                        <div className="col-span-2 space-y-8 text-right md:text-right">
                            <div className="flex items-center gap-4 justify-start md:justify-end">
                                <span className="text-xl font-black tracking-widest text-white uppercase font-heading">
                                    CARVO<span className="text-[#93D929]">DEFENSE</span>
                                </span>
                            </div>
                            <p className="text-white/40 text-[11px] max-w-md leading-relaxed font-mono uppercase tracking-wider">
                                המדרגה הבאה בהגנת מוניטין וסייבר אישי. אנו משלבים מודיעין גלוי, טכנולוגיית מניפולציה דיגיטלית ואכיפה להסרת תוכן מהירה.
                            </p>
                            <div className="flex gap-4 justify-start md:justify-end">
                                <a href="https://wa.me/972500000000" className="p-3 bg-white/5 border border-white/10 text-[#93D929] hover:bg-[#93D929]/10 transition-all">
                                    <Phone className="h-5 w-5" />
                                </a>
                                <a href="mailto:support@carvo.co.il" className="p-3 bg-white/5 border border-white/10 text-white/40 hover:text-white transition-all">
                                    <Mail className="h-5 w-5" />
                                </a>
                            </div>
                        </div>

                        {/* Quick Navigation */}
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-mono text-[#93D929] uppercase tracking-[0.4em] font-bold">Protocol Nodes</h4>
                            <ul className="space-y-3">
                                {['NETWORK_DEFENSE', 'CONTENT_TERMINATION', 'PRIVATE_PURSUIT', 'INCIDENT_RESPONSE'].map((link, idx) => (
                                    <li key={idx} className="group">
                                        <a href="#" className="text-white/40 hover:text-[#93D929] transition-all flex items-center justify-end gap-2 text-[10px] font-mono tracking-widest">
                                            <span>{link}</span>
                                            <ArrowRight className="h-2 w-2 opacity-0 group-hover:opacity-100 -rotate-180 transition-all" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Headquarters */}
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-mono text-white/20 uppercase tracking-[0.4em]">Operations HQ</h4>
                            <div className="bg-white/[0.02] rounded-none p-6 border border-white/5 space-y-4">
                                <div className="flex items-center gap-3 justify-end font-mono text-[10px] text-white/40 tracking-tight">
                                    <span>TEL_AVIV_INTL_HUB</span>
                                    <MapPin className="h-3 w-3 text-[#93D929]" />
                                </div>
                                <div className="flex items-center gap-3 justify-end text-white font-black font-heading">
                                    <span className="text-lg tracking-widest">*9999</span>
                                    <Shield className="h-4 w-4 text-[#93D929]" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Legal */}
                    <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row-reverse justify-between items-center gap-6">
                        <div className="text-[9px] font-mono text-white/20 uppercase tracking-[0.5em]">
                            © {new Date().getFullYear()} CARVODEFENSE_SYS.v1.2 // OPS_STATION
                        </div>
                        <div className="flex gap-8 text-[9px] font-mono uppercase tracking-[0.2em] text-white/20">
                            <a href="#" className="hover:text-white transition-colors">Privacy_Protocol</a>
                            <a href="#" className="hover:text-white transition-colors">Legal_Notice</a>
                            <span className="text-[#93D929]">STATIONED_IN_IL 🇮🇱</span>
                        </div>
                    </div>
                </motion.div>

                <div className="h-12" />
            </div>
        </footer>
    );
}
