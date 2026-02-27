import { useEffect, useRef, useState } from "react";

const CircuitBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.matchMedia("(max-width: 768px)").matches);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    useEffect(() => {
        if (isMobile) return; // Strict optimization: No canvas on mobile

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", { alpha: true }); // optimize
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;

        canvas.width = width;
        canvas.height = height;

        const nodes: { x: number, y: number }[] = [];
        const lines: { x1: number, y1: number, x2: number, y2: number, active: boolean, progress: number }[] = [];

        // Grid configuration
        const gridSize = 60; // Larger grid = fewer nodes
        const rows = Math.ceil(height / gridSize);
        const cols = Math.ceil(width / gridSize);

        // Limit nodes - Strict Rule: Max 30
        const maxNodes = 30;
        for (let i = 0; i < maxNodes; i++) {
            const x = Math.floor(Math.random() * cols) * gridSize;
            const y = Math.floor(Math.random() * rows) * gridSize;
            // distinct enough
            if (!nodes.some(n => Math.abs(n.x - x) < 10 && Math.abs(n.y - y) < 10)) {
                nodes.push({ x, y });
            }
        }

        // Generate lines between nearby nodes
        nodes.forEach((node, i) => {
            // Connect to a few nearby nodes
            nodes.slice(i + 1).forEach(other => {
                const dist = Math.hypot(node.x - other.x, node.y - other.y);
                if (dist < 250 && Math.random() > 0.8) {
                    lines.push({
                        x1: node.x, y1: node.y,
                        x2: other.x, y2: other.y,
                        active: false,
                        progress: 0
                    });
                }
            });
        });

        // Animation Loop
        let animationFrameId: number;
        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Draw faint grid
            ctx.strokeStyle = "rgba(25, 73, 149, 0.03)"; // Very subtle
            ctx.lineWidth = 1;
            // Optimization: Draw fewer grid lines or skip if too dense. 
            // Only drawing every 2nd or 3rd could help but simple lines are cheap.
            for (let x = 0; x <= width; x += gridSize) {
                ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
            }
            for (let y = 0; y <= height; y += gridSize) {
                ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
            }

            // Draw Lines
            ctx.lineWidth = 1;
            lines.forEach(line => {
                ctx.strokeStyle = "rgba(25, 73, 149, 0.15)";
                ctx.beginPath();
                ctx.moveTo(line.x1, line.y1);
                ctx.lineTo(line.x2, line.y2);
                ctx.stroke();

                // Animate "electron"
                if (Math.random() > 0.995 && !line.active) { // Lower frequency
                    line.active = true;
                    line.progress = 0;
                }

                if (line.active) {
                    line.progress += 0.01; // slower, smoother
                    if (line.progress >= 1) {
                        line.active = false;
                        line.progress = 0;
                    } else {
                        const curX = line.x1 + (line.x2 - line.x1) * line.progress;
                        const curY = line.y1 + (line.y2 - line.y1) * line.progress;

                        // Draw glowing dot - Strict Rule: Max blur 4px
                        ctx.shadowBlur = 4;
                        ctx.shadowColor = "#194995";
                        ctx.fillStyle = "#60a5fa"; // Light blue
                        ctx.beginPath();
                        ctx.arc(curX, curY, 1.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.shadowBlur = 0;
                    }
                }
            });

            // Draw Nodes
            nodes.forEach(node => {
                ctx.fillStyle = "rgba(25, 73, 149, 0.2)";
                ctx.beginPath();
                ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId); // cleanup
        };

    }, [isMobile]);

    if (isMobile) return null;

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 z-0 pointer-events-none opacity-60"
        />
    );
};

export default CircuitBackground;
