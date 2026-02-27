import { useEffect, useRef } from "react";

interface DataStreamProps {
    className?: string;
}

const DataStream = ({ className = "" }: DataStreamProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const chars = "01";
        const columns = Math.floor(canvas.width / 40); // Reduced density
        const drops: number[] = new Array(columns).fill(0).map(() => Math.random() * -50);
        const speeds: number[] = new Array(columns).fill(0).map(() => 0.3 + Math.random() * 0.7);

        let lastTime = 0;
        const fps = 30; // Limit to 30 FPS instead of 60
        const frameInterval = 1000 / fps;

        const animate = (currentTime: number) => {
            const deltaTime = currentTime - lastTime;

            if (deltaTime >= frameInterval) {
                lastTime = currentTime - (deltaTime % frameInterval);

                ctx.fillStyle = "hsla(222, 47%, 5%, 0.08)";
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                for (let i = 0; i < columns; i++) {
                    const char = chars[Math.floor(Math.random() * chars.length)];
                    const x = i * 40;
                    const y = drops[i] * 24;

                    const progress = drops[i] / (canvas.height / 24);
                    const alpha = Math.max(0, 0.15 - progress * 0.1);

                    ctx.font = "12px JetBrains Mono, monospace";
                    ctx.fillStyle = `hsla(205, 100%, 62%, ${alpha})`;
                    ctx.fillText(char, x, y);

                    // Leading bright character
                    ctx.fillStyle = `hsla(205, 100%, 80%, ${alpha * 2})`;
                    ctx.fillText(char, x, y);

                    drops[i] += speeds[i];

                    if (y > canvas.height && Math.random() > 0.98) {
                        drops[i] = Math.random() * -20;
                    }
                }
            }

            animRef.current = requestAnimationFrame(animate);
        };
        animRef.current = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animRef.current);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className={`absolute inset-0 w-full h-full pointer-events-none opacity-30 ${className}`}
        />
    );
};

export default DataStream;
