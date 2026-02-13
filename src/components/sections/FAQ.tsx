import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircle } from 'lucide-react';

const faqs = [
    {
        question: "האם אתם פורצים לחשבון של המפרסם ומוחקים את התמונה?",
        answer: "חד משמעית לא. אנחנו פועלים אך ורק בדרכים חוקיות ('White Hat'). פריצה היא עבירה פלילית. אנחנו משתמשים בכלים טכנולוגיים ומשפטיים כדי לאלץ את הפלטפורמה להסיר את התוכן.",
        side: "left"
    },
    {
        question: "האם אתם מתחייבים ל-100% הצלחה?",
        answer: "בעולם הדיגיטלי אין 100%, ומי שמבטיח לכם את זה – משקר. אנחנו מתחייבים ל-100% מאמץ, שימוש בכלים המתקדמים ביותר, ותשלום הוגן המבוסס על אבני דרך.",
        side: "right"
    },
    {
        question: "כמה זמן זה לוקח?",
        answer: "מקרים פשוטים נפתרים תוך 24-48 שעות. מקרים מורכבים של ניהול מוניטין בגוגל יכולים לקחת מספר שבועות. תקבלו הערכת זמנים מדויקת לאחר הבדיקה הראשונית.",
        side: "left"
    },
    {
        question: "מה עולה השירות?",
        answer: "המחיר משתנה בהתאם למורכבות המקרה. אנחנו מציעים הערכה ראשונית חינמית ושקופות מלאה לגבי העלויות לפני תחילת העבודה. תשלום מבוסס על אבני דרך.",
        side: "right"
    },
    {
        question: "האם הטיפול דיסקרטי?",
        answer: "דיסקרטיות מוחלטת היא ערך ליבה שלנו. כל המידע מוצפן, התקשורת מאובטחת, ואנחנו לא חושפים את זהות לקוחותינו בשום שלב.",
        side: "left"
    }
];

export function FAQ() {
    return (
        <section id="faq" className="py-24 relative overflow-hidden bg-transparent">
            <div className="container mx-auto max-w-5xl px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 space-y-4"
                >
                    <span className="text-[#93D929] font-mono text-[10px] uppercase tracking-[0.5em] block">Inquiry Terminal</span>
                    <h2 className="text-4xl md:text-7xl font-black text-black uppercase font-heading">
                        שאלות <span className="bg-[#93D929] px-4">נפוצות</span>
                    </h2>
                </motion.div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <FAQItem question={faq.question} answer={faq.answer} />
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <button
                        onClick={() => window.open('https://wa.me/972500000000', '_blank')}
                        className="btn-lorica-secondary inline-flex gap-4 mx-auto !text-black !border-black/20 hover:!bg-black/5"
                    >
                        <MessageCircle className="h-4 w-4 text-[#93D929]" />
                        פתח כרטיס תמיכה בוואטסאפ // OPEN_TICKET
                    </button>
                </motion.div>
            </div>
        </section>
    );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`transition-all duration-300 rounded-none border ${isOpen ? 'border-[#93D929]/40 bg-white/10 backdrop-blur-md shadow-lg shadow-[#93D929]/5' : 'glass-lorica border-white/5'}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 text-right transition-colors"
                dir="rtl"
            >
                <div className="flex items-center gap-4">
                    <span className="text-[#93D929] font-mono text-xs opacity-40">{isOpen ? '//' : '>'}</span>
                    <span className="font-bold text-black text-lg tracking-tight">{question}</span>
                </div>
                <span className={`p-1 transition-all flex-shrink-0 ${isOpen ? 'text-[#93D929] rotate-180' : 'text-black/30'}`}>
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="px-10 pb-6 text-black/60 text-sm leading-relaxed border-t border-black/5 pt-6 font-mono" dir="rtl">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
