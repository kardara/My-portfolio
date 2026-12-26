import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

/**
 * The profile photo, upgraded by a WebGL layer (see cyborgScene) that reveals a robot version
 * of it under the cursor and as the page scrolls. The plain photo stays underneath, so the card
 * looks right before three.js loads and when WebGL is unavailable.
 */
const CyborgPhoto: React.FC<{ src: string; alt: string; className?: string }> = ({ src, alt, className = "" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const reduce = useReducedMotion() ?? false;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !hasWebGL()) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;

    // three.js is loaded in its own chunk, after the page is up
    Promise.all([import("./cyborgScene"), img.decode()]).then(([{ createCyborgScene }]) => {
      if (cancelled) return;
      const scene = createCyborgScene(canvas, img, { reduceMotion: reduce });
      dispose = scene.dispose;
      setReady(true);
    }).catch(() => {
      // keep the plain photo
    });

    return () => {
      cancelled = true;
      dispose?.();
      setReady(false);
    };
  }, [reduce]);

  return (
    <div className={`relative ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={916}
        height={1276}
        className="absolute inset-0 w-full h-full object-cover object-[55%_0%]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full transition-opacity duration-700"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  );
};

export default CyborgPhoto;
