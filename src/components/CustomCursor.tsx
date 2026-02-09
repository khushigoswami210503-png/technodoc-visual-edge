import { useEffect, useRef } from "react";

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [role=button], input, textarea, select")) {
        ring.style.width = "50px";
        ring.style.height = "50px";
        ring.style.borderColor = "hsl(200 100% 60% / 0.6)";
        ring.style.backgroundColor = "hsl(200 100% 60% / 0.08)";
      }
    };

    const onMouseOut = () => {
      ring.style.width = "32px";
      ring.style.height = "32px";
      ring.style.borderColor = "hsl(200 100% 60% / 0.3)";
      ring.style.backgroundColor = "transparent";
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
      requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    animateRing();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full z-[9999] pointer-events-none"
        style={{ backgroundColor: "hsl(200 100% 60%)", boxShadow: "0 0 10px hsl(200 100% 60% / 0.6)" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full z-[9998] pointer-events-none border transition-all duration-200"
        style={{ borderColor: "hsl(200 100% 60% / 0.3)" }}
      />
    </>
  );
};

export default CustomCursor;
