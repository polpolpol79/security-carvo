import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 z-50 w-full pt-6 px-4 pointer-events-none">
            <div className="container mx-auto flex items-center justify-between" dir="rtl">

                {/* Logo - Right Side */}
                <Link to="/" className="pointer-events-auto flex items-center gap-3 group">
                    <span className="text-black text-3xl font-thin select-none group-hover:text-[#93D929] transition-colors duration-300">/</span>
                    <span className="text-xl font-black tracking-[0.25em] text-black uppercase font-heading">
                        CARVO<span className="text-[#93D929]">DEFENSE</span>
                    </span>
                </Link>

                <nav className="hidden md:flex pointer-events-auto items-center gap-1 bg-[#0D0D0E]/80 backdrop-blur-md border border-white/10 rounded-none px-1 py-1 shadow-2xl">
                    <NavIcon href="#services" label="SERVICES" />
                    <NavIcon href="#process" label="PROTOCOL" />
                    <NavIcon href="/info" label="DATABASE" />
                </nav>

                {/* Actions - Left Side */}
                <div className="pointer-events-auto flex items-center gap-3">
                    <button
                        className="btn-lorica-primary !px-6 !py-2.5 !text-[9px]"
                        onClick={() => window.open('https://wa.me/972500000000', '_blank')}
                    >
                        REPORT_INCIDENT
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden pointer-events-auto p-2 text-white bg-black rounded-none border border-white/10"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-24 right-4 left-4 p-8 bg-[#0D0D0E] border border-white/10 rounded-none md:hidden pointer-events-auto flex flex-col gap-6 shadow-2xl text-center"
                >
                    <a href="#services" className="text-white/60 hover:text-[#93D929] text-xs font-mono uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>SERVICES</a>
                    <a href="#process" className="text-white/60 hover:text-[#93D929] text-xs font-mono uppercase tracking-widest" onClick={() => setIsMenuOpen(false)}>PROTOCOL</a>
                    <a href="https://wa.me/972500000000" className="text-[#93D929] font-black text-xs pt-4 border-t border-white/5 uppercase tracking-[0.2em]" onClick={() => setIsMenuOpen(false)}>EMERGENCY_REPORT</a>
                </motion.div>
            )}
        </header>
    );
}

function NavIcon({ href, label }: { href: string, label: string }) {
    const isInternal = !href.startsWith('#');
    const className = "flex items-center gap-2 px-6 py-2 rounded-none text-[10px] font-mono font-bold text-white/40 hover:text-white hover:bg-white/5 transition-all group tracking-widest";

    if (isInternal) {
        return (
            <Link to={href} className={className}>
                <span className="opacity-0 group-hover:opacity-100 text-[#93D929] transition-opacity">//</span>
                <span>{label}</span>
            </Link>
        )
    }

    return (
        <a href={href} className={className}>
            <span className="opacity-0 group-hover:opacity-100 text-[#93D929] transition-opacity">//</span>
            <span>{label}</span>
        </a>
    )
}
