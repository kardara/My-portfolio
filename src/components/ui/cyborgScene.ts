import {
  Color,
  LinearSRGBColorSpace,
  Mesh,
  NoColorSpace,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Texture,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

/**
 * The photo drawn as a shader, with a "cyborg" version of it underneath: the outline and
 * features become glowing circuit lines, the body gets panel seams, the red backdrop turns
 * into a dark grid and the eyes light up behind the glasses. A scanner lens follows the
 * mouse to reveal it, and scrolling sweeps a scan line down the photo until all of it is robot.
 */

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/** Horizontal focus when the sides are cropped; keep in step with object-position in CyborgPhoto. */
export const FOCUS_X = "0.55";

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2 uTexel;
  uniform vec2 uCover;     // fraction of the photo visible on each axis (object-cover, centred on the face, anchored at the top)
  uniform float uAspect;   // card width / height
  uniform vec2 uMouse;     // card uv
  uniform float uHover;    // 0..1, lens strength
  uniform float uScroll;   // 0..1, how far the scan has swept down
  uniform float uTime;
  uniform vec3 uTint;
  uniform vec3 uTint2;
  uniform vec3 uEye;
  uniform vec2 uEyeL;      // eye centres, in photo uv
  uniform vec2 uEyeR;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  vec2 photoUv(vec2 uv) { return vec2((1.0 - uCover.x) * ${FOCUS_X} + uv.x * uCover.x, 1.0 - (1.0 - uv.y) * uCover.y); }
  vec3 photo(vec2 uv) { return texture2D(uTex, photoUv(uv)).rgb; }

  // the studio backdrop is a saturated red: green and blue far below red
  float backdrop(vec3 c) {
    return smoothstep(0.14, 0.2, c.r) * (1.0 - smoothstep(0.26, 0.34, c.g / max(c.r, 1e-3))) *
      (1.0 - smoothstep(0.42, 0.5, c.b / max(c.r, 1e-3)));
  }

  float edgeAt(vec2 uv) {
    vec2 t = uTexel * 1.4;
    float tl = luma(photo(uv + t * vec2(-1.0, 1.0))), tc = luma(photo(uv + t * vec2(0.0, 1.0))), tr = luma(photo(uv + t * vec2(1.0, 1.0)));
    float ml = luma(photo(uv + t * vec2(-1.0, 0.0))), mr = luma(photo(uv + t * vec2(1.0, 0.0)));
    float bl = luma(photo(uv + t * vec2(-1.0, -1.0))), bc = luma(photo(uv + t * vec2(0.0, -1.0))), br = luma(photo(uv + t * vec2(1.0, -1.0)));
    float gx = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
    float gy = (tl + 2.0 * tc + tr) - (bl + 2.0 * bc + br);
    // the silhouette against the backdrop is a colour edge, not a brightness one, so add it explicitly
    float sil = abs(backdrop(photo(uv + t * vec2(1.0, 0.0))) - backdrop(photo(uv - t * vec2(1.0, 0.0))))
      + abs(backdrop(photo(uv + t * vec2(0.0, 1.0))) - backdrop(photo(uv - t * vec2(0.0, 1.0))));
    return length(vec2(gx, gy)) * 2.2 + sil;
  }

  vec3 robot(vec2 uv) {
    // rare horizontal glitch slices
    float row = floor(uv.y * 90.0);
    float glitch = step(0.985, hash(vec2(row, floor(uTime * 8.0)))) * (hash(vec2(row, 3.0)) - 0.5) * 0.04;
    uv.x += glitch;

    vec3 c = photo(uv);
    float bg = backdrop(c);
    float L = luma(c);
    float e = smoothstep(0.3, 0.8, edgeAt(uv));

    // panel seams: a grid where some cells drop their lines, so it reads as plating, not graph paper
    vec2 g = uv * vec2(uAspect, 1.0) * 22.0;
    vec2 cell = floor(g);
    vec2 f = fract(g);
    float h = hash(cell);
    float seam = h < 0.5 ? smoothstep(0.92, 1.0, f.x) : smoothstep(0.92, 1.0, f.y);
    seam *= step(0.35, hash(cell + 7.0));

    // body: dark metal shaded by the photo's light, seams and circuit-line edges in the tint
    vec3 body = mix(vec3(0.03, 0.045, 0.08), uTint * 0.38, smoothstep(0.04, 0.75, L));
    body += uTint * seam * 0.3;
    body += mix(uTint, vec3(1.0), 0.15) * e * 1.05;

    // eyes glow behind the glasses
    vec2 pu = photoUv(uv);
    vec2 asp = vec2(0.716, 1.0);
    float eyes = exp(-pow(length((pu - uEyeL) * asp) / 0.018, 2.0)) + exp(-pow(length((pu - uEyeR) * asp) / 0.018, 2.0));
    float halo = exp(-pow(length((pu - uEyeL) * asp) / 0.05, 2.0)) + exp(-pow(length((pu - uEyeR) * asp) / 0.05, 2.0));
    float pulse = 0.75 + 0.25 * sin(uTime * 3.0);
    body += uEye * (eyes * 2.2 + halo * 0.35) * pulse;

    // backdrop: dark blueprint grid
    vec2 bgGrid = abs(fract(uv * vec2(uAspect, 1.0) * 14.0) - 0.5);
    float lines = 1.0 - smoothstep(0.0, 0.03, min(bgGrid.x, bgGrid.y));
    vec3 back = vec3(0.02, 0.035, 0.06) + uTint2 * lines * 0.18;

    vec3 col = mix(body, back, bg);
    // scanlines and a soft rolling band
    col *= 0.86 + 0.14 * sin(uv.y * 520.0);
    col += uTint * 0.08 * smoothstep(0.0, 0.02, 0.02 - abs(fract(uv.y * 0.6 - uTime * 0.15) - 0.5) * 0.04);
    return col;
  }

  void main() {
    vec3 base = photo(vUv);

    // scanner lens around the cursor
    float d = length((vUv - uMouse) * vec2(uAspect, 1.0));
    float R = 0.17 + 0.008 * sin(uTime * 2.0);
    float lens = (1.0 - smoothstep(R - 0.012, R, d)) * uHover;
    float ring = (smoothstep(R - 0.006, R, d) - smoothstep(R, R + 0.006, d)) * uHover;
    // tick marks around the ring
    float ang = atan(vUv.y - uMouse.y, (vUv.x - uMouse.x) * uAspect);
    float ticks = step(0.8, fract(ang * 6.0 / 3.14159 + uTime * 0.2)) *
      (smoothstep(R + 0.008, R + 0.012, d) - smoothstep(R + 0.02, R + 0.024, d)) * uHover;

    // scroll: a scan line sweeps from the top, leaving robot behind it
    float front = 1.08 - uScroll * 1.16;
    float swept = smoothstep(front - 0.015, front + 0.015, vUv.y);
    float scanLine = exp(-pow((vUv.y - front) / 0.006, 2.0)) * step(0.001, uScroll) * step(uScroll, 0.999);

    float m = max(lens, swept);
    vec3 col = m > 0.001 ? mix(base, robot(vUv), m) : base;
    col += uTint * (ring * 1.4 + ticks * 0.9);
    col += mix(uTint, vec3(1.0), 0.5) * scanLine * 1.3;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export type CyborgScene = {
  dispose: () => void;
};

/** Height of the sticky header, in px. */
const HEADER = 64;

/** Eye centres in the portrait, as uv (y up). */
const EYE_L = new Vector2(0.486, 1 - 0.291);
const EYE_R = new Vector2(0.557, 1 - 0.291);

const cssColor = (name: string, fallback: string) => {
  const c = new Color(getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback);
  const rgb = { r: 0, g: 0, b: 0 };
  c.getRGB(rgb, SRGBColorSpace);
  return new Vector3(rgb.r, rgb.g, rgb.b);
};

export const createCyborgScene = (
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  opts: { reduceMotion: boolean },
): CyborgScene => {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "low-power" });
  // the shader works in the photo's own sRGB values end to end
  renderer.outputColorSpace = LinearSRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const texture = new Texture(img);
  texture.colorSpace = NoColorSpace;
  texture.needsUpdate = true;

  const uniforms = {
    uTex: { value: texture },
    uTexel: { value: new Vector2(1 / img.naturalWidth, 1 / img.naturalHeight) },
    uCover: { value: new Vector2(1, 1) },
    uAspect: { value: 0.8 },
    uMouse: { value: new Vector2(0.5, 0.6) },
    uHover: { value: 0 },
    uScroll: { value: 0 },
    uTime: { value: 0 },
    uTint: { value: new Vector3() },
    uTint2: { value: new Vector3() },
    uEye: { value: new Vector3() },
    uEyeL: { value: EYE_L },
    uEyeR: { value: EYE_R },
  };
  uniforms.uTint.value = cssColor("--scan-line", "#9cc4ff");
  uniforms.uTint2.value = cssColor("--scan-grid", "#5f7396");
  uniforms.uEye.value = cssColor("--scan-eye", "#ff3d62");

  const material = new ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms });
  const geometry = new PlaneGeometry(2, 2);
  const scene = new Scene();
  scene.add(new Mesh(geometry, material));
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    uniforms.uAspect.value = w / h;
    const ratio = img.naturalWidth / img.naturalHeight / (w / h);
    uniforms.uCover.value.set(Math.min(1, 1 / ratio), Math.min(1, ratio));
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  /* ── Pointer: the lens follows the mouse (or a finger while touching) ── */
  const target = { x: 0.5, y: 0.6, hover: 0 };
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = 1 - (e.clientY - r.top) / r.height;
    const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
    if (inside) {
      target.x = x;
      target.y = y;
    }
    target.hover = inside && (e.pointerType === "mouse" || e.buttons > 0) ? 1 : 0;
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") target.hover = 0;
  };
  const onLeave = () => {
    target.hover = 0;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onMove, { passive: true });
  window.addEventListener("pointerup", onUp, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);

  let raf = 0;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    // only render while the card is on screen (an IntersectionObserver would be fooled by the card's reveal clip-path)
    const r = canvas.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const u = uniforms;
    u.uTime.value = opts.reduceMotion ? 0 : now / 1000;
    u.uMouse.value.x += (target.x - u.uMouse.value.x) * 0.18;
    u.uMouse.value.y += (target.y - u.uMouse.value.y) * 0.18;
    u.uHover.value += (target.hover - u.uHover.value) * 0.12;
    // starts once the photo reaches the header, and is done while half of it is still in view
    const s = Math.min(1, Math.max(0, (HEADER - r.top) / (r.height * 0.5)));
    u.uScroll.value += (s - u.uScroll.value) * 0.15;
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(tick);

  return {
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    },
  };
};
