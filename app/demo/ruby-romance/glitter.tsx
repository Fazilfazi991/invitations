"use client";

import { useEffect, useRef } from "react";
import styles from "./ruby.module.css";

type Point = { x: number; y: number };
type Flake = Point & { size: number; angle: number; phase: number; shade: number };
type Drift = Flake & { vx: number; vy: number; spin: number; ttl: number; life: number };
const ruby = ["#48101e", "#6f142e", "#8c1836", "#b62a4c", "#d65f6c", "#e98d85", "#ffcaa3"];

function pointFlake(x: number, y: number): Flake {
  return { x, y, size: .36 + Math.random() ** 2 * 2.35, angle: Math.random() * 6.28,
    phase: Math.random() * 6.28, shade: Math.floor(Math.random() ** 2 * ruby.length) };
}

function paintFlake(ctx: CanvasRenderingContext2D, grain: Flake, shade: string, shine = 0) {
  const { x, y, size, angle } = grain;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.moveTo(-size, -.16 * size);
  ctx.lineTo(size * .14, -size * .72);
  ctx.lineTo(size, size * .2);
  ctx.lineTo(-size * .18, size * .54);
  ctx.fill();
  if (shine > .7) {
    ctx.fillStyle = "#ffe4bb";
    ctx.fillRect(-size * .74, -.12, size * 1.48, .32);
  }
  ctx.restore();
}

export function RubyGlitter({ clearing, onTap, onSweep }: { clearing: boolean; onTap: () => void; onSweep: (strength: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const brush = useRef<((from: Point, to: Point) => void) | undefined>(undefined);
  const release = useRef<((point?: Point) => void) | undefined>(undefined);
  const start = useRef<{ id: number; distance: number; point: Point; last: Point } | null>(null);

  useEffect(() => {
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    if (!surface || !ctx) return;
    const layer = document.createElement("canvas");
    const texture = layer.getContext("2d");
    const holes = document.createElement("canvas");
    const mask = holes.getContext("2d");
    if (!texture || !mask) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1;
    let height = 1;
    let glints: Flake[] = [];
    let flying: Drift[] = [];
    let frame = 0;
    let lastFrame = 0;
    let burstAt: number | undefined;
    let burstCenter: Point | undefined;
    let lastBrush = 0;

    function spray(point: Point, count: number, direction?: Point) {
      if (reduced.matches) return;
      for (let index = 0; index < count && flying.length < 520; index++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = (Math.random() ** .6) * (direction ? 34 : Math.min(width * .52, 248));
        const velocity = (direction ? 25 : 45) + Math.random() * 320;
        const x = point.x + Math.cos(angle) * distance;
        const y = point.y + Math.sin(angle) * distance;
        flying.push({ ...pointFlake(x, y), vx: Math.cos(angle) * velocity + (direction?.x ?? 0) * 8,
          vy: Math.sin(angle) * velocity - 42 + (direction?.y ?? 0) * 8,
          spin: (Math.random() - .5) * 14, ttl: .4 + Math.random() * .65, life: 0 });
      }
    }

    function tint(now: number) {
      const progress = burstAt === undefined ? 0 : Math.min(1, (now - burstAt) / 650);
      ctx!.clearRect(0, 0, width, height);
      ctx!.globalAlpha = 1 - progress ** 2;
      ctx!.drawImage(layer, 0, 0);
      for (const grain of glints) {
        const sparkle = Math.max(0, Math.cos(now * .0028 + grain.phase + grain.x / 53)) ** 6;
        if (sparkle > .09) paintFlake(ctx!, grain, ruby[3 + Math.floor(sparkle * 3)], sparkle);
      }
      ctx!.globalAlpha = 1;
      ctx!.globalCompositeOperation = "destination-out";
      ctx!.drawImage(holes, 0, 0);
      if (burstCenter && progress > 0 && progress < 1 && !reduced.matches) {
        const { x, y } = burstCenter;
        const radius = Math.max(1, Math.hypot(width, height) * (1 - (1 - progress) ** 2));
        const front = ctx!.createRadialGradient(x, y, radius * .48, x, y, radius);
        front.addColorStop(0, "#000");
        front.addColorStop(1, "transparent");
        ctx!.fillStyle = front;
        ctx!.fillRect(0, 0, width, height);
      }
      ctx!.globalCompositeOperation = "source-over";
      const elapsed = Math.min(.05, (now - (lastFrame || now)) / 1000);
      for (const grain of flying) {
        grain.life += elapsed;
        grain.x += grain.vx * elapsed;
        grain.y += grain.vy * elapsed;
        grain.vy += 185 * elapsed;
        grain.vx *= 1 - elapsed * 1.6;
        grain.angle += grain.spin * elapsed;
        ctx!.globalAlpha = Math.max(0, 1 - grain.life / grain.ttl);
        paintFlake(ctx!, grain, ruby[3 + (grain.shade % 4)], Math.cos(grain.angle));
      }
      ctx!.globalAlpha = 1;
      flying = flying.filter(grain => grain.life < grain.ttl);
      lastFrame = now;
    }

    function draw(now: number) {
      if (now - lastFrame >= 30) tint(now);
      if (!reduced.matches && !document.hidden && (burstAt === undefined || flying.length || now - burstAt < 700)) {
        frame = requestAnimationFrame(draw);
      } else frame = 0;
    }

    function schedule() {
      if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function size() {
      const nextWidth = Math.floor(surface!.clientWidth);
      const nextHeight = Math.floor(surface!.clientHeight);
      if (!nextWidth || !nextHeight || (width === nextWidth && height === nextHeight)) return;
      width = nextWidth;
      height = nextHeight;
      surface!.width = layer.width = holes.width = width;
      surface!.height = layer.height = holes.height = height;
      const base = texture!.createRadialGradient(width * .47, height * .41, 8, width * .48, height * .43, height * .63);
      base.addColorStop(0, "#610f26");
      base.addColorStop(.64, "#3d0a1a");
      base.addColorStop(1, "#19060e");
      texture!.fillStyle = base;
      texture!.fillRect(0, 0, width, height);
      for (let index = 0, count = Math.min(43000, Math.ceil(width * height / 9)); index < count; index++) {
        const g = pointFlake(Math.random() * width, Math.random() * height);
        paintFlake(texture!, g, ruby[g.shade]);
      }
      glints = Array.from({ length: Math.min(880, Math.floor(width * height / 330)) }, () => pointFlake(Math.random() * width, Math.random() * height));
      tint(performance.now());
      surface!.dataset.ready = "true";
      schedule();
    }

    brush.current = (from, to) => {
      const distance = Math.hypot(to.x - from.x, to.y - from.y);
      const radius = Math.max(35, width * .124);
      for (let step = 0, steps = Math.max(1, Math.ceil(distance / 12)); step <= steps; step++) {
        const x = from.x + (to.x - from.x) * step / steps;
        const y = from.y + (to.y - from.y) * step / steps;
        const eraser = mask!.createRadialGradient(x, y, radius * .43, x, y, radius);
        eraser.addColorStop(0, "#000");
        eraser.addColorStop(1, "transparent");
        mask!.fillStyle = eraser;
        mask!.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      }
      const now = performance.now();
      if (now - lastBrush > 26) {
        spray(to, 29, { x: to.x - from.x, y: to.y - from.y });
        lastBrush = now;
      }
      schedule();
    };
    release.current = point => {
      if (burstAt !== undefined) return;
      burstAt = performance.now();
      burstCenter = point ?? { x: width * .5, y: height * .52 };
      spray(burstCenter, 390);
      schedule();
    };
    const observer = new ResizeObserver(size);
    observer.observe(surface);
    document.addEventListener("visibilitychange", schedule);
    size();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      cancelAnimationFrame(frame);
      brush.current = undefined;
      release.current = undefined;
    };
  }, []);

  useEffect(() => { if (clearing) release.current?.(start.current?.last); }, [clearing]);

  return <canvas ref={canvas} className={styles.glitterField} data-clearing={clearing} aria-hidden="true"
    onPointerDown={event => {
      if (clearing || !event.isPrimary || event.button !== 0) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      event.currentTarget.setPointerCapture(event.pointerId);
      start.current = { id: event.pointerId, point, last: point, distance: 0 };
    }}
    onPointerMove={event => {
      const active = start.current;
      if (!active || clearing || event.pointerId !== active.id) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const next = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      const distance = Math.hypot(next.x - active.last.x, next.y - active.last.y);
      if (distance < 2) return;
      brush.current?.(active.last, next);
      active.distance += distance;
      active.last = next;
      onSweep(distance / Math.max(100, rect.width * .47));
    }}
    onPointerUp={event => {
      const active = start.current;
      if (active?.id !== event.pointerId) return;
      if (active.distance < 9) { release.current?.(active.point); onTap(); }
      start.current = null;
    }}
    onPointerCancel={() => { start.current = null; }} />;
}
