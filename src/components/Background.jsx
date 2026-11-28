import { useEffect, useRef } from "react";

export default function Background() {
  const spot = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      const el = spot.current;
      if (!el) return;
      el.style.setProperty("--mx", x + "px");
      el.style.setProperty("--my", y + "px");
    };
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-glow" />
      <div className="bg-spot" ref={spot} />
      <div className="bg-grid" />
      <div className="bg-grain" />
    </div>
  );
}
