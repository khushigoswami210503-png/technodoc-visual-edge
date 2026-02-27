import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Helper to determine target color based on current route
const getTargetColor = (pathname: string) => {
    if (pathname === '/' || pathname === '') return { r: 14, g: 165, b: 233 }; // Soft Blue (#0ea5e9)
    if (pathname.includes('services')) return { r: 168, g: 85, b: 247 }; // Purple (#a855f7)
    if (pathname.includes('about')) return { r: 16, g: 185, b: 129 }; // Green (#10b981)
    if (pathname.includes('security')) return { r: 16, g: 185, b: 129 }; // Green
    if (pathname.includes('contact')) return { r: 245, g: 158, b: 11 }; // Amber (#f59e0b)
    if (pathname.includes('faq')) return { r: 6, g: 182, b: 212 }; // Cyan (#06b6d4)
    if (pathname.includes('blog')) return { r: 236, g: 72, b: 153 }; // Pink (#ec4899)

    // Default fallback
    return { r: 14, g: 165, b: 233 };
};

// Detect low-end devices to apply frame limits or particle reduction
const isLowPerformanceDevice = () => {
    // Basic heuristic: check logical cores or detect mobile width
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const isLowConcurrency = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    return isMobile || isLowConcurrency;
};

class Drop {
    x: number;
    y: number;
    z: number;
    speed: number;
    fontSize: number;
    length: number;
    chars: string[];

    constructor(canvasWidth: number, canvasHeight: number) {
        this.reset(canvasWidth, canvasHeight);
        // Scramble initial Y positions so they don't all start at the top
        this.y = Math.random() * canvasHeight - canvasHeight;
    }

    reset(canvasWidth: number, canvasHeight: number) {
        this.z = Math.random() * 0.6 + 0.4; // Depth: 0.4 to 1.0
        this.fontSize = Math.floor(this.z * 14) + 12; // 12px to 26px
        this.x = Math.random() * canvasWidth;
        this.y = -this.fontSize * (Math.random() * 5 + 1); // Start slightly above viewport
        this.speed = (Math.random() * 6 + 3) * this.z; // 3.0 to 9.0 scaled by z-depth
        this.length = Math.floor(Math.random() * 10) + 6; // Tail length (optimized, shorter)
        this.chars = Array.from({ length: this.length }, () => (Math.random() > 0.5 ? "1" : "0"));
    }

    update(canvasHeight: number, canvasWidth: number) {
        this.y += this.speed;

        // Randomly flip ONE character sometimes to create a flickering cyber effect (low cost)
        if (Math.random() < 0.05) {
            const idx = Math.floor(Math.random() * this.length);
            this.chars[idx] = this.chars[idx] === "1" ? "0" : "1";
        }

        // Reset drop if tail clears the bottom
        if (this.y - this.length * this.fontSize > canvasHeight) {
            this.reset(canvasWidth, canvasHeight);
        }
    }
}

const BinaryRainBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const location = useLocation();

    // Core animation refs
    const dropsRef = useRef<Drop[]>([]);
    const animRef = useRef<number>(0);
    const lastTimeRef = useRef<number>(0);
    const isVisibleRef = useRef<boolean>(true);

    // Color transition state
    const currentColorRef = useRef({ r: 14, g: 165, b: 233 });
    const targetColorRef = useRef({ r: 14, g: 165, b: 233 });

    useEffect(() => {
        targetColorRef.current = getTargetColor(location.pathname);
    }, [location.pathname]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Optimizations: get optimal context to avoid alpha blending overhead if background is fully opaque
        // In this case, we need alpha because it's rendering over the React roots.
        const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
        if (!ctx) return;

        const isLowEnd = isLowPerformanceDevice();
        // Target 30fps for mobile/low-end, 60fps for desktop
        const frameInterval = isLowEnd ? 1000 / 30 : 1000 / 60;

        let canvasWidth = window.innerWidth;
        let canvasHeight = window.innerHeight;

        const resize = () => {
            canvasWidth = window.innerWidth;
            canvasHeight = window.innerHeight;
            canvas.width = canvasWidth;
            canvas.height = canvasHeight;

            // Adaptive object pooling to prevent memory thrashing
            const density = isLowEnd ? 40 : 20; // PX per drop. Higher = fewer drops
            const maxDrops = isLowEnd ? 40 : 90;
            const targetCount = Math.min(maxDrops, Math.floor(canvasWidth / density));

            // Pool: add new objects or shrink active count
            if (dropsRef.current.length < targetCount) {
                const adding = targetCount - dropsRef.current.length;
                for (let i = 0; i < adding; i++) {
                    dropsRef.current.push(new Drop(canvasWidth, canvasHeight));
                }
            } else if (dropsRef.current.length > targetCount) {
                dropsRef.current.length = targetCount; // truncate pool
            }
        };

        // ResizeObserver is often more performant than listening to the window resize event directly
        let resizeTimeout: ReturnType<typeof setTimeout>;
        const handleResizeThrottled = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(resize, 100);
        };
        window.addEventListener("resize", handleResizeThrottled);

        // Handle tab visibility to pause Animation Frame and prevent background drain
        const handleVisibilityChange = () => {
            isVisibleRef.current = !document.hidden;
            if (isVisibleRef.current) {
                lastTimeRef.current = performance.now();
                animRef.current = requestAnimationFrame(animate);
            }
        };
        document.addEventListener("visibilitychange", handleVisibilityChange);

        resize(); // Initial setup

        const animate = (time: number) => {
            if (!isVisibleRef.current) return;

            // Frame throttling for lower power consumption gracefully
            const deltaTime = time - lastTimeRef.current;
            if (deltaTime < frameInterval) {
                animRef.current = requestAnimationFrame(animate);
                return;
            }
            lastTimeRef.current = time - (deltaTime % frameInterval);

            // Clear frame
            ctx.clearRect(0, 0, canvasWidth, canvasHeight);

            // Lerp Color
            const targetColor = targetColorRef.current;
            currentColorRef.current.r += (targetColor.r - currentColorRef.current.r) * 0.05;
            currentColorRef.current.g += (targetColor.g - currentColorRef.current.g) * 0.05;
            currentColorRef.current.b += (targetColor.b - currentColorRef.current.b) * 0.05;

            const r = Math.round(currentColorRef.current.r);
            const g = Math.round(currentColorRef.current.g);
            const b = Math.round(currentColorRef.current.b);

            const drops = dropsRef.current;

            // Fast text align optimization mapping
            ctx.textAlign = "center";

            // Optimize rendering passes: instead of using heavy shadowBlur, 
            // we will simulate the glow by adjusting alpha and font weight during a single pass
            // or by drawing an overlaid bright "head" and softer tail.

            for (const drop of drops) {
                drop.update(canvasHeight, canvasWidth);

                // Draw tail
                ctx.font = `${drop.fontSize}px "JetBrains Mono", monospace`;
                for (let i = 1; i < drop.length; i++) {
                    const charY = drop.y - i * drop.fontSize;
                    if (charY < -drop.fontSize || charY > canvasHeight + drop.fontSize) continue;

                    const alpha = (1 - i / drop.length) * drop.z * 0.7;
                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
                    ctx.fillText(drop.chars[i], drop.x, charY);
                }

                // Draw Head (No shadow properties invoked - heavy repaints avoided)
                ctx.font = `bold ${drop.fontSize}px "JetBrains Mono", monospace`;
                const headY = drop.y;
                if (headY > -drop.fontSize && headY < canvasHeight + drop.fontSize) {
                    // Double pass on the head character simulates a glow cheaply via opacity stacking
                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${drop.z})`;
                    ctx.fillText(drop.chars[0], drop.x, headY);

                    ctx.fillStyle = `rgba(255, 255, 255, ${drop.z * 0.6})`;
                    ctx.fillText(drop.chars[0], drop.x, headY);
                }
            }

            animRef.current = requestAnimationFrame(animate);
        };

        lastTimeRef.current = performance.now();
        animRef.current = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animRef.current);
            window.removeEventListener("resize", handleResizeThrottled);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            clearTimeout(resizeTimeout);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-[-1]"
            // GPU Accelerate the layer
            style={{
                opacity: 0.8,
                transform: 'translateZ(0)',
                willChange: 'transform'
            }}
        />
    );
};

export default BinaryRainBackground;
