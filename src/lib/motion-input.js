/* مدخلات الحركة: بند واحدة بتقرا الماوس والسكرول، والمشاهد بتقرا منها */
export const input = { x: 0, y: 0, speed: 0, scroll: 0, progress: 0, inside: false };

let started = false;

export function startInputTracking() {
  if (started || typeof window === "undefined") return;
  started = true;

  let px = 0;
  let py = 0;

  const onMove = (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    input.speed = Math.min(1, Math.hypot(nx - px, ny - py) * 2.4);
    input.inside = true;
    px = nx;
    py = ny;
    input.x = nx;
    input.y = ny;
  };

  const onScroll = () => {
    const h = Math.max(1, window.innerHeight);
    const doc = document.documentElement;
    const total = Math.max(1, doc.scrollHeight - h);
    input.scroll = Math.min(1, Math.max(0, window.scrollY / h));
    input.progress = Math.min(1, Math.max(0, window.scrollY / total));
  };

  // لما الماوس يخرج من الصفحة، الحيتان ترجع لنص الشاشة
  const onLeave = () => {
    input.inside = false;
    input.x = 0;
    input.y = 0;
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerleave", onLeave, { passive: true });
  window.addEventListener("blur", onLeave);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}
