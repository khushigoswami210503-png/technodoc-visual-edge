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

const CustomCursor = () => {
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
  const trailPoints = useRef<{ x: number; y: number; life: number; maxLife: number }[]>([]);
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

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      // Add trail point
      trailPoints.current.push({
        x: e.clientX,
        y: e.clientY,
        life: 1,
        maxLife: 1,
      });
      if (trailPoints.current.length > 50) trailPoints.current.shift();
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
      // Spawn click ripple particles
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8;
        trailPoints.current.push({
          x: mouse.current.x + Math.cos(angle) * 15,
          y: mouse.current.y + Math.sin(angle) * 15,
          life: 1.5,
          maxLife: 1.5,
        });
      }
    };

    const onMouseUp = () => {
      isClicking.current = false;
    };

    const animate = () => {
      const col = colorRef.current;
      const tCol = targetColor.current;

      // Smoothly interpolate cursor color
      col.h = lerp(col.h, tCol.h, 0.03);
      col.s = lerp(col.s, tCol.s, 0.03);
      col.l = lerp(col.l, tCol.l, 0.03);

      const hsl = `hsl(${col.h} ${col.s}% ${col.l}%)`;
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
      ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.22);  // Increased from 0.12
      ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.22);  // Increased from 0.12

      // Dot — immediate, small
      const dotSize = isClicking.current ? 6 : 10;
      dot.style.width = `${dotSize}px`;
      dot.style.height = `${dotSize}px`;
      const dotTransform = `translate(${smoothMouse.current.x - dotSize / 2}px, ${smoothMouse.current.y - dotSize / 2}px) translateZ(0)`;
      dot.style.transform = dotTransform;
      if (isSafari) dot.style.webkitTransform = dotTransform;
      dot.style.background = `radial-gradient(circle, ${hsla(1)}, ${hsla(0.7)})`;
      dot.style.boxShadow = `0 0 15px ${hsla(0.8)}, 0 0 30px ${hsla(0.4)}, 0 0 45px ${hsla(0.15)}`;

      // Ring — elastic follow
      const ringScale = isHovering.current ? 1.6 : isClicking.current ? 0.7 : 1;
      const ringSize = 40;
      const ringTransform = `translate(${ringPos.current.x - ringSize / 2}px, ${ringPos.current.y - ringSize / 2}px) scale(${ringScale}) translateZ(0)`;
      ring.style.transform = ringTransform;
      if (isSafari) ring.style.webkitTransform = ringTransform;
      ring.style.borderColor = isHovering.current ? hsla(0.6) : hsla(0.25);
      ring.style.backgroundColor = isHovering.current ? hsla(0.06) : "transparent";

      // Glow orb — ambient light
      const glowTransform = `translate(${ringPos.current.x - 80}px, ${ringPos.current.y - 80}px) translateZ(0)`;
      glow.style.transform = glowTransform;
      if (isSafari) glow.style.webkitTransform = glowTransform;
      glow.style.background = `radial-gradient(circle, ${hsla(0.06)}, transparent 70%)`;

      // Draw trail on canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const points = trailPoints.current;

      // Age and remove old points
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].life -= 0.025;
        if (points[i].life <= 0) {
          points.splice(i, 1);
        }
      }

      // Draw each trail point as a fading dot
      for (const p of points) {
        const alpha = Math.max(0, p.life / p.maxLife) * 0.4;
        const size = (p.life / p.maxLife) * 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = hsla(alpha);
        ctx.fill();
      }

      // Draw smooth line through recent points
      if (points.length > 3) {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length - 1; i++) {
          const xc = (points[i].x + points[i + 1].x) / 2;
          const yc = (points[i].y + points[i + 1].y) / 2;
          ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
        }
        const gradient = ctx.createLinearGradient(
          points[0].x, points[0].y,
          points[points.length - 1].x, points[points.length - 1].y
        );
        gradient.addColorStop(0, hsla(0));
        gradient.addColorStop(0.5, hsla(0.08));
        gradient.addColorStop(1, hsla(0.2));
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }

      animId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    animate();

    return () => {
      cancelAnimationFrame(animId.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [lerp]);

  return (
    <>
      <canvas
        ref={trailCanvasRef}
        className="fixed inset-0 pointer-events-none z-[9996]"
      />
      {/* Ambient glow */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-40 h-40 rounded-full pointer-events-none z-[9995] hidden lg:block"
        style={{ filter: "blur(40px)" }}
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

export default CustomCursor;
