import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export function GlobalTimeline() {
    const { scrollYProgress } = useScroll();

    // PHYSICS: Smooth scroll tracking for the aura
    const smoothScroll = useSpring(scrollYProgress, { damping: 50, stiffness: 40 });

    // Position of the Aura (follows scroll)
    const glowY = useTransform(smoothScroll, [0, 1], ["0%", "100%"]);

    // Shifting colors for a "Living Light" effect
    const glowColor = useTransform(
        smoothScroll,
        [0, 0.3, 0.6, 1],
        [
            "rgba(255, 102, 0, 0.25)", // Orange (Hero)
            "rgba(168, 85, 247, 0.2)",  // Purple (Services)
            "rgba(139, 92, 246, 0.15)", // Violet (Process)
            "rgba(52, 211, 153, 0.18)"  // Emerald (Success)
        ]
    );

    return (
        <div className="fixed inset-0 z-[1] hidden lg:block pointer-events-none overflow-hidden">
            {/* 
               PURE LIQUID AURA
               No lines, No axis, No bullets. Only the "Atmosphere" that illuminates the background 
               of the active scrolling area. This creates the "lighting behind cards" the user enjoys.
            */}
            <motion.div
                style={{
                    top: glowY,
                    backgroundColor: glowColor,
                    left: '50%',
                    translateX: '-50%',
                    translateY: '-50%',
                    opacity: useTransform(smoothScroll, [0, 0.05, 0.95, 1], [0, 0.6, 0.6, 0])
                }}
                className="absolute w-[140vw] h-[110vh] rounded-[100%] blur-[260px] mix-blend-screen"
            />
        </div>
    );
}
