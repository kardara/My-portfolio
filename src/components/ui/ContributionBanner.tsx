import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { useTheme } from "../../contexts/ThemeContext";

/** 5×7 pixel letters, one string per row. */
const FONT: Record<string, string[]> = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["111", "010", "010", "010", "010", "010", "111"],
  J: ["00111", "00010", "00010", "00010", "00010", "10010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
};

const WORDS = ["HELLO", "BONJOUR", "SALAM", "KARDARA", "KIGALI"];
const WORD_MS = 4200;

/** Lit squares of a word as "col,row" offsets from its top left. */
const pixels = (word: string) => {
  const on = new Set<string>();
  let x = 0;
  for (const ch of word) {
    FONT[ch].forEach((row, y) => [...row].forEach((bit, i) => bit === "1" && on.add(`${x + i},${y}`)));
    x += FONT[ch][0].length + 1;
  }
  return { on, width: x - 1 };
};
const SHAPES = WORDS.map(pixels);
const WIDEST = Math.max(...SHAPES.map((s) => s.width));

const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** 65 steps between the five contribution colours of the current theme. */
const readPalette = () => {
  const css = getComputedStyle(document.documentElement);
  const stops = [0, 1, 2, 3, 4].map((i) => rgb(css.getPropertyValue(`--c${i}`).trim()));
  return Array.from({ length: 65 }, (_, i) => {
    const at = i / 16;
    const a = stops[Math.floor(at)];
    const b = stops[Math.min(4, Math.floor(at) + 1)];
    return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * (at % 1))).join(" ")})`;
  });
};

const ui = {
  label: {
    en: "A contribution graph whose squares spell hello in several languages",
    fr: "Un graphique de contributions dont les carrés écrivent bonjour en plusieurs langues",
    ar: "رسم مساهمات تكتب مربعاته كلمة مرحباً بعدة لغات",
  },
  pause: { en: "Pause animation", fr: "Mettre l'animation en pause", ar: "إيقاف الحركة" },
  play: { en: "Play animation", fr: "Lancer l'animation", ar: "تشغيل الحركة" },
};

/** A wall of contribution squares: it spells words, glows under the cursor and ripples on click. */
const ContributionBanner: React.FC<{ className?: string }> = ({ className = "" }) => {
  const { tr } = useLanguage();
  const { theme } = useTheme();
  const reduce = useReducedMotion() ?? false;
  const [paused, setPaused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const paletteRef = useRef<string[]>([]);
  const redrawRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    // the provider's effect sets the class after this one runs, so read the colours a frame later
    const id = requestAnimationFrame(() => {
      paletteRef.current = readPalette();
      redrawRef.current();
    });
    return () => cancelAnimationFrame(id);
  }, [theme]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    paletteRef.current = readPalette();

    let pitch = 20;
    let cols = 0;
    let rows = 0;
    let levels = new Float32Array(0);
    let time = 0;
    let last = 0;
    let raf = 0;
    let visible = true;
    const pointer = { x: -99, y: -99 };
    let ripples: { x: number; y: number; at: number }[] = [];

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pitch = Math.min(22, w / (WIDEST + 4));
      cols = Math.ceil(w / pitch);
      rows = Math.ceil(h / pitch);
      levels = new Float32Array(cols * rows);
      if (reduce) step(WORD_MS / 2, 1);
    };

    const step = (t: number, ease: number) => {
      const palette = paletteRef.current;
      const n = Math.floor(t / WORD_MS);
      const phase = t % WORD_MS;
      const size = pitch * 0.8;
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      ripples = ripples.filter((r) => t - r.at < 1800);

      for (let x = 0; x < cols; x++) {
        // words sweep in column by column: a column shows the previous word until the wave passes
        const passed = phase > (x / cols) * 1100;
        const index = passed ? n : n - 1;
        const shape = index < 0 ? null : SHAPES[index % SHAPES.length];
        const left = shape ? Math.round((cols - shape.width) / 2) : 0;
        const top = Math.max(1, Math.floor((rows - 7) / 2) - (rows > 18 ? 2 : rows > 12 ? 1 : 0));
        const front = Math.max(0, 1 - Math.abs(phase - (x / cols) * 1100) / 160);

        for (let y = 0; y < rows; y++) {
          const h = hash(x, y);
          let level = Math.max(0, Math.sin(x * 0.22 + t * 0.0007 + h * 5) * Math.cos(y * 0.5 - t * 0.0005) * 1.7 - 0.4);
          if (shape?.on.has(`${x - left},${y - top}`)) level = 3.4 + h * 0.6;
          level += front * h * 2.4;
          const d = Math.hypot(x - pointer.x, y - pointer.y);
          if (d < 4.5) level += (1 - d / 4.5) * 3.2;
          for (const r of ripples) {
            const age = (t - r.at) / 1000;
            const ring = Math.abs(Math.hypot(x - r.x, y - r.y) - age * 26);
            if (ring < 2.2) level += (1 - ring / 2.2) * 3.6 * (1 - age / 1.8);
          }
          const i = x * rows + y;
          levels[i] += (Math.min(4, level) - levels[i]) * ease;
          ctx.fillStyle = palette[Math.round(levels[i] * 16)];
          ctx.beginPath();
          ctx.roundRect(x * pitch, y * pitch, size, size, size * 0.2);
          ctx.fill();
        }
      }
    };
    redrawRef.current = () => (reduce || pausedRef.current) && step(reduce ? WORD_MS / 2 : time, reduce ? 1 : 0);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(50, now - last);
      last = now;
      if (!visible || pausedRef.current) return;
      time += dt;
      step(time, 1 - Math.exp(-dt / 110));
    };

    const cell = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) / pitch - 0.5, y: (e.clientY - r.top) / pitch - 0.5 };
    };
    const onMove = (e: PointerEvent) => Object.assign(pointer, cell(e));
    const onLeave = () => Object.assign(pointer, { x: -99, y: -99 });
    const onDown = (e: PointerEvent) => ripples.push({ ...cell(e), at: time });

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (!reduce) {
      raf = requestAnimationFrame(tick);
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);
      canvas.addEventListener("pointerdown", onDown);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, [reduce]);

  return (
    <div className={`relative overflow-hidden ${className}`} dir="ltr">
      <canvas ref={canvasRef} role="img" aria-label={tr(ui.label)} className="block h-full w-full cursor-crosshair" />
      {!reduce && (
        <button
          onClick={() => setPaused((p) => !p)}
          aria-label={tr(paused ? ui.play : ui.pause)}
          title={tr(paused ? ui.play : ui.pause)}
          className="icon-btn absolute bottom-3 right-3 rtl:left-3 rtl:right-auto border border-line bg-surface"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </div>
  );
};

export default ContributionBanner;
