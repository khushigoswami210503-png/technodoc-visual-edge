import { useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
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

interface BinaryParticle {
    x: number;
    y: number;
    life: number;
    char: string;
    velocityX: number;
    velocityY: number;
}

const CustomCursorOptimized = () => {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const location = useLocation();

    const mouse = useRef({ x: 0, y: 0 });
    const dotPos = useRef({ x: 0, y: 0 });
    const ringPos = useRef({ x: 0, y: 0 });
    const isHovering = useRef(false);
    const isClicking = useRef(false);
    const binaryParticles = useRef<BinaryParticle[]>([]);
    const spawnCounter = useRef(0);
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
        const canvas = canvasRef.current;
        if (!dot || !ring || !glow || !canvas) return;

        const ctx = canvas.getContext("2d", { alpha: true, willReadFrequently: false });
        if (!ctx) return;

        // Device detection
        const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
        const isMobile = "ontouchstart" in window || navigator.maxTouchPoints > 0;

        // Hide cursor on touch devices
        if (isMobile) {
            dot.style.display = "none";
            ring.style.display = "none";
            glow.style.display = "none";
            canvas.style.display = "none";
            return;
        }

        // ═══════════════════════════════════════════════════════════════════════
        // CANVAS SETUP: Perfect viewport alignment (critical for particle positioning)
        // ═══════════════════════════════════════════════════════════════════════
        const setupCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            const width = window.innerWidth;
            const height = window.innerHeight;

            // Set canvas internal resolution for crisp rendering
            canvas.width = width * dpr;
            canvas.height = height * dpr;

            // Set CSS size to match viewport exactly
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            // Scale context for high-DPI displays
            if (dpr !== 1) {
                ctx.scale(dpr, dpr);
            }

            // Ensure no offset
            canvas.style.margin = "0";
            canvas.style.padding = "0";
            canvas.style.border = "none";
        };

        setupCanvas();
        window.addEventListener("resize", setupCanvas);

        // Hardware acceleration hints
        if (isSafari) {
            dot.style.webkitTransform = "translateZ(0)";
            ring.style.webkitTransform = "translateZ(0)";
            glow.style.webkitTransform = "translateZ(0)";
            canvas.style.webkitTransform = "translateZ(0)";
        }

        // ═══════════════════════════════════════════════════════════════════════
        // EVENT HANDLERS
        // ═══════════════════════════════════════════════════════════════════════
        const onMouseMove = (e: MouseEvent) => {
            // Store cursor position (viewport-relative, unaffected by scroll)
            const cursorX = e.clientX;
            const cursorY = e.clientY;

            mouse.current.x = cursorX;
            mouse.current.y = cursorY;

            // Spawn particles frequently (every frame at ~60fps gives continuous trail)
            spawnCounter.current++;
            if (spawnCounter.current >= 2) {  // Spawn every 2 events = ~30 particles per sec
                spawnCounter.current = 0;

                binaryParticles.current.push({
                    x: cursorX,
                    y: cursorY,
                    life: 1,
                    char: Math.random() > 0.5 ? "1" : "0",
                    velocityX: 0,
                    velocityY: 0.8  // Gentle constant fall
                });

                // Keep particle pool manageable (limit prevents memory bloat)
                if (binaryParticles.current.length > 100) {
                    binaryParticles.current.splice(0, 10);  // Remove oldest 10
                }
            }
        };

        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest("a, button, [role=button], input, textarea, select, .dimension-card, .glass-panel-hover")) {
                isHovering.current = true;
            }
        };

        const onMouseOut = () => { isHovering.current = false; };
        const onMouseDown = () => { isClicking.current = true; };
        const onMouseUp = () => { isClicking.current = false; };

        const onMouseLeave = () => {
            dot.style.opacity = "0";
            ring.style.opacity = "0";
            glow.style.opacity = "0";
        };

        const onMouseEnter = () => {
            dot.style.opacity = "1";
            ring.style.opacity = "1";
            glow.style.opacity = "1";
        };

        // ═══════════════════════════════════════════════════════════════════════
        // ANIMATION LOOP
        // ═══════════════════════════════════════════════════════════════════════
        const animate = () => {
            const col = colorRef.current;
            const tCol = targetColor.current;

            // Smooth color interpolation
            col.h = lerp(col.h, tCol.h, 0.08);
            col.s = lerp(col.s, tCol.s, 0.08);
            col.l = lerp(col.l, tCol.l, 0.08);

            const hsla = (a: number) => {
                // Clamp alpha to 0-1 range
                const clampedAlpha = Math.max(0, Math.min(1, a));
                return `hsla(${Math.round(col.h)}, ${Math.round(col.s)}%, ${Math.round(col.l)}%, ${clampedAlpha})`;
            };

            // ═══════════════════════════════════════════════════════════════════
            // DOT: Ultra-responsive cursor center
            // ═══════════════════════════════════════════════════════════════════
            dotPos.current.x = lerp(dotPos.current.x, mouse.current.x, 0.99);
            dotPos.current.y = lerp(dotPos.current.y, mouse.current.y, 0.99);

            const dotSize = isClicking.current ? 6 : 10;
            dot.style.width = `${dotSize}px`;
            dot.style.height = `${dotSize}px`;

            const dotTransform = `translate3d(${Math.round(dotPos.current.x - dotSize / 2)}px, ${Math.round(dotPos.current.y - dotSize / 2)}px, 0)`;
            dot.style.transform = dotTransform;
            if (isSafari) dot.style.webkitTransform = dotTransform;

            dot.style.background = `radial-gradient(circle, ${hsla(1)}, ${hsla(0.7)})`;
            dot.style.boxShadow = `0 0 12px ${hsla(0.85)}, 0 0 24px ${hsla(0.45)}, 0 0 36px ${hsla(0.2)}`;

            // ═══════════════════════════════════════════════════════════════════
            // RING: Trailing element
            // ═══════════════════════════════════════════════════════════════════
            ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.7);
            ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.7);

            const ringScale = isHovering.current ? 1.6 : isClicking.current ? 0.7 : 1;
            const ringSize = 40;

            const ringTransform = `translate3d(${Math.round(ringPos.current.x - ringSize / 2)}px, ${Math.round(ringPos.current.y - ringSize / 2)}px, 0) scale(${ringScale})`;
            ring.style.transform = ringTransform;
            if (isSafari) ring.style.webkitTransform = ringTransform;

            ring.style.borderColor = isHovering.current ? hsla(0.6) : hsla(0.25);
            ring.style.backgroundColor = isHovering.current ? hsla(0.06) : "transparent";

            // ═══════════════════════════════════════════════════════════════════
            // GLOW: Ambient light effect
            // ═══════════════════════════════════════════════════════════════════
            const glowTransform = `translate3d(${Math.round(ringPos.current.x - 60)}px, ${Math.round(ringPos.current.y - 60)}px, 0)`;
            glow.style.transform = glowTransform;
            if (isSafari) glow.style.webkitTransform = glowTransform;
            glow.style.background = `radial-gradient(circle, ${hsla(0.06)}, transparent 70%)`;

            // ═══════════════════════════════════════════════════════════════════
            // BINARY PARTICLES: Matrix rain effect
            // ═══════════════════════════════════════════════════════════════════
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Setup text rendering for small, crisp numbers
            ctx.font = "bold 11px 'Courier New', 'Courier', monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            // Update and render each particle
            for (let i = binaryParticles.current.length - 1; i >= 0; i--) {
                const p = binaryParticles.current[i];

                // Physics: Apply gravity and decay
                p.life -= 0.015;  // ~67 frames = ~1.1 seconds at 60fps
                p.y += p.velocityY;
                p.velocityY = Math.min(p.velocityY + 0.15, 3);  // Accelerate downward with terminal velocity

                // Remove dead particles
                if (p.life <= 0) {
                    binaryParticles.current.splice(i, 1);
                    continue;
                }

                // Calculate opacity with smooth fade-out
                const alpha = Math.max(0, p.life);

                // Draw shadow/glow (subtle)
                ctx.fillStyle = hsla(alpha * 0.3);
                ctx.fillText(p.char, p.x + 1, p.y + 1);

                // Draw main character (bright, crisp)
                ctx.fillStyle = hsla(Math.min(1, alpha * 1.2));
                ctx.fillText(p.char, p.x, p.y);

                // Optional: glow edge (very subtle for depth)
                if (alpha > 0.3) {
                    ctx.strokeStyle = hsla(alpha * 0.5);
                    ctx.lineWidth = 0.5;
                    ctx.strokeText(p.char, p.x, p.y);
                }
            }
        };

        // ═══════════════════════════════════════════════════════════════════════
        // EVENT LISTENERS (Passive for performance)
        // ═══════════════════════════════════════════════════════════════════════
        window.addEventListener("mousemove", onMouseMove, { passive: true });
        document.addEventListener("mouseover", onMouseOver, { passive: true });
        document.addEventListener("mouseout", onMouseOut, { passive: true });
        window.addEventListener("mousedown", onMouseDown, { passive: true });
        window.addEventListener("mouseup", onMouseUp, { passive: true });
        document.addEventListener("mouseleave", onMouseLeave, { passive: true });
        document.addEventListener("mouseenter", onMouseEnter, { passive: true });

        // ═══════════════════════════════════════════════════════════════════════
        // ANIMATION FRAME LOOP
        // ═══════════════════════════════════════════════════════════════════════
        const frameLoop = () => {
            animate();
            animId.current = requestAnimationFrame(frameLoop);
        };
        animId.current = requestAnimationFrame(frameLoop);

        // ═══════════════════════════════════════════════════════════════════════
        // CLEANUP
        // ═══════════════════════════════════════════════════════════════════════
        return () => {
            cancelAnimationFrame(animId.current);
            window.removeEventListener("resize", setupCanvas);
            window.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseover", onMouseOver);
            document.removeEventListener("mouseout", onMouseOut);
            window.removeEventListener("mousedown", onMouseDown);
            window.removeEventListener("mouseup", onMouseUp);
            document.removeEventListener("mouseleave", onMouseLeave);
            document.removeEventListener("mouseenter", onMouseEnter);
        };
    }, [lerp]);

    // ─────────────────────────────────────────────────────────────────────────
    // RENDER: Portal to document.body to bypass any transform issues
    // ─────────────────────────────────────────────────────────────────────────
    const cursorElements = (
        <>
            {/* Canvas: Binary particle rendering engine */}
            <canvas
                ref={canvasRef}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                    zIndex: 2147483644,
                    display: "block",
                    margin: 0,
                    padding: 0,
                    border: "none",
                    background: "transparent",
                }}
            />

            {/* Glow: Ambient light backdrop */}
            <div
                ref={glowRef}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    pointerEvents: "none",
                    zIndex: 2147483645,
                    filter: "blur(35px)",
                    display: "none",
                    willChange: "transform",
                    margin: 0,
                    padding: 0,
                }}
                className="lg:!block"
            />

            {/* Ring: Trailing circle */}
            <div
                ref={ringRef}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    zIndex: 2147483646,
                    pointerEvents: "none",
                    border: "2px solid hsl(205 100% 62% / 0.25)",
                    display: "none",
                    willChange: "transform",
                    transition: "border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    margin: 0,
                    padding: 0,
                }}
                className="lg:!block"
            />

            {/* Dot: Cursor center point */}
            <div
                ref={dotRef}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    zIndex: 2147483647,
                    pointerEvents: "none",
                    display: "none",
                    willChange: "transform",
                    transition: "width 0.1s ease-out, height 0.1s ease-out",
                    margin: 0,
                    padding: 0,
                }}
                className="lg:!block"
            />
        </>
    );

    return createPortal(cursorElements, document.body);
};

export default CustomCursorOptimized;
