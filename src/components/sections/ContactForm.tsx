import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Terminal, Shield } from 'lucide-react';

export function ContactForm() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    urgency: 'normal',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(3);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-transparent border-t border-black/5">
      <div className="container mx-auto max-w-6xl px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 space-y-4"
        >
          <span className="text-black/40 font-mono text-[10px] uppercase tracking-[0.5em] block">Secure Intake Channel</span>
          <h2 className="text-7xl md:text-[9rem] font-black text-black uppercase tracking-tighter leading-none font-heading">
            דיווח <span className="bg-[#93D929] px-4">סיסטם</span>
          </h2>
          <p className="text-black/20 max-w-2xl mx-auto font-mono text-[9px] uppercase tracking-[0.4em]">
            Institutional Cyber Defense // Private Pursuit™
          </p>
        </motion.div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row items-stretch gap-8 max-w-7xl mx-auto">

          {/* LEFT: Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/3 space-y-4"
          >
            <div className="glass-lorica p-8 rounded-none border-white/5 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 border border-white/10">
                  <Shield className="h-5 w-5 text-[#93D929]" />
                </div>
                <h3 className="text-white font-black tracking-tight text-lg uppercase font-heading">סטטוס מוקד</h3>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-none bg-[#93D929] animate-pulse"></div>
                <span className="text-[#93D929] font-mono text-[10px] uppercase tracking-widest">Active & Secured</span>
              </div>

              <p className="text-white/40 text-[10px] leading-relaxed font-mono uppercase tracking-wider">
                Connection encrypted via AES-256. <br />Direct line to operators.
              </p>
            </div>

            <div className="glass-lorica p-8 rounded-none border-white/5 space-y-6">
              <h3 className="text-white/20 font-mono text-[9px] tracking-[0.4em] uppercase">Emergency Priority</h3>
              <div className="space-y-3">
                {[
                  { label: "Standard // 24H", color: "#93D929" },
                  { label: "Urgent // 04H", color: "#9373D9" },
                  { label: "Critical // Immediate", color: "#F22613" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-1.5 h-1.5 rounded-none" style={{ backgroundColor: item.color }} />
                    <span className="text-white/60 text-xs font-mono uppercase tracking-tighter">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-2/3"
          >
            <div className="glass-lorica rounded-none border-white/5 overflow-hidden h-full shadow-[0_40px_80px_rgba(0,0,0,0.6)]">
              {/* Form Toolbar */}
              <div className="flex items-center justify-between px-8 py-4 border-b border-white/5 bg-white/[0.02]">
                <div className="flex items-center gap-4">
                  <Terminal className="h-4 w-4 text-[#93D929]" />
                  <span className="font-mono text-white/20 tracking-[0.4em] text-[10px] uppercase">INTAKE_TERMINAL.v4</span>
                </div>
                <div className="text-[10px] font-mono text-[#93D929] opacity-50">
                  SYSTEM://ONLINE
                </div>
              </div>

              <div className="p-8 md:p-12">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.form
                      key="step1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      onSubmit={(e) => { e.preventDefault(); setStep(2); }}
                      className="space-y-8"
                    >
                      <div className="space-y-3">
                        <label className="block text-[10px] font-mono text-[#93D929] uppercase tracking-[0.3em]">שם מלא // SUBJECT_NAME</label>
                        <input
                          required
                          type="text"
                          className="w-full p-4 rounded-none bg-white/5 backdrop-blur-sm border border-white/10 text-white font-mono focus:border-[#93D929]/50 focus:outline-none transition-all text-right text-sm"
                          placeholder="ENTER_NAME"
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="block text-[10px] font-mono text-[#93D929] uppercase tracking-[0.3em]">טלפון // CONTACT_VOIP</label>
                        <input
                          required
                          type="tel"
                          dir="ltr"
                          className="w-full p-4 rounded-none bg-white/5 backdrop-blur-sm border border-white/10 text-white font-mono focus:border-[#93D929]/50 focus:outline-none transition-all text-right text-sm"
                          placeholder="+972-00-000-0000"
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                      <button type="submit" className="w-full btn-lorica-primary py-4">
                        המשך לסיווג // NEXT_STEP
                      </button>
                    </motion.form>
                  )}

                  {step === 2 && (
                    <motion.form
                      key="step2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      onSubmit={handleSubmit}
                      className="space-y-8"
                    >
                      <div className="space-y-3">
                        <label className="block text-[10px] font-mono text-[#93D929] uppercase tracking-[0.3em]">רמת דחיפות // PRIORITY</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {[
                            { key: 'normal', label: 'STANDARD' },
                            { key: 'urgent', label: 'URGENT' },
                            { key: 'critical', label: 'CRITICAL' },
                          ].map(level => (
                            <button
                              key={level.key}
                              type="button"
                              onClick={() => setFormData({ ...formData, urgency: level.key })}
                              className={`p-4 rounded-none border font-mono text-[10px] uppercase tracking-widest transition-all ${formData.urgency === level.key ? 'border-[#93D929] bg-[#93D929]/20 text-[#93D929]' : 'border-white/10 bg-white/5 backdrop-blur-sm text-white/40 hover:bg-white/10'}`}
                            >
                              {level.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="block text-[10px] font-mono text-[#93D929] uppercase tracking-[0.3em]">דיווח אירוע // REPORT</label>
                        <textarea
                          placeholder="DESCRIBE_INCIDENT"
                          rows={4}
                          className="w-full p-4 rounded-none bg-white/5 backdrop-blur-sm border border-white/10 text-white font-mono focus:border-[#93D929]/50 focus:outline-none transition-all text-right text-sm resize-none"
                        ></textarea>
                      </div>
                      <div className="flex gap-4">
                        <button type="button" onClick={() => setStep(1)} className="px-6 py-4 rounded-none border border-white/10 text-white/40 font-mono text-[10px] uppercase tracking-widest hover:bg-white/5">חזרה</button>
                        <button type="submit" disabled={isSubmitting} className="flex-1 btn-lorica-primary py-4">
                          {isSubmitting ? 'מעבד...' : 'שלח דיווח // EXECUTE'}
                        </button>
                      </div>
                    </motion.form>
                  )}

                  {step === 3 && (
                    <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10 space-y-6">
                      <div className="w-20 h-20 bg-[#93D929]/5 border border-[#93D929]/40 flex items-center justify-center mx-auto">
                        <Check className="h-10 w-10 text-[#93D929]" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-3xl font-black text-white uppercase font-heading tracking-tighter">דיווח נקלט</h3>
                        <p className="text-white/40 font-mono text-[9px] uppercase tracking-widest">
                          CASE_ID: #{Math.floor(Math.random() * 99999)} // STATUS: QUEUED
                        </p>
                      </div>
                      <button onClick={() => setStep(1)} className="text-[10px] font-mono text-[#93D929] uppercase tracking-[0.3em] hover:underline underline-offset-8">
                        פתח דיווח חדש // NEW_REQUEST
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
