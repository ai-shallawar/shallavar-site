import type * as Three from "three";
import { BUTTERFLY } from "./butterfly";
import { calm, glideTo } from "./motion";

/**
 * The home page story: one sheet of paper goes from crumpled ball to sketch,
 * website, folded phone and butterfly. `progress` runs from 0 to 1 as the
 * visitor scrolls through the tall #home section.
 */

const NAVY = "#16325b";
const BLUE = "#4192d9";
const PINK = "#d9265a";
const WHITE = "#ffffff";

const TEX_W = 1536;
const TEX_H = 1024;
/** Artwork is drawn on a 150 x 100 grid. */
const UNIT = TEX_W / 150;

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * t * (t * (t * 6 - 15) + 10);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Layer = { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D };

const makeLayer = (): Layer => {
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(UNIT, UNIT);
  return { canvas, ctx };
};

/* ---------- Artwork printed on the sheet ---------- */

const createArtwork = (uiFont: string, handFont: string) => {
  const sketch = makeLayer();
  const site = makeLayer();
  const app = makeLayer();
  const wings = makeLayer();
  let q = sketch.ctx;

  const box = (color: string, x: number, y: number, w: number, h: number, r = 0) => {
    q.fillStyle = color;
    q.beginPath();
    q.roundRect(x, y, w, h, r);
    q.fill();
  };

  /** Text that shrinks to fit `max`. */
  const text = (s: string, x: number, y: number, px: number, color: string, weight = 700, max = 999, align: CanvasTextAlign = "left", font = uiFont) => {
    q.font = `${weight} ${px}px ${font}`;
    const width = q.measureText(s).width;
    if (width > max) q.font = `${weight} ${(px * max) / width}px ${font}`;
    q.fillStyle = color;
    q.textAlign = align;
    q.textBaseline = "middle";
    q.fillText(s, x, y);
  };

  const logo = (x: number, y: number, size: number, stroke?: string) => {
    q.save();
    q.translate(x, y);
    q.scale(size / 3250, size / 3250);
    q.translate(-400, -400);
    BUTTERFLY.forEach(([fill, d]) => {
      const path = new Path2D(d);
      if (stroke) {
        q.strokeStyle = stroke;
        q.lineWidth = 55;
        q.stroke(path);
      } else {
        q.fillStyle = fill;
        q.fill(path);
      }
    });
    q.restore();
  };

  const drawSketch = (name: string) => {
    q = sketch.ctx;
    box("#fffdf8", 0, 0, 150, 100);
    q.strokeStyle = "#cfe0f0";
    q.lineWidth = 0.25;
    for (let y = 8; y < 100; y += 7) {
      q.beginPath();
      q.moveTo(0, y);
      q.lineTo(150, y);
      q.stroke();
    }
    const pencil = "#27456f";
    const line = (points: number[][]) => {
      q.strokeStyle = pencil;
      q.lineWidth = 0.8;
      q.lineCap = q.lineJoin = "round";
      for (let k = 0; k < 2; k++) {
        q.beginPath();
        points.forEach(([x, y], i) => {
          const px = x + Math.sin(x * 3.1 + y * 1.7 + k * 9) * 0.55;
          const py = y + Math.cos(x * 1.3 + y * 2.9 + k * 7) * 0.55;
          if (i) q.lineTo(px, py);
          else q.moveTo(px, py);
        });
        q.stroke();
      }
    };
    const frame = (x: number, y: number, w: number, h: number) =>
      line([[x, y], [x + w / 2, y - 0.3], [x + w, y], [x + w, y + h / 2], [x + w, y + h], [x + w / 2, y + h + 0.3], [x, y + h], [x, y]]);

    text(name, 10, 14, 12, pencil, 700, 84, "left", handFont);
    [100, 116, 132].forEach((x) => line([[x, 14], [x + 9, 14]]));
    frame(8, 25, 134, 37);
    text("big welcome here", 15, 37, 8, pencil, 400, 70, "left", handFont);
    frame(15, 46, 31, 10);
    text("book now!", 30.5, 51.6, 6, pencil, 700, 26, "center", handFont);
    logo(100, 28, 31, pencil);
    ["our story", "offers", "find us"].forEach((label, i) => {
      const x = [8, 55, 102][i];
      frame(x, 70, 40, 21);
      text(label, x + 20, 81, 7, pencil, 400, 34, "center", handFont);
    });
    q.strokeStyle = PINK;
    q.lineWidth = 0.9;
    q.beginPath();
    q.ellipse(30.5, 51, 20, 8.5, -0.05, 0, 6.2);
    q.stroke();
  };

  const drawSite = (name: string) => {
    q = site.ctx;
    box(WHITE, 0, 0, 150, 100);
    box(NAVY, 0, 0, 150, 8);
    [4, 8, 12].forEach((x) => box("#ffffff99", x, 2.8, 2.4, 2.4, 1.2));
    text(name, 8, 16.5, 6.8, NAVY, 780, 72);
    ["Home", "Offers", "Visit us"].forEach((t, i) => text(t, 96 + i * 16.5, 16.6, 4, NAVY, 550));
    box(BLUE, 8, 25, 134, 40, 2);
    text("Welcome to", 15, 34, 5.6, WHITE, 550);
    text(name, 15, 43.5, 11, WHITE, 790, 78);
    box(PINK, 15, 52, 26, 8.4, 2);
    text("Book now", 28, 56.7, 4.2, WHITE, 700, 24, "center");
    box("#cfe7fb", 101, 27.5, 35, 35, 17.5);
    logo(106, 31.5, 26);
    ["Our story", "What we offer", "Find us"].forEach((label, i) => {
      const x = [8, 55, 102][i];
      box(["#e3f2fe", "#fde3ea", "#e3f2fe"][i], x, 71, 40, 22, 2);
      box([BLUE, PINK, NAVY][i], x + 4, 75.5, 9, 9, 4.5);
      text(label, x + 15.5, 78, 4.2, NAVY, 750, 22.5);
      box("#16325b40", x + 16, 82, 19, 1.2, 0.6);
      box("#16325b40", x + 16, 85.2, 13, 1.2, 0.6);
    });
  };

  const drawApp = (name: string) => {
    q = app.ctx;
    box(NAVY, 0, 0, 150, 100);
    box(WHITE, 52, 2.4, 46, 95.2, 5);
    box(BLUE, 52, 2.4, 46, 27, 5);
    box(BLUE, 52, 20, 46, 9.4);
    box(NAVY, 68, 4.6, 14, 3.2, 1.6);
    box(WHITE, 56, 13, 11, 11, 5.5);
    text((Array.from(name)[0] ?? "").toUpperCase(), 61.5, 19.1, 7.4, NAVY, 800, 9, "center");
    const split = name.lastIndexOf(" ", Math.ceil(name.length / 2) + 2);
    if (name.length > 14 && split > 0) {
      text(name.slice(0, split), 70, 13.6, 4.4, WHITE, 750, 25);
      text(name.slice(split + 1), 70, 18.4, 4.4, WHITE, 750, 25);
      text("Open now", 70, 24, 3.3, WHITE, 500);
    } else {
      text(name, 70, 16.4, 4.7, WHITE, 750, 25);
      text("Open now", 70, 22, 3.4, WHITE, 500);
    }
    const rows = [["Book a visit", "Pick a time"], ["Today’s offer", "Tap to see it"], ["Your orders", "Track them here"]];
    rows.forEach(([title, note], i) => {
      const y = 34 + i * 14;
      box(i === 1 ? PINK : "#e3f2fe", 56, y, 10, 10, 2.6);
      box(i === 1 ? WHITE : BLUE, 59.2, y + 3.2, 3.6, 3.6, 1.8);
      text(title, 69.5, y + 3.4, 4.2, NAVY, 740);
      text(note, 69.5, y + 8, 3.1, "#3b5273", 450);
    });
    box(PINK, 56, 79, 38, 11.5, 3);
    text("Get started", 75, 85.4, 4.8, WHITE, 720, 34, "center");
  };

  const drawWings = () => {
    q = wings.ctx;
    box(NAVY, 0, 0, 150, 52);
    box(BLUE, 0, 52, 150, 48);
    for (const side of [1, -1]) {
      q.save();
      q.translate(75, 0);
      q.scale(side, 1);
      box(WHITE, 66, 0, 9, 100);
      box("#8fc9f7", 26, 13, 27, 6, 3);
      box("#8fc9f7", 22, 24, 35, 8, 4);
      box(WHITE, 30, 38, 20, 4.5, 2.2);
      box("#cfe7fb", 24, 63, 28, 7, 3.5);
      box(WHITE, 20, 78, 30, 6, 3);
      box(PINK, 57, 25, 5, 5, 2.5);
      box(PINK, 55, 64, 5, 5, 2.5);
      box(PINK, 55, 14, 4, 4, 2);
      box(NAVY, 60, 52, 6, 48);
      box(BLUE, 60, 0, 6, 52);
      q.restore();
    }
  };

  drawWings();
  return {
    parts: [drawSketch, drawSite, drawApp],
    sketch: sketch.canvas,
    site: site.canvas,
    app: app.canvas,
    wings: wings.canvas,
  };
};

/* ---------- The sheet itself, as a grid of small squares ---------- */

const buildSheet = (COLS: number, ROWS: number) => {
  const flat: number[][] = [];
  const uvs: number[] = [];
  for (let i = 0; i < COLS; i++)
    for (let j = 0; j < ROWS; j++) {
      const a = [i, j], b = [i + 1, j], c = [i + 1, j + 1], d = [i, j + 1];
      ((i + j) % 2 ? [a, b, d, b, c, d] : [a, b, c, a, c, d]).forEach(([x, y]) => {
        flat.push([(x / COLS) * 3 - 1.5, (y / ROWS) * 2 - 1]);
        uvs.push(x / COLS, y / ROWS);
      });
    }

  const wave = (x: number) => Math.abs((((x % 2) + 2) % 2) - 1) * 2 - 1;
  const folds = [[1.1, 0.7, 1.3, 0.1], [-0.6, 1.4, 1.1, 0.7], [1.7, -0.5, 0.9, 0.3], [0.3, 2.1, 1.5, 0.9], [-1.9, 0.8, 0.7, 0.5], [2.4, 1.7, 0.5, 0.2]];
  const crease = (u: number, v: number) => folds.reduce((s, [a, b, w, o]) => s + w * wave(a * u * 1.5 + b * v * 1.5 + o), 0) / 6;

  const points = flat.map(([u, v]) => {
    const k = crease(u, v);
    const theta = (u / 1.5) * 3;
    const phi = v * 1.42;
    const r = 0.78 + 0.3 * k;
    const a = Math.abs(u) / 1.5;
    const angle = ((v > 0 ? v * 70 : v * 66) * Math.PI) / 180;
    const radius = v > 0
      ? 1.02 + 1.02 * Math.sin(Math.PI * Math.min(1, v ** 0.8 * 0.86))
      : 1.02 + 0.42 * Math.sin(Math.PI * Math.min(1, (-v) ** 0.9 * 0.84));
    const reach = a ** 0.92 * radius;
    return {
      u, v, k,
      side: Math.sign(u) || 1,
      ball: [r * Math.sin(theta) * Math.cos(phi), r * Math.sin(phi) * 1.04 + 0.1 * k, r * Math.cos(theta) * Math.cos(phi)],
      wing: { length: reach * Math.cos(angle), y: v * 0.42 * (1 - a) + reach * Math.sin(angle), z: 0.075 * wave(v * 7) * Math.min(1, a * 2) },
    };
  });
  return { points, uvs };
};

type Sheet = ReturnType<typeof buildSheet>;

/* ---------- The small butterflies that join in at launch ---------- */

/** [x, y, z, size, colour]. Places are for a wide screen; phones bring them closer together. */
const FLOCK: [number, number, number, number, string][] = [
  [-3.4, 0.15, -1, 0.34, "#ffffff"],
  [-2.3, -0.85, 0.4, 0.24, "#8fc9f7"],
  [-1.9, 1.35, -0.6, 0.2, "#16325b"],
  [2.2, 1.2, 0.2, 0.3, "#8fc9f7"],
  [3.4, 0.2, -0.8, 0.36, "#ffffff"],
  [2.5, -1.05, 0.5, 0.22, "#ffffff"],
  [4.1, 1.5, -1.6, 0.26, "#16325b"],
];
/** One wing as two triangles: distance from the body, then height. The other wing mirrors it. */
const SMALL_WING = [[0, 0.12], [1, 0.95], [0.9, 0.05], [0, 0.05], [0.72, -0.1], [0.55, -0.72]];
const FLOCK_POINTS = FLOCK.length * SMALL_WING.length * 2;

/* ---------- Running the story ---------- */

export type PaperStory = { setName: (name: string) => void; goTo: (progress: number) => void; destroy: () => void };

export const startPaperStory = (home: HTMLElement): PaperStory => {
  const still = calm();
  const stage = home.querySelector<HTMLElement>(".stage")!;
  const canvas = home.querySelector<HTMLCanvasElement>("canvas")!;
  const intro = home.querySelector<HTMLElement>(".intro")!;
  const input = home.querySelector<HTMLInputElement>("input")!;
  const words = [...home.querySelectorAll(".word")];
  const says = [...home.querySelectorAll(".say")];
  const buttons = [...home.querySelectorAll(".rail button")];
  const hint = home.querySelector(".hint")!;
  const root = document.documentElement;
  const abort = new AbortController();
  const { signal } = abort;

  const art = createArtwork(getComputedStyle(document.body).fontFamily, getComputedStyle(input).fontFamily);
  const printed = makeLayer();
  let name = "";
  let dirty = true;
  let lastPrint = "";
  let progress = 0;
  let smooth = 0;
  let current = -1;
  let pointerX = 0;
  let pointerY = 0;
  let raf = 0;
  const started = { at: 0 };
  let render: (time: number) => void = () => {};
  let cleanup3d = () => {};

  const travel = () => home.offsetHeight - innerHeight;
  const label = () => name || "Your business";
  const redraw = () => {
    art.parts.forEach((draw) => draw(label()));
    dirty = true;
    if (still) render(0);
  };

  const showStage = () => {
    const past = scrollY > home.offsetHeight - 70;
    const s = progress < 0.15 ? 0 : progress < 0.45 ? 1 : progress < 0.73 ? 2 : 3;
    const nav = past ? "off" : s === 3 ? "pk" : s === 2 ? "lt" : "";
    if (root.dataset.nav !== nav) root.dataset.nav = nav;
    if (s === current) return;
    current = s;
    stage.className = `stage s${s}`;
    intro.classList.toggle("off", s > 0);
    words.forEach((w, i) => w.classList.toggle("on", i + 1 === s));
    says.forEach((w, i) => w.classList.toggle("on", i + 1 === s));
    buttons.forEach((b, i) => b.setAttribute("aria-current", String(i === s)));
    hint.classList.toggle("off", s > 0 || still);
  };

  /** Prints the artwork for this moment. Returns true when it changed. */
  const print = (ink: number, app: number, wing: number) => {
    const key = [ink, app, wing].map((x) => x.toFixed(3)).join();
    if (key === lastPrint && !dirty) return false;
    lastPrint = key;
    dirty = false;
    const q = printed.ctx;
    q.setTransform(1, 0, 0, 1, 0, 0);
    q.globalAlpha = 1;
    if (wing >= 1) {
      q.drawImage(art.wings, 0, 0);
      return true;
    }
    if (app < 1) {
      if (ink < 1) q.drawImage(art.sketch, 0, 0);
      if (ink > 0) {
        const edge = ink * (TEX_W + 260);
        q.save();
        q.beginPath();
        q.moveTo(0, 0);
        for (let y = 0; y <= TEX_H; y += 32) q.lineTo(edge - 130 + Math.sin(y / 70) * 46 + Math.sin(y / 23) * 14, y);
        q.lineTo(0, TEX_H);
        q.clip();
        q.drawImage(art.site, 0, 0);
        q.restore();
      }
    }
    if (app > 0) {
      q.globalAlpha = app;
      q.drawImage(art.app, 0, 0);
    }
    if (wing > 0) {
      q.globalAlpha = wing;
      q.drawImage(art.wings, 0, 0);
    }
    return true;
  };

  /** Works out where every corner of the paper is at this moment. Both ways of drawing it use this. */
  const pose = ({ points }: Sheet, positions: Float32Array, small: Float32Array, time: number) => {
    const t = time / 1000;
    const mobile = innerWidth <= 900;
    const open = still ? 1 : ease(300, 2100, time - started.at);
    const ink = ease(0.1, 0.23, smooth);
    const fold = ease(0.36, 0.53, smooth);
    const fly = ease(0.65, 0.84, smooth);
    const leave = still ? 0 : ease(0.95, 1, smooth);
    const printedNew = print(ink, ease(0.36, 0.47, smooth), ease(0.66, 0.76, smooth));

    const beat = still ? 0.42 : 0.36 + 0.4 * Math.sin(t * 5.2) * fly;
    const cosBeat = Math.cos(beat);
    const sinBeat = Math.sin(beat);
    const foldAngle = fold * Math.PI * 0.995;
    const crinkle = (1 - ease(0.08, 0.3, smooth)) * 0.05 + 0.004;
    const opening = Math.sin(open * Math.PI) * 0.34;

    for (let i = 0; i < points.length; i++) {
      const { u, v, k, side, ball, wing } = points[i];
      let x = u;
      let y = v;
      let z = k * crinkle + Math.sin(u * 1.4 + t * 1.3) * 0.035 * (1 - fold) + k * opening;
      if (fold > 0 && Math.abs(u) > 0.5001) {
        const d = (Math.abs(u) - 0.5) * (1 - 0.14 * fold);
        x = side * (0.5 + d * Math.cos(foldAngle));
        z += -d * Math.sin(foldAngle) - fold * (side > 0 ? 0.035 : 0.02);
      }
      if (open < 1) {
        x = mix(ball[0], x, open);
        y = mix(ball[1], y, open);
        z = mix(ball[2], z, open);
      }
      if (fly > 0) {
        // Wings hinge at the sides of the body, so they never cut through it
        x = mix(x, side * (0.085 + wing.length * cosBeat), fly);
        y = mix(y, wing.y, fly);
        z = mix(z, wing.z * Math.min(1, wing.length * 4) + wing.length * sinBeat, fly) + Math.sin(fly * Math.PI) * 0.45 * Math.abs(u);
      }
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    // [x, y, scale] for ball/sketch, website, phone and butterfly
    const poses = mobile
      ? [[0, -1.02, 0.68], [0, 0.25, 0.8], [0, -0.12, 1.16], [0, 0.02, 0.56]]
      : [[2.05, -0.05, 1.28], [0, -0.45, 1.5], [2.45, -0.12, 1.95], [0, -0.62, 1.28]];
    const toSite = ease(0.08, 0.26, smooth);
    const [px, py, ps] = [0, 1, 2].map((i) => mix(mix(mix(poses[0][i], poses[1][i], toSite), poses[2][i], fold), poses[3][i], fly));
    const fit = mobile ? 1 : Math.min(1, stage.clientWidth / stage.clientHeight / 1.5);
    const bob = still ? 0 : Math.sin(t * 1.5) * 0.06 * (1 + fly * 1.6);
    const at = [px * fit + (still ? 0 : Math.sin(t * 0.7) * 0.16 * fly), py + bob + leave * 4.2, 0];
    const scale = ps * Math.max(0.7, fit) * mix(0.86, 1, open);
    const spin = (1 - open) * -2.6 + (fly > 0 && fly < 1 ? Math.PI * 2 * fly : 0);
    const turn = [
      mix(-0.16, -0.05, toSite) - fly * 0.62 - pointerY * 0.14 + (1 - open) * 0.8,
      mix(-0.34, 0.12, toSite) * (1 - fold) + fold * (1 - fly) * (-0.3 + Math.sin(t * 0.8) * 0.12) + spin + pointerX * 0.22,
      mix(0.07, -0.02, toSite) - fly * 0.24,
    ];

    // The small butterflies burst out of the big one, then drift around it
    const out = ease(0.76, 0.93, smooth);
    let n = 0;
    FLOCK.forEach(([fx, fy, fz, size], b) => {
      const drift = still ? 0 : t * (0.5 + b * 0.07) + b * 1.9;
      const x = mix(at[0], fx * (mobile ? 0.28 : fit) + Math.sin(drift) * (mobile ? 0.08 : 0.22), out);
      const y = mix(at[1], fy * (mobile ? (fy > 0 ? 1.1 : 0.9) : 1) + Math.cos(drift * 1.3) * 0.16, out) + leave * (3 + b * 0.5);
      const s = size * out * (mobile ? 0.8 : 1);
      const flap = still ? 0.5 : 0.5 + 0.75 * Math.sin(t * (8 + b * 0.6) + b);
      const lean = Math.sin(drift) * 0.35 + (fx > 0 ? -0.3 : 0.3);
      [-1, 1].forEach((way) =>
        SMALL_WING.forEach(([far, up]) => {
          const wx = way * far * Math.cos(flap) * s;
          const wy = up * s;
          small[n++] = x + wx * Math.cos(lean) - wy * Math.sin(lean);
          small[n++] = y + wx * Math.sin(lean) + wy * Math.cos(lean);
          small[n++] = mix(0, fz, out) + far * Math.sin(flap) * s;
        }));
    });
    return { printedNew, at, scale, turn, body: Math.max(0.001, ease(0.3, 0.62, fly)), navy: ease(0.86, 1, fold) * (1 - ease(0, 0.25, fly)) };
  };

  const setup3d = (T: typeof Three) => {
    const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.z = 9;
    const texture = new T.CanvasTexture(printed.canvas);
    texture.encoding = T.sRGBEncoding;
    renderer.outputEncoding = T.sRGBEncoding;
    texture.anisotropy = 8;
    scene.add(new T.AmbientLight(0xffffff, 0.66));
    const sun = new T.DirectionalLight(0xffffff, 0.46);
    sun.position.set(-3, 4, 6);
    const rim = new T.DirectionalLight(0x8fc9f7, 0.22);
    rim.position.set(5, -2, -3);
    scene.add(sun, rim);

    const sheet = buildSheet(36, 16);
    const { points, uvs } = sheet;
    const positions = new Float32Array(points.length * 3);
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new T.BufferAttribute(new Float32Array(uvs), 2));
    const backMaterial = new T.MeshLambertMaterial({ color: 0xf4f8fc, side: T.BackSide });
    const front = new T.Mesh(geometry, new T.MeshLambertMaterial({ map: texture }));
    const back = new T.Mesh(geometry, backMaterial);
    front.frustumCulled = back.frustumCulled = false;
    const paper = new T.Group();
    paper.add(front, back);

    // The butterfly's body and antennae, in white paper
    const body = new T.Group();
    const bodyMaterial = new T.MeshLambertMaterial({ color: 0xf4f8fc });
    const tail = new T.Mesh(new T.ConeGeometry(0.115, 1.25, 7), bodyMaterial);
    tail.rotation.z = Math.PI;
    tail.position.y = -0.3;
    const head = new T.Mesh(new T.ConeGeometry(0.115, 0.42, 7), bodyMaterial);
    head.position.y = 0.535;
    body.add(tail, head);
    [-1, 1].forEach((side) => {
      const curve = new T.QuadraticBezierCurve3(new T.Vector3(0, 0.65, 0), new T.Vector3(side * 0.1, 1.1, 0.1), new T.Vector3(side * 0.42, 1.32, 0.16));
      const tip = new T.Mesh(new T.IcosahedronGeometry(0.045), bodyMaterial);
      tip.position.set(side * 0.42, 1.32, 0.16);
      body.add(new T.Mesh(new T.TubeGeometry(curve, 14, 0.014, 5), bodyMaterial), tip);
    });
    body.position.z = 0.1;
    paper.add(body);
    scene.add(paper);

    const small = new Float32Array(FLOCK_POINTS * 3);
    const flockGeometry = new T.BufferGeometry();
    flockGeometry.setAttribute("position", new T.BufferAttribute(small, 3));
    const tints = FLOCK.flatMap(([, , , , colour]) => {
      const c = new T.Color(colour).convertSRGBToLinear();
      return Array.from({ length: SMALL_WING.length * 2 }, (_, i) => {
        const shade = i < SMALL_WING.length ? 0.86 : 1;
        return [c.r * shade, c.g * shade, c.b * shade];
      }).flat();
    });
    flockGeometry.setAttribute("color", new T.BufferAttribute(new Float32Array(tints), 3));
    const flock = new T.Mesh(flockGeometry, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }));
    flock.frustumCulled = false;
    scene.add(flock);

    const paperWhite = new T.Color(0xf4f8fc);
    const navy = new T.Color(0x16325b);

    let slow = 0;
    let before = 0;
    render = (time) => {
      const p = pose(sheet, positions, small, time);
      if (p.printedNew) texture.needsUpdate = true;
      geometry.attributes.position.needsUpdate = true;
      geometry.computeVertexNormals();
      flockGeometry.attributes.position.needsUpdate = true;
      backMaterial.color.copy(paperWhite).lerp(navy, p.navy);
      body.scale.setScalar(p.body);
      paper.position.set(p.at[0], p.at[1], p.at[2]);
      paper.scale.setScalar(p.scale);
      paper.rotation.set(p.turn[0], p.turn[1], p.turn[2]);
      renderer.render(scene, camera);
      // On a slow graphics card, fewer pixels keep the movement smooth
      const gap = time - before;
      before = time;
      if (gap > 0 && gap < 200) slow = gap > 24 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 30 && ratio > 0.75) {
        ratio = Math.max(0.75, ratio * 0.7);
        slow = 0;
        resize();
      }
    };


    let ratio = Math.min(devicePixelRatio || 1, 2);
    const resize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (still) render(0);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    resize();
    // If the browser drops 3D midway, carry on without it
    const lost = () => {
      cleanup3d();
      setupPainted();
    };
    canvas.addEventListener("webglcontextlost", lost, { signal });
    cleanup3d = () => {
      canvas.removeEventListener("webglcontextlost", lost);
      observer.disconnect();
      scene.traverse((o) => {
        const mesh = o as Three.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        (mesh.material as Three.Material).dispose();
      });
      texture.dispose();
      renderer.dispose();
    };
  };

  /** Without WebGL, the same folding paper is painted triangle by triangle on an ordinary canvas. */
  const setupPainted = () => {
    const painted = document.createElement("canvas");
    painted.className = "painted";
    painted.setAttribute("aria-hidden", "true");
    canvas.after(painted);
    const q = painted.getContext("2d")!;
    const sheet = buildSheet(18, 8);
    const { points, uvs } = sheet;
    const positions = new Float32Array(points.length * 3);
    const small = new Float32Array(FLOCK_POINTS * 3);
    const spots = new Float32Array(points.length * 3);
    const order = Array.from({ length: points.length / 3 }, (_, i) => ({ i: i * 3, z: 0 }));
    const sun = [-0.384, 0.512, 0.768];
    let w = 0;
    let h = 0;
    let ratio = Math.min(devicePixelRatio || 1, 1.5);
    let slow = 0;
    let before = 0;
    dirty = true;

    const resize = () => {
      w = stage.clientWidth;
      h = stage.clientHeight;
      painted.width = w * ratio;
      painted.height = h * ratio;
      if (still) render(0);
    };

    render = (time) => {
      const p = pose(sheet, positions, small, time);
      const [cx, cy, cz] = p.turn.map(Math.cos);
      const [sx, sy, sz] = p.turn.map(Math.sin);
      const place = (x: number, y: number, z: number) => {
        const x1 = x * cz - y * sz;
        const y1 = x * sz + y * cz;
        const x2 = x1 * cy + z * sy;
        const z2 = z * cy - x1 * sy;
        return [x2 * p.scale + p.at[0], (y1 * cx - z2 * sx) * p.scale + p.at[1], (y1 * sx + z2 * cx) * p.scale + p.at[2]];
      };
      const lens = h / 2 / Math.tan((17.5 * Math.PI) / 180);
      const seen = ([x, y, z]: number[]) => [w / 2 + (x * lens) / (9 - z), h / 2 - (y * lens) / (9 - z)];

      q.setTransform(ratio, 0, 0, ratio, 0, 0);
      q.clearRect(0, 0, w, h);
      q.lineJoin = "round";

      for (let i = 0; i < points.length; i++) spots.set(place(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]), i * 3);
      for (const o of order) o.z = spots[o.i * 3 + 2] + spots[o.i * 3 + 5] + spots[o.i * 3 + 8];
      order.sort((a, b) => a.z - b.z);

      const plain = `rgb(${[[244, 22], [248, 50], [252, 91]].map(([from, to]) => Math.round(mix(from, to, p.navy)))})`;
      for (const { i } of order) {
        const [ax, ay, az, bx, by, bz, ox, oy, oz] = spots.subarray(i * 3, i * 3 + 9);
        const [x0, y0] = seen([ax, ay, az]);
        const [x1, y1] = seen([bx, by, bz]);
        const [x2, y2] = seen([ox, oy, oz]);
        const facing = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0) < 0;
        let nx = (by - ay) * (oz - az) - (bz - az) * (oy - ay);
        let ny = (bz - az) * (ox - ax) - (bx - ax) * (oz - az);
        let nz = (bx - ax) * (oy - ay) - (by - ay) * (ox - ax);
        const size = (Math.hypot(nx, ny, nz) || 1) * (facing ? 1 : -1);
        nx /= size;
        ny /= size;
        nz /= size;
        const light = Math.min(1, 0.66 + 0.46 * Math.max(0, nx * sun[0] + ny * sun[1] + nz * sun[2])) ** 0.45;

        // Each triangle is grown by half a pixel or so, which hides the joins
        const mx = (x0 + x1 + x2) / 3;
        const my = (y0 + y1 + y2) / 3;
        const grow = (x: number, y: number) => {
          const d = Math.hypot(x - mx, y - my) || 1;
          return [x + ((x - mx) / d) * 0.9, y + ((y - my) / d) * 0.9] as const;
        };
        q.beginPath();
        q.moveTo(...grow(x0, y0));
        q.lineTo(...grow(x1, y1));
        q.lineTo(...grow(x2, y2));
        q.closePath();
        if (facing) {
          const [u0, v0, u1, v1, u2, v2] = [0, 1, 2].flatMap((c) => [uvs[(i + c) * 2] * TEX_W, (1 - uvs[(i + c) * 2 + 1]) * TEX_H]);
          const det = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0);
          const a = ((x1 - x0) * (v2 - v0) - (x2 - x0) * (v1 - v0)) / det;
          const b = ((y1 - y0) * (v2 - v0) - (y2 - y0) * (v1 - v0)) / det;
          const c = ((x2 - x0) * (u1 - u0) - (x1 - x0) * (u2 - u0)) / det;
          const d = ((y2 - y0) * (u1 - u0) - (y1 - y0) * (u2 - u0)) / det;
          const left = Math.max(0, Math.min(u0, u1, u2) - 6);
          const top = Math.max(0, Math.min(v0, v1, v2) - 6);
          const wide = Math.min(TEX_W, Math.max(u0, u1, u2) + 6) - left;
          const tall = Math.min(TEX_H, Math.max(v0, v1, v2) + 6) - top;
          q.save();
          q.clip();
          q.transform(a, b, c, d, x0 - a * u0 - c * v0, y0 - b * u0 - d * v0);
          q.drawImage(printed.canvas, left, top, wide, tall, left, top, wide, tall);
          q.restore();
        } else {
          q.fillStyle = plain;
          q.fill();
        }
        if (light < 0.995) {
          q.fillStyle = `rgba(16,38,72,${(1 - light).toFixed(3)})`;
          q.fill();
        }
      }

      if (p.body > 0.01) {
        const at = (x: number, y: number) => seen(place(x * p.body, y * p.body, 0.1)) as [number, number];
        q.fillStyle = q.strokeStyle = "#e9f1f9";
        q.beginPath();
        [[0, 0.75], [0.115, 0.33], [0, -0.92], [-0.115, 0.33]].forEach(([x, y]) => q.lineTo(...at(x, y)));
        q.fill();
        q.lineWidth = Math.max(1, (0.028 * p.scale * p.body * lens) / 9);
        [-1, 1].forEach((way) => {
          q.beginPath();
          q.moveTo(...at(0, 0.65));
          q.quadraticCurveTo(...at(way * 0.1, 1.1), ...at(way * 0.42, 1.32));
          q.stroke();
          q.beginPath();
          q.arc(...at(way * 0.42, 1.32), q.lineWidth * 1.6, 0, 7);
          q.fill();
        });
      }

      FLOCK.forEach(([, , , , colour], b) => {
        q.fillStyle = colour;
        for (let k = 0; k < SMALL_WING.length * 2; k += 3) {
          const from = (b * SMALL_WING.length * 2 + k) * 3;
          q.beginPath();
          for (let c = 0; c < 9; c += 3) q.lineTo(...(seen([small[from + c], small[from + c + 1], small[from + c + 2]]) as [number, number]));
          q.fill();
        }
      });

      const gap = time - before;
      before = time;
      if (gap > 0 && gap < 200) slow = gap > 24 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 30 && ratio > 0.75) {
        ratio = Math.max(0.75, ratio * 0.7);
        slow = 0;
        resize();
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    resize();
    cleanup3d = () => {
      observer.disconnect();
      painted.remove();
    };
  };

  const goTo = (value: number) => {
    if (still) {
      progress = smooth = value;
      showStage();
      render(0);
    } else glideTo(value * travel());
  };

  if (still) {
    home.style.height = "100vh";
    addEventListener("scroll", showStage, { passive: true, signal });
    showStage();
  } else {
    let drag: { x: number; top: number } | null = null;
    stage.addEventListener("pointerdown", (e) => {
      // Touch scrolls the page as usual; dragging is for a mouse or pen
      if (e.pointerType === "touch" || e.button || (e.target as Element).closest("a,button,input,label")) return;
      drag = { x: e.clientX, top: scrollY };
      stage.style.cursor = "grabbing";
    }, { signal });
    addEventListener("pointermove", (e) => {
      pointerX += ((e.clientX / innerWidth) * 2 - 1 - pointerX) * 0.12;
      pointerY += ((e.clientY / innerHeight) * 2 - 1 - pointerY) * 0.12;
      if (drag && Math.abs(e.clientX - drag.x) > 4)
        scrollTo({ top: clamp(drag.top + ((drag.x - e.clientX) / innerWidth) * 1.25 * travel(), 0, travel()), behavior: "instant" });
    }, { passive: true, signal });
    ["pointerup", "pointercancel"].forEach((type) =>
      addEventListener(type, () => {
        drag = null;
        stage.style.cursor = "";
      }, { signal }));

    // If scrolling stops halfway through a fold, the paper finishes that fold by itself
    const folds = [[0.08, 0.15, 0.26], [0.36, 0.45, 0.53], [0.65, 0.73, 0.84]]; // start, where the label changes, end
    let lastY = scrollY;
    let movedAt = 0;
    const settled = () => {
      const fold = folds.find(([from, , to]) => progress > from && progress < to);
      return fold ? fold[progress < fold[1] ? 0 : 2] : progress;
    };

    let last = 0;
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      const frames = Math.min(4, (time - last) / 16.7);
      last = time;
      if (scrollY > home.offsetHeight) {
        if (root.dataset.nav !== "off") showStage();
        return;
      }
      progress = clamp(scrollY / travel());
      if (scrollY !== lastY) {
        lastY = scrollY;
        movedAt = time;
      }
      const resting = time - movedAt > 160;
      // The same speed on 60 and 120 Hz screens
      smooth += ((resting ? settled() : progress) - smooth) * (1 - (resting ? 0.93 : 0.86) ** frames);
      showStage();
      render(time);
    };
    raf = requestAnimationFrame(loop);
  }

  /** Prepares the paper in short steps, so taps and scrolling stay quick while it loads. */
  const prepare = async () => {
    const breathe = () => new Promise((r) => setTimeout(r));
    const three = import("three");
    three.catch(() => {});
    await document.fonts.ready;
    for (const draw of art.parts) {
      await breathe();
      if (signal.aborted) return;
      draw(label());
    }
    dirty = true;
    started.at = performance.now();
    try {
      const T = await three;
      await breathe();
      started.at = performance.now();
      if (!signal.aborted) setup3d(T);
    } catch {
      if (!signal.aborted) setupPainted();
    }
  };
  prepare();

  return {
    goTo,
    setName(value) {
      name = value.trim();
      redraw();
    },
    destroy() {
      abort.abort();
      cancelAnimationFrame(raf);
      cleanup3d();
      delete root.dataset.nav;
    },
  };
};
