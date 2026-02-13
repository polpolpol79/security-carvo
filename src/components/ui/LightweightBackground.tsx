import { useEffect, useRef } from 'react';

export function LightweightBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const draw = () => {
            // Dark gradient base
            const bgGradient = ctx.createRadialGradient(
                canvas.width / 2, canvas.height * 0.3, 0,
                canvas.width / 2, canvas.height * 0.3, canvas.width * 0.8
            );
            bgGradient.addColorStop(0, '#1a1a1a');
            bgGradient.addColorStop(0.5, '#121212');
            bgGradient.addColorStop(1, '#0D0D0D');
            ctx.fillStyle = bgGradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Spotlight beam effect (Pulsing)
            const pulse = 0.5 + Math.sin(Date.now() * 0.001) * 0.2;
            const spotGradient = ctx.createRadialGradient(
                canvas.width / 2, 0, 0,
                canvas.width / 2, canvas.height * 0.6, canvas.width * 0.7
            );
            spotGradient.addColorStop(0, `rgba(139, 92, 246, ${0.15 * pulse})`); // Purple
            spotGradient.addColorStop(0.4, `rgba(255, 102, 0, ${0.08 * pulse})`); // Orange
            spotGradient.addColorStop(0.8, 'rgba(255, 102, 0, 0.01)');
            spotGradient.addColorStop(1, 'transparent');

            ctx.globalCompositeOperation = 'screen';
            ctx.fillStyle = spotGradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.globalCompositeOperation = 'source-over';

            // Add very subtle "mesh" or "grain" for texture instead of particles
            ctx.fillStyle = 'rgba(255, 255, 255, 0.005)';
            for (let i = 0; i < 100; i++) {
                const x = (Math.sin(i + Date.now() * 0.0001) + 1) * 0.5 * canvas.width;
                const y = (Math.cos(i * 1.5 + Date.now() * 0.0001) + 1) * 0.5 * canvas.height;
                ctx.beginPath();
                ctx.arc(x, y, 0.5, 0, Math.PI * 2);
                ctx.fill();
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        draw();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 w-full h-full pointer-events-none"
        />
    );
}
