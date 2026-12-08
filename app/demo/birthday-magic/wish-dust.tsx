import { useEffect, useRef } from "react";
import styles from "./birthday.module.css";

type Spark = { x: number; y: number; drift: number; lift: number; spin: number; age: number; life: number; size: number; color: string };
const shades = ["#fdf5da", "#f4c77c", "#dca3c1", "#c4a5d7"];

export function WishDust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const scene = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !scene || !context) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sparks: Spark[] = [];
    let animation = 0;
    let previous = 0;
    let lastMove = 0;
    let lastX = -1;
    let lastY = -1;
    let ratio = 1;

    function draw(now: number) {
      if (!canvas || !context) return;
      const elapsed = Math.max(0, Math.min(now - previous, 32));
      previous = now;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, canvas.width / ratio, canvas.height / ratio);
      for (let index = sparks.length - 1; index >= 0; index--) {
        const spark = sparks[index];
        spark.age += elapsed;
        if (spark.age >= spark.life) {
          sparks.splice(index, 1);
          continue;
        }
        const t = spark.age / spark.life;
        const size = spark.size * (1 - t * .55);
        context.save();
        context.translate(spark.x + spark.drift * t, spark.y + spark.lift * t);
        context.rotate(spark.spin * t);
        context.globalAlpha = (1 - t) * .85;
        context.fillStyle = spark.color;
        context.beginPath();
        context.moveTo(0, -size);
        context.lineTo(size * .32, -size * .27);
        context.lineTo(size, 0);
        context.lineTo(size * .32, size * .27);
        context.lineTo(0, size);
        context.lineTo(-size * .32, size * .27);
        context.lineTo(-size, 0);
        context.lineTo(-size * .32, -size * .27);
        context.closePath();
        context.fill();
        context.restore();
      }
      animation = sparks.length ? requestAnimationFrame(draw) : 0;
    }

    function scatter(x: number, y: number, initial: boolean) {
      if (preference.matches || !canvas) return;
      const now = performance.now();
      if (now - lastMove < 48 && (!initial || (x === lastX && y === lastY))) return;
      lastMove = now;
      lastX = x;
      lastY = y;
      if (!animation) {
        const frame = canvas.getBoundingClientRect();
        ratio = Math.min(devicePixelRatio, 1.5);
        canvas.width = Math.round(frame.width * ratio);
        canvas.height = Math.round(frame.height * ratio);
        previous = performance.now();
        animation = requestAnimationFrame(draw);
      }
      const amount = initial ? 11 : 4;
      for (let index = 0; index < amount && sparks.length < 56; index++) {
        sparks.push({
          x,
          y,
          drift: (Math.random() - .5) * 94,
          lift: -12 - Math.random() * 56,
          spin: (Math.random() - .5) * 4,
          age: 0,
          life: 390 + Math.random() * 230,
          size: 1.4 + Math.random() * 4.5,
          color: shades[index % shades.length],
        });
      }
    }

    function pointer(event: PointerEvent) {
      if (event.pointerType === "touch" || (event.pointerType === "mouse" && !event.buttons)) return;
      scatter(event.clientX, event.clientY, event.type === "pointerdown");
    }
    function touch(event: TouchEvent) {
      const point = event.changedTouches[0];
      if (point) scatter(point.clientX, point.clientY, event.type === "touchstart");
    }
    scene.addEventListener("pointerdown", pointer, { passive: true });
    scene.addEventListener("pointermove", pointer, { passive: true });
    scene.addEventListener("touchstart", touch, { passive: true });
    scene.addEventListener("touchmove", touch, { passive: true });
    return () => {
      scene.removeEventListener("pointerdown", pointer);
      scene.removeEventListener("pointermove", pointer);
      scene.removeEventListener("touchstart", touch);
      scene.removeEventListener("touchmove", touch);
      cancelAnimationFrame(animation);
    };
  }, []);

  return <canvas className={styles.wishDust} ref={ref} aria-hidden="true" />;
}
