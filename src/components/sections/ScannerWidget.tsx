import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Lock } from 'lucide-react';

export function ScannerWidget() {
    const [scanning, setScanning] = useState(false);
    const [progress, setProgress] = useState(0);
    const [result, setResult] = useState<'clean' | 'threat' | null>(null);
    const [inputState, setInputState] = useState('');

    const handleScan = () => {
        if (!inputState) return;
        setScanning(true);
        setResult(null);
        setProgress(0);
    };

    useEffect(() => {
        if (scanning) {
            const interval = setInterval(() => {
                setProgress((prev) => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setScanning(false);
                        setResult('threat');
                        return 100;
                    }
                    return prev + 5;
                });
            }, 100);
            return () => clearInterval(interval);
        }
    }, [scanning]);

    return (
        <div className="glass-lorica w-full max-w-2xl mx-auto p-8 rounded-none shadow-2xl space-y-8 relative overflow-hidden" dir="rtl">
            <div className="absolute top-0 right-0 w-2 h-2 bg-[#93D929]" />
            {!scanning && !result ? (
                <>
                    <div className="text-center space-y-2">
                        <Lock className="h-8 w-8 text-[#93D929] mx-auto mb-4" />
                        <h3 className="text-2xl text-white font-black uppercase tracking-tight font-heading">מערכת איתור חשיפות מידע</h3>
                        <p className="text-white/20 text-[9px] uppercase tracking-[0.4em] font-mono">Institutional Defense // Private Pursuit™</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <input
                            type="text"
                            placeholder="הזן מזהה יעד//TARGET_ID"
                            className="flex-1 bg-white/5 backdrop-blur-sm border border-white/10 text-white rounded-none h-14 px-4 focus:outline-none focus:border-[#93D929]/50 transition-all text-right font-mono text-sm"
                            value={inputState}
                            onChange={(e) => setInputState(e.target.value)}
                        />
                        <button onClick={handleScan} className="btn-lorica-primary h-14 px-10">
                            סריקת רשת
                        </button>
                    </div>
                </>
            ) : scanning ? (
                <div className="text-center py-10 space-y-6">
                    <div className="w-12 h-12 border-2 border-white/10 border-t-[#93D929] rounded-none animate-spin mx-auto" />
                    <div className="text-[#93D929] font-black text-xs uppercase tracking-[0.3em] font-mono">סורק נתוני רשת... {progress}%</div>
                    <div className="w-full bg-white/5 h-1 rounded-none overflow-hidden">
                        <motion.div className="h-full bg-[#93D929]" animate={{ width: `${progress}%` }} />
                    </div>
                </div>
            ) : (
                <div className="text-center py-8 space-y-6">
                    <AlertTriangle className="h-12 w-12 text-[#F22613] mx-auto animate-pulse" />
                    <div className="space-y-2">
                        <h3 className="text-2xl font-black text-white uppercase font-heading">זוהו ממצאי סיכון גבוה</h3>
                        <p className="text-[#F22613] text-[10px] font-bold uppercase tracking-[0.3em] font-mono">נמצאו התאמות ב-3 מאגרי מידע חיצוניים</p>
                    </div>
                    <button className="btn-lorica-primary w-full h-14 bg-[#F22613] border-[#F22613] hover:text-[#F22613]">
                        הסרה מיידית // TERMINATE_CONTENT
                    </button>
                </div>
            )}
        </div>
    );
}
