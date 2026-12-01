import type { CSSProperties } from "react";

import { mulberry32 } from "@/lib/random";
import { cn } from "@/lib/utils";

// Latar jalur sirkuit tanpa chip (dipakai di layar < lg). Kanvas potret 400x820,
// di-"slice" agar selalu menutup hero. Jalur dibuat oleh "random walker" di grid:
// berjalan lurus, sesekali berbelok 45°, berhenti saat buntu. Node yang sudah dipakai
// dan diagonal yang bersilangan ditolak, jadi jalur tidak pernah bertabrakan.
const WIDTH = 400;
const HEIGHT = 820;
const CELL = 20;
const COLS = WIDTH / CELL;
const ROWS = HEIGHT / CELL;
const WALKERS = 60;

// 8 arah searah jarum jam; belok 45° = indeks ±1.
const DIRECTIONS = [
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
] as const;

type Trace = {
  d: string;
  start: { x: number; y: number };
  pad: { x: number; y: number };
  drawDelay: number;
  pulse?: { duration: number; delay: number };
};

const round = (value: number) => Math.round(value * 100) / 100;
const toPx = (cell: number) => cell * CELL + CELL / 2;

const TRACES: Trace[] = (() => {
  const rand = mulberry32(20261027);
  const used = new Set<string>();
  const diagonals = new Set<string>();
  const key = (x: number, y: number) => `${x},${y}`;

  function canMove(x: number, y: number, dir: number) {
    const [dx, dy] = DIRECTIONS[dir];
    const nx = x + dx;
    const ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS || used.has(key(nx, ny))) return false;
    if (dx && dy) {
      // Diagonal berlawanan di sel yang sama berarti bersilangan.
      const cell = `${Math.min(x, nx)},${Math.min(y, ny)}`;
      if (diagonals.has(`${cell},${dx * dy > 0 ? "/" : "\\"}`)) return false;
    }
    return true;
  }

  function move(x: number, y: number, dir: number) {
    const [dx, dy] = DIRECTIONS[dir];
    if (dx && dy) {
      diagonals.add(`${Math.min(x, x + dx)},${Math.min(y, y + dy)},${dx * dy > 0 ? "\\" : "/"}`);
    }
    used.add(key(x + dx, y + dy));
    return [x + dx, y + dy] as const;
  }

  const traces: Trace[] = [];
  for (let attempt = 0; attempt < WALKERS; attempt++) {
    let x = Math.floor(rand() * COLS);
    let y = Math.floor(rand() * ROWS);
    if (used.has(key(x, y))) continue;
    used.add(key(x, y));

    // Lebih sering mulai horizontal/vertikal (indeks genap) agar terasa seperti PCB.
    let dir = Math.floor(rand() * 4) * 2 + (rand() < 0.3 ? 1 : 0);
    const targetSteps = 4 + Math.floor(rand() * 14);
    const points = [[x, y]];
    let run = 0;

    for (let step = 0; step < targetSteps; step++) {
      if (run >= 2 && rand() < 0.28) {
        dir = (dir + (rand() < 0.5 ? 1 : 7)) % 8;
        run = 0;
      }
      const options = [dir, (dir + 1) % 8, (dir + 7) % 8].filter((d) => canMove(x, y, d));
      if (!options.length) break;
      if (options[0] !== dir) {
        dir = options[0];
        run = 0;
      }
      if (run === 0 && step > 0) points.push([x, y]);
      [x, y] = move(x, y, dir);
      run++;
    }
    points.push([x, y]);
    if (points.length < 2 || targetSteps < 4) continue;

    const px = points.map(([cx, cy]) => ({ x: toPx(cx), y: toPx(cy) }));
    const length = px.reduce(
      (sum, p, i) => (i ? sum + Math.hypot(p.x - px[i - 1].x, p.y - px[i - 1].y) : 0),
      0,
    );
    if (length < CELL * 3) continue;

    traces.push({
      d: px.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" "),
      start: px[0],
      pad: px[px.length - 1],
      drawDelay: round(0.1 + rand() * 0.9),
      pulse:
        rand() > 0.5
          ? { duration: round(2.2 + rand() * 2.6), delay: round(1.4 + rand() * 4) }
          : undefined,
    });
  }
  return traces;
})();

function delayStyle(delay: number, duration?: number) {
  return { "--delay": `${delay}s`, "--dur": duration && `${duration}s` } as CSSProperties;
}

export function CircuitBackground({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none", className)}
      aria-hidden="true"
      focusable="false"
    >
      {TRACES.map((trace, i) => (
        <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={trace.d} pathLength={1} stroke="var(--circuit-base)" strokeWidth={1.5} />
          <path
            d={trace.d}
            pathLength={1}
            className="circuit-trace-lit"
            style={delayStyle(trace.drawDelay)}
            stroke="var(--brand)"
            strokeOpacity={0.32}
            strokeWidth={1.5}
          />
          {trace.pulse && (
            <path
              d={trace.d}
              pathLength={1}
              className="circuit-pulse"
              style={delayStyle(trace.pulse.delay, trace.pulse.duration)}
              stroke="var(--circuit-pulse)"
              strokeOpacity={0.75}
              strokeWidth={2}
            />
          )}
          <circle
            className="circuit-fade-in"
            style={delayStyle(trace.drawDelay)}
            cx={trace.start.x}
            cy={trace.start.y}
            r={2}
            fill="var(--brand)"
            fillOpacity={0.45}
          />
          <circle
            className="circuit-fade-in"
            style={delayStyle(trace.drawDelay + 0.9)}
            cx={trace.pad.x}
            cy={trace.pad.y}
            r={3}
            stroke="var(--brand)"
            strokeOpacity={0.5}
            strokeWidth={1.2}
            fill="var(--background)"
          />
        </g>
      ))}
    </svg>
  );
}
