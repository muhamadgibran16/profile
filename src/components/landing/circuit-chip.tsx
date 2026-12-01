import type { CSSProperties } from "react";

import { mulberry32 } from "@/lib/random";
import { cn } from "@/lib/utils";

// Kanvas 900x900, chip di tengah. Jalur dibuat sekali untuk satu sisi (atas)
// lalu diputar 4x. Seed tetap supaya hasil render server & client identik.
const SIZE = 900;
const CENTER = SIZE / 2;
const CHIP_HALF = 80;
const PIN_COUNT = 8;
const PIN_PITCH = 16;
const PIN_LENGTH = 10;
const FAN_OUT = 22;
const POWER_ON_AT = 1.5;

type Trace = {
  d: string;
  pad: { x: number; y: number };
  pinX: number;
  drawDelay: number;
  pulse: { duration: number; delay: number };
};

function round(value: number) {
  return Math.round(value * 100) / 100;
}

const PIN_TIP_Y = CENTER - CHIP_HALF - PIN_LENGTH;
const BEND_Y = PIN_TIP_Y - 22;

// Geometri fan-out untuk pin ke-i pada sisi atas (sisi lain = hasil rotasi).
function fanOut(i: number) {
  const offset = i - (PIN_COUNT - 1) / 2;
  const pinX = CENTER + offset * PIN_PITCH;
  return {
    offset,
    pinX,
    endX: pinX + offset * FAN_OUT,
    diagEndY: BEND_Y - Math.abs(offset) * FAN_OUT,
  };
}

const pulseRand = mulberry32(20261030);

// Pola fan-out: lurus dari pin, belok 45° menjauhi tengah, lalu lurus ke tepi.
// Path dimulai dari tepi agar animasi "menyala" mengalir menuju chip.
function buildSide(rand: () => number): Trace[] {
  const pinTipY = PIN_TIP_Y;
  const bendY = BEND_Y;

  return Array.from({ length: PIN_COUNT }, (_, i) => {
    const { pinX, endX, diagEndY } = fanOut(i);
    const endY = Math.max(36, diagEndY - 70 - rand() * 220);
    const drawDelay = round(0.1 + rand() * (POWER_ON_AT - 1.2));

    return {
      d: `M${endX} ${round(endY)} L${endX} ${diagEndY} L${pinX} ${bendY} L${pinX} ${pinTipY}`,
      pad: { x: endX, y: round(endY) },
      pinX,
      drawDelay,
      pulse:
        rand() > 0.35
          ? { duration: round(2.2 + rand() * 2.4), delay: round(POWER_ON_AT + 0.4 + rand() * 3) }
          : // Jalur sisanya juga dialiri arus, dengan acak terpisah agar bentuk jalur tidak berubah.
            {
              duration: round(2.6 + pulseRand() * 2.8),
              delay: round(POWER_ON_AT + 0.8 + pulseRand() * 4),
            },
    };
  });
}

const SIDES = (() => {
  const rand = mulberry32(20261025);
  return [0, 90, 180, 270].map((rotation) => ({ rotation, traces: buildSide(rand) }));
})();

// Kotak inti (die 4x4): tiap kotak menyala-meredup bergantian dengan jeda & durasi acak,
// dimulai setelah chip "power on" agar terasa seperti inti yang sedang bekerja.
const CORE_CELLS = (() => {
  const rand = mulberry32(20261029);
  return Array.from({ length: 16 }, (_, i) => ({
    row: Math.floor(i / 4),
    col: i % 4,
    delay: round(POWER_ON_AT + 1 + rand() * 4),
    duration: round(3.2 + rand() * 3.4),
  }));
})();

function delayStyle(delay: number, duration?: number) {
  return { "--delay": `${delay}s`, "--dur": duration && `${duration}s` } as CSSProperties;
}

export function CircuitChip({ className }: { className?: string }) {
  const chipStart = CENTER - CHIP_HALF;
  const chipSize = CHIP_HALF * 2;

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className={cn("circuit-mask", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="chip-glow">
          <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.55" />
          <stop offset="45%" stopColor="var(--brand-2)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--brand-2)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="chip-die" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--brand-2)" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id="chip-scan" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--brand)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--brand)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle className="circuit-glow" cx={CENTER} cy={CENTER} r={260} fill="url(#chip-glow)" />

      {SIDES.map(({ rotation, traces }) => (
        <g key={rotation} transform={`rotate(${rotation} ${CENTER} ${CENTER})`}>
          {traces.map((trace, i) => (
            <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={trace.d} pathLength={1} stroke="var(--circuit-base)" strokeWidth={2} />
              <path
                d={trace.d}
                pathLength={1}
                className="circuit-trace-lit"
                style={delayStyle(trace.drawDelay)}
                stroke="var(--brand)"
                strokeOpacity={0.45}
                strokeWidth={2}
              />
              <path
                d={trace.d}
                pathLength={1}
                className="circuit-pulse"
                style={delayStyle(trace.pulse.delay, trace.pulse.duration)}
                stroke="var(--circuit-pulse)"
                strokeWidth={2.5}
              />
              <circle
                cx={trace.pad.x}
                cy={trace.pad.y}
                r={4}
                stroke="var(--circuit-muted)"
                strokeWidth={1.5}
                fill="var(--background)"
              />
              <circle
                className="circuit-fade-in"
                style={delayStyle(trace.drawDelay)}
                cx={trace.pad.x}
                cy={trace.pad.y}
                r={4}
                stroke="var(--brand)"
                strokeWidth={1.5}
                fill="var(--background)"
              />
              <rect
                x={trace.pinX - 3}
                y={chipStart - PIN_LENGTH}
                width={6}
                height={PIN_LENGTH}
                rx={1}
                fill="var(--circuit-muted)"
              />
              <rect
                className="circuit-power"
                x={trace.pinX - 3}
                y={chipStart - PIN_LENGTH}
                width={6}
                height={PIN_LENGTH}
                rx={1}
                fill="var(--brand)"
              />
            </g>
          ))}
        </g>
      ))}

      {/* Badan chip: sengaja gelap di kedua tema, seperti chip asli (--chip-body) */}
      <rect
        x={chipStart}
        y={chipStart}
        width={chipSize}
        height={chipSize}
        rx={14}
        fill="var(--chip-body)"
        stroke="rgb(148 163 184 / 0.3)"
        strokeWidth={1.5}
      />
      <rect
        className="circuit-power"
        x={chipStart}
        y={chipStart}
        width={chipSize}
        height={chipSize}
        rx={14}
        fill="none"
        stroke="var(--brand)"
        strokeOpacity={0.8}
        strokeWidth={1.5}
      />
      <circle cx={chipStart + 18} cy={chipStart + 18} r={4} fill="rgb(148 163 184 / 0.4)" />

      {/* Die: menyala saat power on, lalu garis scan bergerak turun */}
      <rect
        x={CENTER - 50}
        y={CENTER - 50}
        width={100}
        height={100}
        rx={8}
        fill="var(--chip-die)"
        stroke="rgb(148 163 184 / 0.2)"
      />
      <g className="circuit-power">
        <rect
          x={CENTER - 50}
          y={CENTER - 50}
          width={100}
          height={100}
          rx={8}
          fill="url(#chip-die)"
          stroke="var(--brand)"
          strokeOpacity={0.6}
        />
        {CORE_CELLS.map(({ row, col, delay, duration }) => (
          <g key={`${row}-${col}`}>
            <rect
              x={CENTER - 36 + col * 19}
              y={CENTER - 36 + row * 19}
              width={15}
              height={15}
              rx={2}
              fill="var(--brand)"
              fillOpacity={(row + col) % 3 === 0 ? 0.35 : 0.12}
            />
            <rect
              className="circuit-core"
              style={delayStyle(delay, duration)}
              x={CENTER - 36 + col * 19}
              y={CENTER - 36 + row * 19}
              width={15}
              height={15}
              rx={2}
              fill="var(--brand)"
            />
          </g>
        ))}
      </g>
      <rect
        className="circuit-scan"
        x={CENTER - 46}
        y={CENTER - 44}
        width={92}
        height={2}
        fill="url(#chip-scan)"
      />
      <text
        className="circuit-power font-mono"
        x={CENTER}
        y={chipStart + chipSize - 14}
        textAnchor="middle"
        fontSize={11}
        letterSpacing={2}
        fill="var(--brand)"
      >
        {"</> CORE"}
      </text>
    </svg>
  );
}
