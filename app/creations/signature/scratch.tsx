"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { assets, weddingDate, weddingStart } from "./details";

const width = 420;
const height = 360;
const petals = [
  [-115, -108, -145], [-74, -157, 85], [-28, -127, 135], [29, -151, -21],
  [70, -142, 127], [113, -109, 204], [124, -45, 39], [-122, -36, -210],
] as const;

export function ScratchKeepsake() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const samples = useRef<number[]>([]);
  const prior = useRef<{ x: number; y: number } | null>(null);
  const activePointer = useRef<number | null>(null);
  const lastCheck = useRef(0);
  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const context = canvas.current?.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    let cancelled = false;
    const art = new Image();
    art.onload = () => {
      if (cancelled) return;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "source-over";
      const size = Math.min(width / art.width, height / art.height) * 1.04;
      const imageWidth = art.width * size;
      const imageHeight = art.height * size;
      context.drawImage(art, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight);
      const pixels = context.getImageData(0, 0, width, height).data;
      const checks = [];
      for (let y = 0; y < height; y += 7) {
        for (let x = 0; x < width; x += 7) {
          const index = (y * width + x) * 4 + 3;
          if (pixels[index] > 145) checks.push(index);
        }
      }
      samples.current = checks;
      setReady(checks.length > 0);
    };
    art.src = assets + "/keepsake-heart.webp";
    return () => { cancelled = true; };
  }, []);

  function finish() {
    activePointer.current = null;
    prior.current = null;
    setRevealed(true);
  }

  function testProgress(context: CanvasRenderingContext2D) {
    if (!samples.current.length) return;
    const pixels = context.getImageData(0, 0, width, height).data;
    const cleared = samples.current.reduce((count, index) => count + Number(pixels[index] < 50), 0);
    if (cleared / samples.current.length > 0.42) finish();
  }

  function scratch(event: PointerEvent<HTMLCanvasElement>, initial = false) {
    const element = event.currentTarget;
    if (!ready || revealed) return;
    if (initial) {
      if (event.button !== 0 || activePointer.current !== null) return;
      activePointer.current = event.pointerId;
      element.setPointerCapture(event.pointerId);
    } else if (activePointer.current !== event.pointerId) return;

    const context = element.getContext("2d");
    if (!context) return;
    const bounds = element.getBoundingClientRect();
    const point = {
      x: (event.clientX - bounds.left) * width / bounds.width,
      y: (event.clientY - bounds.top) * height / bounds.height,
    };
    const previous = prior.current ?? point;
    context.globalCompositeOperation = "destination-out";
    context.lineWidth = 42;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(previous.x, previous.y);
    context.lineTo(point.x + 0.01, point.y);
    context.stroke();
    prior.current = point;

    if (performance.now() - lastCheck.current > 110) {
      lastCheck.current = performance.now();
      testProgress(context);
    }
  }

  function end(event: PointerEvent<HTMLCanvasElement>) {
    if (activePointer.current !== event.pointerId) return;
    activePointer.current = null;
    prior.current = null;
    const context = event.currentTarget.getContext("2d");
    if (context) testProgress(context);
  }

  return (
    <section className="sig-keepsake sig-scene" data-sig-scene aria-labelledby="sig-keepsake-title">
      <div className="sig-wrap sig-keepsake-contents" data-sig-reveal>
        <p className="sig-label">A little keepsake</p>
        <h2 id="sig-keepsake-title">Scratch to reveal</h2>
        <p>Brush away the gold to uncover our date.</p>
        <div className="sig-scratch-stage">
          <div className="sig-scratch-message" data-sig-visible={ready || revealed} aria-hidden={!revealed}>
            <time dateTime={weddingStart}>{weddingDate}</time>
            <p>It would mean the world to share this day with you.</p>
          </div>
          <canvas ref={canvas} width={width} height={height} className="sig-scratch-film"
            aria-hidden="true" data-sig-ready={ready} data-sig-cleared={revealed}
            onPointerDown={(event) => scratch(event, true)} onPointerMove={scratchMove}
            onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
          />
          {revealed && <div className="sig-scratch-petals" aria-hidden="true">
            {petals.map(([x, y, rotation]) => (
              <i key={x} style={{ transform: `translate(${x}px, ${y}px) rotate(${rotation}deg)` }} />
            ))}
          </div>}
        </div>
        <button className="sig-button sig-button-primary" type="button" onClick={finish} aria-disabled={revealed}>
          {revealed ? "Date revealed" : "Reveal without scratching"}
        </button>
        <p className="sig-sr-only" role="status">{revealed ? `${weddingDate}. It would mean the world to share this day with you.` : ""}</p>
      </div>
    </section>
  );

  function scratchMove(event: PointerEvent<HTMLCanvasElement>) {
    scratch(event);
  }
}
