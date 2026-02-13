import { Shield, Lock, FileCheck } from 'lucide-react';

export function TrustBadges() {
    return (
        <section className="py-12 bg-slate-50 dark:bg-navy-950 border-y border-slate-200 dark:border-navy-800">
            <div className="container px-4">
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all cursor-default">
                    <div className="flex items-center gap-3">
                        <Shield className="h-8 w-8 text-navy-700 dark:text-slate-300" />
                        <span className="font-sans font-bold text-lg text-navy-900 dark:text-white">תאימות GDPR</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Lock className="h-8 w-8 text-navy-700 dark:text-slate-300" />
                        <span className="font-sans font-bold text-lg text-navy-900 dark:text-white">הצפנת 256-bit</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <FileCheck className="h-8 w-8 text-navy-700 dark:text-slate-300" />
                        <span className="font-sans font-bold text-lg text-navy-900 dark:text-white">מוסמך משפטית</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
