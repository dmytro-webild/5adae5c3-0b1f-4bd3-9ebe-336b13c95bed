"use client";

import { useEffect, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface MorphingParticleWordsProps {
  words?: string[];
  interval?: number;
  startDelay?: number;
  fontWeight?: number | string;
  maxFontRatio?: number;
  ariaLabel?: string;
  ariaHidden?: boolean;
  className?: string;
}

const MORPH = 1.5;
const RADIUS = 160;
const PUSH = 0.35;
const SCATTER = 5.5;
const SPRING = 0.055;
const DAMPING = 0.86;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

const DEFAULT_WORDS = ["Design", "Build", "Ship", "Grow"];

const MorphingParticleWords = ({
  words = DEFAULT_WORDS,
  interval = 2.8,
  startDelay = 0,
  fontWeight,
  maxFontRatio = 0.78,
  ariaLabel,
  ariaHidden = false,
  className = "",
}: MorphingParticleWordsProps) => {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordsKey = words.join("\0");

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const wordList = wordsKey ? wordsKey.split("\0") : [];
    if (!wrap || !canvas || !ctx || !wordList.length) return;

    const mountTime = performance.now();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, active: false };
    let width = 0;
    let height = 0;
    let dot = 2;
    let count = 0;
    let sx = new Float32Array(0);
    let sy = new Float32Array(0);
    let tx = new Float32Array(0);
    let ty = new Float32Array(0);
    let bend = new Float32Array(0);
    let delay = new Float32Array(0);
    let ox = new Float32Array(0);
    let oy = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let targets: Float32Array[] = [];
    let wordIndex = 0;
    let morphStart = -Infinity;
    let frame = 0;
    let awake = 0;
    let visible = false;
    let started = false;
    let delayReady = reduceMotion || startDelay <= 0;
    let timer = 0;
    let startTimer = 0;
    let color = "";

    const sample = (word: string) => {
      const style = getComputedStyle(wrap);
      const off = document.createElement("canvas");
      off.width = Math.max(1, Math.floor(width / dot));
      off.height = Math.max(1, Math.floor(height / dot));
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return new Float32Array(0);
      const weight = fontWeight ?? (style.fontWeight || "700");
      const font = (size: number) => `${weight} ${size}px ${style.fontFamily}`;
      const tracking = parseFloat(style.letterSpacing);
      const tracked = Number.isFinite(tracking) && tracking !== 0 && "letterSpacing" in octx;
      const setTracking = (size: number) => {
        if (!tracked) return;
        const baseFontPx = parseFloat(style.fontSize) || size;
        (octx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${(tracking / baseFontPx) * size}px`;
      };
      octx.font = font(100);
      setTracking(100);
      const parts = word.split(/\s+/).filter(Boolean);
      let lines = [word];
      let size = 0;
      for (let n = 1; n <= Math.min(3, parts.length); n++) {
        const goal = word.length / n;
        const split: string[] = [];
        let line = "";
        for (const part of parts) {
          if (line && split.length < n - 1 && line.length + part.length / 2 > goal) {
            split.push(line);
            line = part;
          } else line = line ? `${line} ${part}` : part;
        }
        split.push(line);
        const measured = Math.max(...split.map((text) => octx.measureText(text).width), 1);
        const fit = Math.min((off.height * maxFontRatio) / (1 + (split.length - 1) * 1.05), (off.width * 0.92 * 100) / measured);
        if (fit > size * 1.15) {
          size = fit;
          lines = split;
        }
      }
      octx.font = font(size);
      setTracking(size);
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      lines.forEach((text, i) => octx.fillText(text, off.width / 2, off.height / 2 + (i - (lines.length - 1) / 2) * size * 1.05));
      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const points: number[] = [];
      for (let row = 0; row < off.height; row++) {
        for (let col = 0; col < off.width; col++) {
          if (data[(row * off.width + col) * 4 + 3] > 110) points.push((col + 0.5) * dot, (row + 0.5) * dot);
        }
      }
      return Float32Array.from(points);
    };

    const assign = (index: number) => {
      const points = targets[index];
      const total = points.length / 2;
      if (!total) return;
      const order = new Uint32Array(count);
      for (let i = 0; i < count; i++) order[i] = i;
      for (let i = count - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const swap = order[i];
        order[i] = order[j];
        order[j] = swap;
      }
      for (let i = 0; i < count; i++) {
        const p = Math.floor((order[i] * total) / count);
        tx[i] = points[p * 2] + (Math.random() - 0.5) * dot * 0.55;
        ty[i] = points[p * 2 + 1] + (Math.random() - 0.5) * dot * 0.55;
      }
    };

    const build = (force = false) => {
      const nextWidth = wrap.clientWidth;
      const nextHeight = wrap.clientHeight;
      if (!nextWidth || !nextHeight) return;
      if (!force && nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      color = getComputedStyle(wrap).color;
      dot = Math.max(1.25, Math.min(2.2, Math.sqrt((width * height) / 36000)));
      targets = wordList.map(sample);
      count = Math.max(...targets.map((points) => points.length / 2), 1);
      sx = new Float32Array(count);
      sy = new Float32Array(count);
      tx = new Float32Array(count);
      ty = new Float32Array(count);
      px = new Float32Array(count);
      py = new Float32Array(count);
      ox = new Float32Array(count);
      oy = new Float32Array(count);
      vx = new Float32Array(count);
      vy = new Float32Array(count);
      bend = Float32Array.from({ length: count }, () => (Math.random() - 0.5) * 0.6);
      delay = Float32Array.from({ length: count }, () => Math.random() * 0.35);
      assign(wordIndex);
      for (let i = 0; i < count; i++) {
        if (started) {
          px[i] = tx[i];
          py[i] = ty[i];
        } else {
          px[i] = Math.random() * width;
          py[i] = Math.random() * height;
        }
      }
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (!started && !reduceMotion) return;
      ctx.fillStyle = color;
      ctx.beginPath();
      const size = dot * 0.82;
      for (let i = 0; i < count; i++) ctx.rect(px[i] + ox[i] - size / 2, py[i] + oy[i] - size / 2, size, size);
      ctx.fill();
    };

    const morphTo = (index: number) => {
      for (let i = 0; i < count; i++) {
        sx[i] = px[i];
        sy[i] = py[i];
      }
      wordIndex = index;
      assign(index);
      morphStart = performance.now();
      wake();
    };

    const step = (now: number) => {
      frame = 0;
      let moving = false;
      const elapsed = (now - morphStart) / 1000;
      const morphing = elapsed < MORPH + 0.4;
      const isPointing = pointer.active;
      const rect = canvas.getBoundingClientRect();
      const cx = pointer.x - rect.left;
      const cy = pointer.y - rect.top;
      for (let i = 0; i < count; i++) {
        if (morphing) {
          const t = easeInOut(Math.min(Math.max((elapsed - delay[i]) / MORPH, 0), 1));
          const mx = (sx[i] + tx[i]) / 2 - (ty[i] - sy[i]) * bend[i];
          const my = (sy[i] + ty[i]) / 2 + (tx[i] - sx[i]) * bend[i];
          const u = 1 - t;
          px[i] = u * u * sx[i] + 2 * u * t * mx + t * t * tx[i];
          py[i] = u * u * sy[i] + 2 * u * t * my + t * t * ty[i];
        }
        if (isPointing) {
          const dx = px[i] + ox[i] - cx;
          const dy = py[i] + oy[i] - cy;
          const d2 = dx * dx + dy * dy;
          if (d2 < RADIUS * RADIUS && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const near = 1 - d / RADIUS;
            vx[i] += ((dx / d) * PUSH + (Math.random() - 0.5) * SCATTER) * near;
            vy[i] += ((dy / d) * PUSH + (Math.random() - 0.5) * SCATTER) * near;
          }
        }
        if (vx[i] !== 0 || vy[i] !== 0 || ox[i] !== 0 || oy[i] !== 0) {
          vx[i] = (vx[i] - ox[i] * SPRING) * DAMPING;
          vy[i] = (vy[i] - oy[i] * SPRING) * DAMPING;
          ox[i] += vx[i];
          oy[i] += vy[i];
          if (Math.abs(vx[i]) + Math.abs(vy[i]) < 0.02 && Math.abs(ox[i]) + Math.abs(oy[i]) < 0.1) {
            vx[i] = vy[i] = ox[i] = oy[i] = 0;
          } else moving = true;
        }
      }
      draw();
      if (moving || morphing || isPointing) awake = 20;
      else awake -= 1;
      if (awake > 0 && visible) frame = requestAnimationFrame(step);
    };

    const wake = () => {
      if (reduceMotion || !visible || !started) return;
      awake = 20;
      if (!frame) frame = requestAnimationFrame(step);
    };

    const schedule = () => {
      window.clearTimeout(timer);
      if (wordList.length < 2 || reduceMotion) return;
      timer = window.setTimeout(() => {
        if (visible && !document.hidden) morphTo((wordIndex + 1) % wordList.length);
        schedule();
      }, (interval + MORPH) * 1000);
    };

    const tryStart = () => {
      if (started || !visible || !delayReady || !count) return;
      started = true;
      morphTo(0);
      schedule();
    };

    const point = (clientX: number, clientY: number) => {
      pointer.x = clientX;
      pointer.y = clientY;
      pointer.active = true;
      wake();
    };
    const release = () => {
      pointer.active = false;
    };
    const onPointerMove = (event: PointerEvent) => point(event.clientX, event.clientY);
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) point(touch.clientX, touch.clientY);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) return;
        if (!started && entry.intersectionRatio >= 0.25) {
          tryStart();
        } else wake();
      },
      { threshold: [0, 0.25] },
    );
    const resize = new ResizeObserver(() => build(false));

    const init = () => {
      build(true);
      if (reduceMotion) {
        started = true;
        for (let i = 0; i < count; i++) {
          px[i] = tx[i];
          py[i] = ty[i];
        }
        draw();
      } else if (!delayReady) {
        const remaining = Math.max(0, startDelay * 1000 - (performance.now() - mountTime));
        startTimer = window.setTimeout(() => {
          delayReady = true;
          tryStart();
        }, remaining);
      }
      observer.observe(wrap);
      resize.observe(wrap);
    };

    let cancelled = false;
    document.fonts.ready.then(() => !cancelled && init()).catch(() => !cancelled && init());
    if (!reduceMotion) {
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("touchmove", onTouchMove, { passive: true });
      canvas.addEventListener("pointerleave", release);
      canvas.addEventListener("touchend", release);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.clearTimeout(startTimer);
      observer.disconnect();
      resize.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("pointerleave", release);
      canvas.removeEventListener("touchend", release);
    };
  }, [wordsKey, interval, startDelay, fontWeight, maxFontRatio]);

  return (
    <span
      ref={wrapRef}
      role={ariaHidden ? undefined : "img"}
      aria-label={ariaHidden ? undefined : (ariaLabel ?? words.join(", "))}
      aria-hidden={ariaHidden || undefined}
      className={cn("relative block w-full aspect-[5/2] md:aspect-[3/1] text-foreground", className)}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full touch-pan-y" />
    </span>
  );
};

export default MorphingParticleWords;
