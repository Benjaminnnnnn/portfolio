"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";

const Navigate = createContext<((href: string) => void) | null>(null);

export function ProjectLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const navigate = useContext(Navigate);
  return <Link {...props} href={href} onNavigate={event => {
    if (!navigate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    navigate(href);
  }} />;
}

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function drawDots(ctx: CanvasRenderingContext2D, width: number, height: number, progress: number) {
  const edge = Math.hypot(width, height) * (1 - progress) / 2;
  const feather = Math.min(width, height) * .4;
  const center = smooth((progress - .92) / .08);
  if (progress === 1) {
    ctx.fillRect(0, 0, width, height);
    return;
  }
  ctx.clearRect(0, 0, width, height);
  ctx.beginPath();
  for (let y = 8; y < height + 8; y += 16) {
    for (let x = 8; x < width + 8; x += 16) {
      const distance = Math.hypot(x - width / 2, y - height / 2);
      const coverage = center + (1 - center) * smooth((distance - edge) / feather);
      if (coverage === 0) continue;
      if (coverage === 1) {
        ctx.rect(x - 8, y - 8, 16, 16);
        continue;
      }
      const radius = 12 * coverage;
      ctx.moveTo(x + radius, y);
      ctx.arc(x, y, radius, 0, Math.PI * 2);
    }
  }
  ctx.fill();
}

export function ProjectTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [target, setTarget] = useState<string | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const layer = canvas.current;
    if (!layer || !target) return;
    const revealing = pathname.replace(/\/$/, "") === target;
    const ctx = layer.getContext("2d");
    if (!ctx) {
      if (!revealing) router.push(target);
      setTarget(null);
      return;
    }
    const { innerWidth: width, innerHeight: height } = window;
    const scale = Math.min(2, devicePixelRatio);
    layer.width = width * scale;
    layer.height = height * scale;
    ctx.scale(scale, scale);
    ctx.fillStyle = getComputedStyle(layer).getPropertyValue("--background-elevated").trim();

    const cancel = () => setTarget(null);
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 800);
      const eased = t < .5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3;
      drawDots(ctx, width, height, revealing ? 1 - eased : eased);
      if (t < 1) frame = requestAnimationFrame(tick);
      else if (revealing) cancel();
      else router.push(target);
    };
    tick(start);
    // A failed route must never leave the current page covered.
    const timeout = window.setTimeout(cancel, 5000);
    window.addEventListener("popstate", cancel);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      window.removeEventListener("popstate", cancel);
    };
  }, [target, pathname, router]);

  return (
    <Navigate.Provider value={setTarget}>
      {children}
      {target && <canvas ref={canvas} aria-hidden="true" className="project-transition"
        style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 10000 }} />}
    </Navigate.Provider>
  );
}
