import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface HoloIconProps {
    icon: LucideIcon;
    color?: string;
    size?: 'sm' | 'md' | 'lg';
}

export function HoloIcon({ icon: Icon, color = 'text-neon-blue', size = 'md' }: HoloIconProps) {
    const sizeClasses = {
        sm: 'w-12 h-12',
        md: 'w-20 h-20',
        lg: 'w-32 h-32'
    };

    const iconSizes = {
        sm: 20,
        md: 32,
        lg: 48
    };

    return (
        <div className={`relative flex items-center justify-center ${sizeClasses[size]} mx-auto`}>
            {/* Rotating Rings */}
            <motion.div
                className="absolute inset-0 border border-current opacity-20 rounded-full"
                style={{ color: 'inherit' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                className="absolute inset-1 border border-dashed border-current opacity-30 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />

            {/* Hexagon Background */}
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                className={`absolute inset-0 bg-${color.replace('text-', '')}/5 blur-xl rounded-full`}
            />

            {/* The Icon */}
            <motion.div
                whileHover={{ scale: 1.1 }}
                className={`relative z-10 ${color} drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]`}
            >
                <Icon size={iconSizes[size]} strokeWidth={1.5} />
            </motion.div>

            {/* Scanning Effect */}
            <motion.div
                className="absolute w-full h-[1px] bg-current opacity-50 top-1/2 left-0"
                animate={{ top: ['0%', '100%', '0%'], opacity: [0, 1, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
        </div>
    );
}
