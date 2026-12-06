"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { nikkahStart, assets } from "./details";

const width = 420;
const height = 360;
const sampleWidth = 60;
const sampleHeight = 52;
const petals = [
  [-115, -108, -145], [-74, -157, 85], [-28, -127, 135], [29, -151, -21],
  [70, -142, 127], [113, -109, 204], [124, -45, 39], [-122, -36, -210],
] as const;

export function ScratchKeepsake() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const samples = useRef<number[]>([]);
  const sampleContext = useRef<CanvasRenderingContext2D | null>(null);
  const prior = useRef<{ x: number; y: number } | null>(null);
  const activePointer = useRef<number | null>(null);
  const lastCheck = useRef(0);
  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    const miniature = document.createElement("canvas");
    miniature.width = sampleWidth;
    miniature.height = sampleHeight;
    const inspection = miniature.getContext("2d", { willReadFrequently: true });
    if (!context || !inspection) return;
    sampleContext.current = inspection;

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
      inspection.drawImage(context.canvas, 0, 0, sampleWidth, sampleHeight);
      const pixels = inspection.getImageData(0, 0, sampleWidth, sampleHeight).data;
      const checks = [];
      for (let index = 3; index < pixels.length; index += 4) {
        if (pixels[index] > 145) checks.push(index);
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
    const inspection = sampleContext.current;
    if (!inspection || !samples.current.length) return;
    inspection.clearRect(0, 0, sampleWidth, sampleHeight);
    inspection.drawImage(context.canvas, 0, 0, sampleWidth, sampleHeight);
    const pixels = inspection.getImageData(0, 0, sampleWidth, sampleHeight).data;
    const cleared = samples.current.reduce((count, index) => count + Number(pixels[index] < 50), 0);
    if (cleared / samples.current.length > 0.37) finish();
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
    <section className="ff-keepsake ff-scene" data-ff-scene aria-labelledby="ff-keepsake-title">
      <div className="ff-wrap ff-keepsake-contents" data-ff-reveal>
        <p className="ff-label">A little keepsake</p>
        <h2 id="ff-keepsake-title">Scratch to reveal</h2>
        <p>Brush away the gold to uncover our date.</p>
        <div className="ff-scratch-stage">
          <div className="ff-scratch-message" data-ff-visible={ready || revealed} aria-hidden={!revealed}>
            <time dateTime={nikkahStart}>20 December 2026</time>
            <p>It would mean the world to share this day with you.</p>
          </div>
          <canvas ref={canvas} width={width} height={height} className="ff-scratch-film"
            aria-hidden="true" data-ff-ready={ready} data-ff-cleared={revealed}
            onPointerDown={(event) => scratch(event, true)} onPointerMove={scratchMove}
            onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
          />
          {revealed && <div className="ff-scratch-petals" aria-hidden="true">
            {petals.map(([x, y, rotation]) => (
              <i key={x} style={{ transform: `translate(${x}px, ${y}px) rotate(${rotation}deg)` }} />
            ))}
          </div>}
        </div>
        <button className="ff-button ff-button-primary" type="button" onClick={finish} aria-disabled={revealed}>
          {revealed ? "Date revealed" : "Reveal without scratching"}
        </button>
        <p className="ff-sr-only" role="status">{revealed ? "20 December 2026. It would mean the world to share this day with you." : ""}</p>
      </div>
    </section>
  );

  function scratchMove(event: PointerEvent<HTMLCanvasElement>) {
    scratch(event);
  }
}
