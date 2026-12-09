"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import "./eivis-particle-hero-visual.css";

type TextArea = { left: number; top: number; right: number; bottom: number };

// Stable phases and 24 loose streamline families avoid a synchronized loop.
function createParticles(count: number) {
  let seed = 84723;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: count }, (_, index) => {
    const dispersed = random() < .25;
    return {
      phase: random(), speed: 1 / (12 + random() * 6),
      lane: dispersed ? random() * 2 - 1 : Math.cos((index % 24) / 23 * Math.PI) + (random() - .5) * .025,
      drift: random() * Math.PI * 2, curvature: .94 + random() * .12,
      radius: .65 + random() * .55, opacity: .3 + random() * .4,
      color: random(), dispersed, dx: 0, dy: 0, vx: 0, vy: 0,
    };
  });
}

export function EivisParticleHeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const visual = visualRef.current;
    const stage = visual?.closest<HTMLElement>(".home-hero__stage");
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !visual || !stage) return;

    const particles = createParticles(1700);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, active: false };
    let width = 0, height = 0, cx = 0, cy = 0, time = 0, previous = 0, frame = 0;
    let visible = false, disposed = false;
    let textAreas: TextArea[] = [];

    function draw(delta = 0) {
      if (!context || !canvas || !width) return;
      context.clearRect(0, 0, width, height);
      const count = width < 600 ? 460 : width < 1050 ? 940 : particles.length;
      const maxSpread = Math.min(cy, height - cy) * .76;
      const radius = Math.min(150, width * .18);
      const damping = Math.exp(-7 * delta);
      for (let index = 0; index < count; index++) {
        const p = particles[index];
        const progress = (p.phase + time * p.speed) % 1;
        const baselineX = progress * width;
        const signed = (baselineX - cx) / (baselineX < cx ? cx : width - cx);
        const distance = Math.min(1, Math.abs(signed));
        // Unlike a closed lens, the field opens increasingly toward BOTH edges.
        const widening = Math.pow(distance, 1.28) * (.93 + .07 * Math.sin(distance * Math.PI));
        const envelope = 18 + maxSpread * widening * (signed < 0 ? .94 : 1);
        const flex = 1 + .035 * Math.sin(time * .31 + signed * 3.8 + p.lane);
        const stream = p.lane * envelope * flex * p.curvature;
        const ripple = Math.sin(signed * 5 + time * .24 + p.drift) * (1.3 + distance * 3);
        const scatter = p.dispersed ? Math.sin(p.drift + signed * 2.2) * distance * distance * 31 : 0;
        const baselineY = cy + stream + ripple + scatter + Math.sin(signed * 3 + time * .15) * 3;

        if (delta && !motion.matches) {
          let ax = -p.dx * 22, ay = -p.dy * 22;
          if (pointer.active) {
            const dx = baselineX + p.dx - pointer.x;
            const dy = baselineY + p.dy - pointer.y;
            const separation = Math.hypot(dx, dy);
            if (separation < radius) {
              const force = Math.pow(1 - separation / radius, 2) * 1350;
              ax += dx / Math.max(separation, 1) * force;
              ay += dy / Math.max(separation, 1) * force;
            }
          }
          p.vx = (p.vx + ax * delta) * damping;
          p.vy = (p.vy + ay * delta) * damping;
          p.dx += p.vx * delta;
          p.dy += p.vy * delta;
        }
        const x = baselineX + p.dx, y = baselineY + p.dy;
        const fade = Math.min(1, progress / .075, (1 - progress) / .09);
        const verticalFade = Math.max(0, Math.min(1, y / 30, (height - y) / 30));
        let legibility = 1;
        for (const area of textAreas) {
          const dx = Math.max(area.left - x, 0, x - area.right);
          const dy = Math.max(area.top - y, 0, y - area.bottom);
          const edge = Math.min(1, Math.hypot(dx, dy) / 32);
          legibility = Math.min(legibility, .28 + .72 * edge * edge * (3 - 2 * edge));
        }
        context.globalAlpha = p.opacity * fade * verticalFade * legibility * (p.dispersed ? .72 : 1);
        context.fillStyle = p.color < .68 ? "#929ca9" : p.color < .93 ? "#829bb7" : "#3777db";
        context.beginPath();
        context.arc(x, y, p.radius * (width < 600 ? .86 : 1), 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    }

    function tick(timestamp: number) {
      if (disposed) return;
      const delta = previous ? Math.min((timestamp - previous) / 1000, .04) : 0;
      time += delta;
      previous = timestamp;
      draw(delta);
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      pointer.active = false;
      if (motion.matches) {
        for (const p of particles) p.dx = p.dy = p.vx = p.vy = 0;
      }
      if (!disposed && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(tick);
      else draw();
    }

    function measure() {
      if (!canvas || !context || !visual || !stage) return;
      const bounds = canvas.getBoundingClientRect();
      const center = visual.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      cx = center.left + center.width / 2 - bounds.left;
      cy = center.top + center.height / 2 - bounds.top;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      textAreas = Array.from(stage.querySelectorAll(".home-hero__lead,.home-hero__detail"), element => {
        const rect = element.getBoundingClientRect();
        return { left: rect.left - bounds.left, right: rect.right - bounds.left, top: rect.top - bounds.top, bottom: rect.bottom - bounds.top };
      });
      draw();
    }
    function move(event: PointerEvent) {
      if (!canvas || motion.matches || event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height;
    }
    function leave() { pointer.active = false; }

    const resize = new ResizeObserver(measure);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    resize.observe(stage);
    resize.observe(visual);
    intersection.observe(canvas);
    stage.addEventListener("pointermove", move, { passive: true });
    stage.addEventListener("pointerleave", leave, { passive: true });
    stage.addEventListener("pointercancel", leave, { passive: true });
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("pointercancel", leave);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={visualRef} className="eivis-particle-visual" aria-hidden="true">
      <canvas ref={canvasRef} className="eivis-particle-canvas" />
      <div className="eivis-logo-tile">
        <Image src="/eivis-logo-icon-black.svg" alt="" width={96} height={96} unoptimized />
      </div>
    </div>
  );
}
