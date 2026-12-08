"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

type BlowStatus = "idle" | "requesting" | "listening" | "denied" | "unavailable";

type BlowSession = {
  stream?: MediaStream;
  context: AudioContext;
  source?: MediaStreamAudioSourceNode;
  frame: number;
  timeout: number;
};

function closeSession(session: BlowSession) {
  cancelAnimationFrame(session.frame);
  window.clearTimeout(session.timeout);
  session.source?.disconnect();
  session.stream?.getTracks().forEach(track => track.stop());
  if (session.context.state !== "closed") void session.context.close().catch(() => {});
}

// Analyser samples stay in these short-lived buffers. There is no recorder,
// output connection or network path, and closing a session releases the mic.
export function useLocalBlow(onBlow: (strength: number) => void) {
  const [status, setStatus] = useState<BlowStatus>("idle");
  const current = useRef<BlowSession | null>(null);
  const callback = useRef(onBlow);

  useEffect(() => { callback.current = onBlow; }, [onBlow]);

  const end = useCallback(() => {
    const session = current.current;
    current.current = null;
    if (session) closeSession(session);
  }, []);

  const stop = useCallback(() => {
    end();
    setStatus("idle");
  }, [end]);

  useEffect(() => {
    const hide = () => { if (document.hidden && current.current?.stream) stop(); };
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", stop);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", stop);
      end();
    };
  }, [end, stop]);

  const start = useCallback(async () => {
    if (current.current) return;
    const Audio = window.AudioContext
      ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!navigator.mediaDevices?.getUserMedia || !Audio) {
      setStatus("unavailable");
      return;
    }

    let session: BlowSession | undefined;
    try {
      const context = new Audio();
      session = { context, frame: 0, timeout: 0 };
      const listening = session;
      current.current = listening;
      setStatus("requesting");
      void context.resume().catch(() => {});
      listening.timeout = window.setTimeout(stop, 35_000);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: false,
        audio: {
          channelCount: { ideal: 1 },
          echoCancellation: { ideal: false },
          noiseSuppression: { ideal: false },
          autoGainControl: { ideal: false },
        },
      });
      if (current.current !== listening) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      listening.stream = stream;
      if (document.hidden) {
        stop();
        return;
      }
      await context.resume();
      if (current.current !== listening) return;

      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = .18;
      listening.source = context.createMediaStreamSource(stream);
      listening.source.connect(analyser);
      for (const track of stream.getAudioTracks()) {
        track.addEventListener("ended", () => {
          if (current.current !== listening) return;
          end();
          setStatus("unavailable");
        }, { once: true });
      }

      const waveform = new Float32Array(analyser.fftSize);
      const spectrum = new Float32Array(analyser.frequencyBinCount);
      const frequencyBin = (frequency: number) => Math.min(spectrum.length, Math.ceil(frequency * analyser.fftSize / context.sampleRate));
      const bounds = [120, 420, 1050, 2300, 4800].map(frequencyBin);
      const bands = new Float32Array(bounds.length - 1);
      let floor = .004;
      let sustained = 0;
      let lastSample = 0;
      let lastBlow = 0;
      const calibrationUntil = performance.now() + 125;

      function sample(now: number) {
        if (current.current !== listening) return;
        listening.frame = requestAnimationFrame(sample);
        if (now - lastSample < 27) return;
        const elapsed = lastSample ? Math.min(now - lastSample, 90) : 30;
        lastSample = now;
        analyser.getFloatTimeDomainData(waveform);
        let squares = 0;
        for (const sample of waveform) squares += sample * sample;
        const rms = Math.sqrt(squares / waveform.length);
        // Learn the initial room tone before accepting a rise in energy.
        if (now < calibrationUntil) {
          floor = Math.max(floor, Math.min(.055, rms * .85));
          return;
        }
        const threshold = Math.max(.015, floor * 2.65);
        if (rms < threshold) {
          floor = floor * .95 + Math.min(rms, .06) * .05;
          sustained = Math.max(0, sustained - elapsed * 1.5);
          return;
        }

        // An exhale has energy across several bands, unlike a voice's
        // dominant harmonics or a narrow mechanical tone.
        analyser.getFloatFrequencyData(spectrum);
        bands.fill(0);
        let energy = 0;
        let strongest = 0;
        for (let band = 0; band < bands.length; band++) {
          for (let bin = bounds[band]; bin < bounds[band + 1]; bin++) {
            const power = 10 ** (spectrum[bin] / 10);
            bands[band] += power;
            energy += power;
            strongest = Math.max(strongest, power);
          }
        }
        let spread = 0;
        for (const power of bands) {
          if (power > energy * .035) spread++;
        }
        const broadband = energy > 0 && spread >= 3 && strongest / energy < .19;
        sustained = broadband ? sustained + elapsed : Math.max(0, sustained - elapsed * 2);
        if (sustained >= 165 && (!lastBlow || now - lastBlow >= 145)) {
          lastBlow = now;
          callback.current(Math.min(1, Math.max(.45, rms / (threshold * 2.4))));
        }
      }

      window.clearTimeout(listening.timeout);
      listening.timeout = window.setTimeout(stop, 30_000);
      setStatus("listening");
      listening.frame = requestAnimationFrame(sample);
    } catch (error) {
      if (session && current.current !== session) return;
      end();
      const denied = error instanceof DOMException && (error.name === "NotAllowedError" || error.name === "SecurityError");
      setStatus(denied ? "denied" : "unavailable");
    }
  }, [end, stop]);

  return { status, start, stop };
}

type Variant = "ruby" | "birthday";
type Point = { x: number; y: number };
type Spark = Point & { dx: number; dy: number; radius: number; life: number; hue: number };
type Glint = Point & { radius: number; phase: number; hue: number };

type Layer = { canvas: HTMLCanvasElement; context: CanvasRenderingContext2D };

type Scene = {
  width: number;
  height: number;
  ratio: number;
  base: Layer;
  veil: Layer;
  mask: Layer;
  brush: HTMLCanvasElement;
  glints: Glint[];
  sparks: Spark[];
  lastProgress: number;
  lastTime: number;
};

const palettes = {
  ruby: { edge: "#280710", light: "#811b38", opacity: ["8e", "9a", "df"], glitter: ["#832341", "#ad3655", "#ca6071", "#ecaa80", "#ffe1a7"] },
  birthday: { edge: "#7b567c", light: "#c77da1", opacity: ["3f", "67", "91"], glitter: ["#b65086", "#de83a9", "#e1a9cb", "#f5d1c0", "#fff0d7"] },
};

function seedRandom(seed: number) {
  let state = seed;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function newLayer(width: number, height: number): Layer {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  // Main and offscreen canvases use the same supported 2D API.
  return { canvas, context: canvas.getContext("2d")! };
}

function createScene(width: number, height: number, ratio: number, variant: Variant, previous?: Scene): Scene {
  const w = Math.ceil(width * ratio);
  const h = Math.ceil(height * ratio);
  const base = newLayer(w, h);
  const veil = newLayer(w, h);
  const mask = newLayer(w, h);
  if (previous) mask.context.drawImage(previous.mask.canvas, 0, 0, w, h);
  const brush = newLayer(100, 100);
  const falloff = brush.context.createRadialGradient(50, 50, 8, 50, 50, 50);
  falloff.addColorStop(0, "#fff");
  falloff.addColorStop(.55, "#fffd");
  falloff.addColorStop(1, "#fff0");
  brush.context.fillStyle = falloff;
  brush.context.fillRect(0, 0, 100, 100);

  const palette = palettes[variant];
  const random = seedRandom(variant === "ruby" ? 8671 : 4397);
  const ctx = base.context;
  ctx.scale(ratio, ratio);
  const wash = ctx.createRadialGradient(width * .46, height * .39, 8, width * .5, height * .5, Math.max(width, height) * .72);
  wash.addColorStop(0, palette.light + palette.opacity[0]);
  wash.addColorStop(.64, palette.edge + palette.opacity[1]);
  wash.addColorStop(1, palette.edge + palette.opacity[2]);
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, width, height);

  const density = Math.min(10_000, Math.round(width * height / 39));
  for (let index = 0; index < density; index++) {
    const x = random() * width;
    const y = random() * height;
    const radius = .32 + random() ** 3 * 1.9;
    ctx.globalAlpha = .16 + random() * .73;
    ctx.fillStyle = palette.glitter[Math.floor(random() * palette.glitter.length)];
    ctx.fillRect(x, y, radius, radius * (.65 + .6 * random()));
  }
  ctx.globalAlpha = 1;

  const glints = Array.from({ length: Math.min(95, Math.round(width * height / 5700)) }, () => ({
    x: random() * width,
    y: random() * height,
    radius: 1.2 + random() * 2.8,
    phase: random() * Math.PI * 2,
    hue: Math.floor(random() * palette.glitter.length),
  }));

  return { width, height, ratio, base, veil, mask, brush: brush.canvas, glints, sparks: [], lastProgress: 0, lastTime: 0 };
}

function clearAt(scene: Scene, point: Point, size: number) {
  const ratio = scene.ratio;
  scene.mask.context.drawImage(scene.brush, (point.x - size / 2) * ratio, (point.y - size / 2) * ratio, size * ratio, size * ratio);
}

function scatter(scene: Scene, point: Point, direction: Point, count: number) {
  for (let index = 0; index < count && scene.sparks.length < 140; index++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 35 + Math.random() * 150;
    scene.sparks.push({
      x: point.x + Math.cos(angle) * 9,
      y: point.y + Math.sin(angle) * 9,
      dx: Math.cos(angle) * speed + direction.x,
      dy: Math.sin(angle) * speed + direction.y,
      radius: .7 + Math.random() * 2.1,
      life: .6 + Math.random() * .7,
      hue: Math.floor(Math.random() * 5),
    });
  }
}

function paintGlitter(context: CanvasRenderingContext2D, scene: Scene, variant: Variant, progress: number, time: number, reduced: boolean) {
  const { width, height, ratio, base, veil, mask } = scene;
  const palette = palettes[variant];
  const elapsed = scene.lastTime ? Math.min((time - scene.lastTime) / 1000, .04) : .016;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  scene.lastTime = time;
  if (progress >= 1) return;

  const layer = veil.context;
  layer.setTransform(1, 0, 0, 1, 0, 0);
  layer.clearRect(0, 0, veil.canvas.width, veil.canvas.height);
  layer.drawImage(base.canvas, 0, 0);
  layer.globalCompositeOperation = "destination-out";
  layer.drawImage(mask.canvas, 0, 0);
  layer.globalCompositeOperation = "source-over";
  context.globalAlpha = (1 - progress) ** .78;
  context.drawImage(veil.canvas, 0, 0, width, height);
  if (reduced) {
    context.globalAlpha = 1;
    return;
  }

  for (const glint of scene.glints) {
    const twinkle = Math.max(0, Math.sin(time * .0025 + glint.phase)) ** 4;
    if (twinkle < .16) continue;
    context.globalAlpha = twinkle * (1 - progress) * .82;
    context.fillStyle = palette.glitter[glint.hue];
    context.beginPath();
    context.moveTo(glint.x, glint.y - glint.radius);
    context.lineTo(glint.x + glint.radius * .3, glint.y);
    context.lineTo(glint.x, glint.y + glint.radius);
    context.lineTo(glint.x - glint.radius * .3, glint.y);
    context.fill();
  }

  for (let index = scene.sparks.length - 1; index >= 0; index--) {
    const spark = scene.sparks[index];
    spark.life -= elapsed;
    if (spark.life <= 0) {
      scene.sparks.splice(index, 1);
      continue;
    }
    spark.x += spark.dx * elapsed;
    spark.y += spark.dy * elapsed;
    spark.dy += 130 * elapsed;
    context.globalAlpha = Math.min(1, spark.life) * .93;
    context.fillStyle = palette.glitter[spark.hue];
    context.beginPath();
    context.arc(spark.x, spark.y, spark.radius, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
}

type GlitterProps = {
  variant: Variant;
  progress: number;
  active: boolean;
  onSweep: (delta: number) => void;
  className?: string;
  onTap?: () => void;
  button?: { label: string; className?: string; hint?: ReactNode };
};

export function GlitterSurface({ variant, progress, active, onSweep, onTap, className, button }: GlitterProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | undefined>(undefined);
  const pointer = useRef<(Point & { id: number }) | null>(null);
  const distanceMoved = useRef(0);
  const desiredProgress = useRef(progress);
  const redraw = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    desiredProgress.current = Math.min(1, Math.max(0, progress));
    redraw.current?.();
  }, [progress]);

  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext("2d");
    if (!node || !ctx) return;
    const context = ctx;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function schedule() {
      if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function tick(time: number) {
      frame = 0;
      const layer = scene.current;
      if (!layer) return;
      const next = active ? desiredProgress.current : 1;
      if (!media.matches && next > layer.lastProgress + .025 && next < 1) {
        scatter(layer, { x: layer.width * .5, y: layer.height * .59 }, { x: 90, y: -95 }, 22);
      }
      layer.lastProgress = next;
      paintGlitter(context, layer, variant, next, time, media.matches);
      if (next < 1 && !media.matches) schedule();
    }

    function resize() {
      if (!node) return;
      const width = node.clientWidth;
      const height = node.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(1.35, Math.max(1, window.devicePixelRatio));
      const previous = scene.current;
      if (previous?.width === width && previous.height === height && previous.ratio === ratio) return;
      node.width = Math.ceil(width * ratio);
      node.height = Math.ceil(height * ratio);
      scene.current = createScene(width, height, ratio, variant, previous);
      schedule();
    }

    redraw.current = schedule;
    resize();
    schedule();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(resize) : undefined;
    observer?.observe(node);
    if (!observer) window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", schedule);
    media.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      redraw.current = undefined;
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", schedule);
      media.removeEventListener("change", schedule);
    };
  }, [active, variant]);

  function sweep(event: PointerEvent<HTMLElement>) {
    const layer = scene.current;
    const from = pointer.current;
    if (!active || !from || from.id !== event.pointerId) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    const dx = point.x - from.x;
    const dy = point.y - from.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 3) return;
    distanceMoved.current += distance;
    if (layer) {
      const radius = Math.min(180, Math.max(88, layer.width * .28));
      const stamps = Math.ceil(distance / 21);
      for (let index = 1; index <= stamps; index++) {
        clearAt(layer, { x: from.x + dx * index / stamps, y: from.y + dy * index / stamps }, radius);
      }
      const speed = Math.min(110, distance * 3) / distance;
      scatter(layer, point, { x: dx * speed, y: dy * speed - 45 }, Math.min(13, 2 + stamps));
    }
    pointer.current = { ...point, id: event.pointerId };
    onSweep(distance / Math.max(146, Math.min(260, bounds.width * .58)));
    redraw.current?.();
  }

  function clearPointer(event: PointerEvent<HTMLElement>) {
    if (pointer.current?.id === event.pointerId) pointer.current = null;
  }

  const handlers = {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (!active || !event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      distanceMoved.current = 0;
      pointer.current = { id: event.pointerId, x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove: sweep,
    onPointerUp: clearPointer,
    onPointerCancel: clearPointer,
    onLostPointerCapture: clearPointer,
    onClick: () => { if (active && distanceMoved.current < 12) onTap?.(); },
  };
  const style = { position: "absolute", inset: 0, width: "100%", height: "100%", touchAction: "none" } as const;

  if (button) {
    return (
      <button type="button" className={button.className} aria-label={button.label} disabled={!active} style={style}
        {...handlers} onClick={event => { if (event.detail === 0) onTap?.(); else handlers.onClick(); }}>
        <canvas ref={canvas} aria-hidden="true" data-glitter-surface={variant} className={className} style={{ ...style, pointerEvents: "none" }} />
        {button.hint}
      </button>
    );
  }

  return <canvas ref={canvas} aria-hidden="true" data-glitter-surface={variant} className={className}
    style={{ ...style, pointerEvents: active && progress < 1 ? "auto" : "none" }} {...handlers} />;
}
