import { useEffect, useRef } from "react";

/** Flowing water-like ripple trail that follows the cursor. */
export function LiquidCursor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d")!;
    const color = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "oklch(0.82 0.13 195)";
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const N = 22;
    const pts = Array.from({ length: N }, () => ({ x: -100, y: -100 }));
    const mouse = { x: -100, y: -100 };
    const ripples: { x: number; y: number; r: number; a: number }[] = [];
    let last = 0;
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      const now = performance.now();
      if (now - last > 70) { ripples.push({ x: mouse.x, y: mouse.y, r: 4, a: 0.35 }); last = now; }
    };
    window.addEventListener("pointermove", move);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const h0 = pts[0]!;
      h0.x += (mouse.x - h0.x) * 0.35;
      h0.y += (mouse.y - h0.y) * 0.35;
      for (let i = 1; i < N; i++) {
        const a = pts[i]!, b = pts[i - 1]!;
        a.x += (b.x - a.x) * 0.38;
        a.y += (b.y - a.y) * 0.38;
      }
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 1; i < N; i++) {
        const t = 1 - i / N;
        ctx.strokeStyle = color;
        ctx.globalAlpha = t * 0.45;
        ctx.lineWidth = t * 16;
        ctx.beginPath();
        ctx.moveTo(pts[i - 1]!.x, pts[i - 1]!.y);
        ctx.lineTo(pts[i]!.x, pts[i]!.y);
        ctx.stroke();
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]!;
        r.r += 1.6; r.a *= 0.94;
        ctx.globalAlpha = r.a;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.r, r.r * 0.75, 0, 0, Math.PI * 2);
        ctx.stroke();
        if (r.a < 0.01) ripples.splice(i, 1);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[60] mix-blend-screen" />;
}
