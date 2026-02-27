import { useEffect, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";

// Page-specific cursor colors
const pageColors: Record<string, { h: number; s: number; l: number }> = {
    "/": { h: 205, s: 100, l: 62 },        // Cyber blue
    "/about": { h: 260, s: 85, l: 65 },     // Purple
    "/services": { h: 170, s: 80, l: 50 },  // Teal
    "/contact": { h: 340, s: 80, l: 60 },   // Rose
    "/testimonials": { h: 45, s: 95, l: 55 },// Gold
    "/blog": { h: 145, s: 70, l: 50 },      // Emerald
    "/faq": { h: 280, s: 75, l: 60 },       // Violet
};

function getPageColor(pathname: string) {
    if (pageColors[pathname]) return pageColors[pathname];
    if (pathname.startsWith("/services/")) return { h: 170, s: 80, l: 50 };
    if (pathname.startsWith("/blog/")) return { h: 145, s: 70, l: 50 };
    return { h: 205, s: 100, l: 62 };
}

const CustomCursorOptimized = () => {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);
    const trailCanvasRef = useRef<HTMLCanvasElement>(null);
    const location = useLocation();

    const mouse = useRef({ x: -100, y: -100 });
    const smoothMouse = useRef({ x: -100, y: -100 });
    const ringPos = useRef({ x: -100, y: -100 });
    const velocity = useRef({ x: 0, y: 0 });
    const isHovering = useRef(false);
    const isClicking = useRef(false);
    const binaryParticles = useRef<{ x: number; y: number; life: number; char: string; velocityY: number }[]>([]);
    const animId = useRef<number>(0);
    const colorRef = useRef(getPageColor("/"));
    const targetColor = useRef(getPageColor("/"));

    // Update color when page changes
    useEffect(() => {
        targetColor.current = getPageColor(location.pathname);
    }, [location.pathname]);

    const lerp = useCallback((a: number, b: number, t: number) => a + (b - a) * t, []);

    useEffect(() => {
        const dot = dotRef.current;
        const ring = ringRef.current;
        const glow = glowRef.current;
        const canvas = trailCanvasRef.current;
        if (!dot || !ring || !glow || !canvas) return;

        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;

        // Safari detection
        const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

        // Touch device check
        if ("ontouchstart" in window) {
            dot.style.display = "none";
            ring.style.display = "none";
            glow.style.display = "none";
            canvas.style.display = "none";
            return;
        }

        // Safari-specific: Force hardware acceleration
        if (isSafari) {
            dot.style.webkitTransform = "translateZ(0)";
            ring.style.webkitTransform = "translateZ(0)";
            glow.style.webkitTransform = "translateZ(0)";
            canvas.style.webkitTransform = "translateZ(0)";
        }

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        // OPTIMIZED: Throttle mouse move slightly for performance but keep feeling "fast"
        let lastMoveTime = 0;
        const onMouseMove = (e: MouseEvent) => {
            const now = performance.now();
            if (now - lastMoveTime < 16) return; // 60hz limit (no heavy throttling)
            lastMoveTime = now;

            mouse.current.x = e.clientX;
            mouse.current.y = e.clientY;

            // Fast responsive spawn
            if (Math.random() > 0.1) {
                binaryParticles.current.push({
                    x: e.clientX,
                    y: e.clientY + 10, // Just below the cursor ring
                    life: 1,
                    char: Math.random() > 0.5 ? "1" : "0",
                    velocityY: Math.random() * 2.0 + 1.0 // Faster distinct fall
                });
            }
            if (binaryParticles.current.length > 35) binaryParticles.current.shift(); // Keep count strictly optimized
        };

        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest("a, button, [role=button], input, textarea, select, .dimension-card, .glass-panel-hover")) {
                isHovering.current = true;
            }
        };

        const onMouseOut = () => {
            isHovering.current = false;
        };

        const onMouseDown = () => {
            isClicking.current = true;
        };

        const onMouseUp = () => {
            isClicking.current = false;
        };

        const onMouseLeave = () => {
            // Hide cursor elements when mouse leaves window
            if (dot) dot.style.opacity = "0";
            if (ring) ring.style.opacity = "0";
            if (glow) glow.style.opacity = "0";
        };

        const onMouseEnter = () => {
            // Show cursor elements when mouse enters window
            if (dot) dot.style.opacity = "1";
            if (ring) ring.style.opacity = "1";
            if (glow) glow.style.opacity = "1";
        };

        // OPTIMIZED: Animation loop with trail rendering
        let lastFrameTime = 0;
        const animate = (currentTime: number) => {
            // Limit to 60 FPS
            if (currentTime - lastFrameTime < 16) {
                animId.current = requestAnimationFrame(animate);
                return;
            }
            lastFrameTime = currentTime;

            const col = colorRef.current;
            const tCol = targetColor.current;

            // Smoothly interpolate cursor color
            col.h = lerp(col.h, tCol.h, 0.05);
            col.s = lerp(col.s, tCol.s, 0.05);
            col.l = lerp(col.l, tCol.l, 0.05);

            const hsla = (a: number) => `hsla(${col.h}, ${col.s}%, ${col.l}%, ${a})`;

            // Smooth cursor position with spring physics - MORE RESPONSIVE
            const dx = mouse.current.x - smoothMouse.current.x;
            const dy = mouse.current.y - smoothMouse.current.y;

            velocity.current.x += dx * 0.25;  // Increased from 0.15 to 0.25
            velocity.current.y += dy * 0.25;  // Increased from 0.15 to 0.25
            velocity.current.x *= 0.85;       // Increased from 0.75 to 0.85
            velocity.current.y *= 0.85;       // Increased from 0.75 to 0.85

            smoothMouse.current.x += velocity.current.x;
            smoothMouse.current.y += velocity.current.y;

            // Ring follows with softer lerp - MORE RESPONSIVE
            ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.25);  // Increased from 0.15
            ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.25);  // Increased from 0.15

            // Dot — immediate, small
            const dotSize = isClicking.current ? 6 : 10;
            dot.style.width = `${dotSize}px`;
            dot.style.height = `${dotSize}px`;
            const dotTransform = `translate(${smoothMouse.current.x - dotSize / 2}px, ${smoothMouse.current.y - dotSize / 2}px) translateZ(0)`;
            dot.style.transform = dotTransform;
            if (isSafari) dot.style.webkitTransform = dotTransform;
            dot.style.background = `radial-gradient(circle, ${hsla(1)}, ${hsla(0.7)})`;
            dot.style.boxShadow = `0 0 15px ${hsla(0.8)}, 0 0 30px ${hsla(0.4)}`;

            // Ring — elastic follow
            const ringScale = isHovering.current ? 1.6 : isClicking.current ? 0.7 : 1;
            const ringSize = 40;
            const ringTransform = `translate(${ringPos.current.x - ringSize / 2}px, ${ringPos.current.y - ringSize / 2}px) scale(${ringScale}) translateZ(0)`;
            ring.style.transform = ringTransform;
            if (isSafari) ring.style.webkitTransform = ringTransform;
            ring.style.borderColor = isHovering.current ? hsla(0.6) : hsla(0.25);
            ring.style.backgroundColor = isHovering.current ? hsla(0.06) : "transparent";

            // Glow orb — ambient light (REDUCED intensity)
            const glowTransform = `translate(${ringPos.current.x - 60}px, ${ringPos.current.y - 60}px) translateZ(0)`;
            glow.style.transform = glowTransform;
            if (isSafari) glow.style.webkitTransform = glowTransform;
            glow.style.background = `radial-gradient(circle, ${hsla(0.04)}, transparent 70%)`;

            // Draw binary particles on canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const particles = binaryParticles.current;

            // Make the text noticeably larger - "huge bold text"
            ctx.font = "bold 24px 'Courier New', Courier, monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            const isDarkTheme = document.documentElement.classList.contains("dark");

            // Age and update particles
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.life -= 0.015; // Clean fade

                // Straight vertical falling logic
                p.y += p.velocityY;

                if (p.life <= 0) {
                    particles.splice(i, 1);
                    continue;
                }

                // Smooth fade
                let alpha = p.life > 0.8 ? ((1 - p.life) / 0.2) : (p.life / 0.8);
                alpha = Math.min(1, Math.max(0, alpha));

                // OPTIMIZED COLOR: Remove shadowBlur (which causes lag). Use stark contrasting fill instead.
                // Bright neon theme color matching the page's current styling.
                const hslStr = hsla(alpha);
                ctx.fillStyle = hslStr;

                // Add a permanent high contrast stroke for perfect visibility, removing the need for slow shadows
                ctx.strokeStyle = isDarkTheme ? `rgba(255, 255, 255, ${alpha * 0.8})` : `rgba(15, 23, 42, ${alpha * 0.9})`;
                ctx.lineWidth = 1.5;

                ctx.strokeText(p.char, p.x, p.y);
                ctx.fillText(p.char, p.x, p.y);
            }
            animId.current = requestAnimationFrame(animate);
        };

        window.addEventListener("mousemove", onMouseMove, { passive: true });
        document.addEventListener("mouseover", onMouseOver);
        document.addEventListener("mouseout", onMouseOut);
        window.addEventListener("mousedown", onMouseDown);
        window.addEventListener("mouseup", onMouseUp);
        document.addEventListener("mouseleave", onMouseLeave);
        document.addEventListener("mouseenter", onMouseEnter);
        animId.current = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animId.current);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseover", onMouseOver);
            document.removeEventListener("mouseout", onMouseOut);
            window.removeEventListener("mousedown", onMouseDown);
            window.removeEventListener("mouseup", onMouseUp);
            document.removeEventListener("mouseleave", onMouseLeave);
            document.removeEventListener("mouseenter", onMouseEnter);
        };
    }, [lerp]);

    return (
        <>
            {/* Trail Canvas */}
            <canvas
                ref={trailCanvasRef}
                className="fixed inset-0 pointer-events-none z-[9999] block"
            />
            {/* Ambient glow */}
            <div
                ref={glowRef}
                className="fixed top-0 left-0 w-32 h-32 rounded-full pointer-events-none z-[9995] hidden lg:block"
                style={{ filter: "blur(30px)" }}
            />
            {/* Dot */}
            <div
                ref={dotRef}
                className="fixed top-0 left-0 w-[10px] h-[10px] rounded-full z-[9999] pointer-events-none hidden lg:block"
                style={{
                    transition: "width 0.2s, height 0.2s",
                }}
            />
            {/* Ring */}
            <div
                ref={ringRef}
                className="fixed top-0 left-0 w-10 h-10 rounded-full z-[9998] pointer-events-none border-2 hidden lg:block"
                style={{
                    borderColor: "hsl(205 100% 62% / 0.25)",
                    transition: "border-color 0.3s, background-color 0.3s, transform 0.08s linear",
                }}
            />
        </>
    );
};

export default CustomCursorOptimized;
