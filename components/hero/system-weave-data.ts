const VIEW_WIDTH = 400;
const VIEW_HEIGHT = 520;
const SAMPLES = 48;

function buildWavePath(phase: number, amplitude: number, centerX: number, cycles: number): string {
  const points: string[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const t = i / SAMPLES;
    const y = t * VIEW_HEIGHT;
    const x = centerX + Math.sin(t * cycles * Math.PI * 2 + phase) * amplitude;
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return points.join(" ");
}

export const WEAVE_VIEW_BOX = `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`;

export interface WeaveStrand {
  id: string;
  d: string;
}

export const WEAVE_STRANDS: WeaveStrand[] = [
  { id: "strand-1", d: buildWavePath(0, 68, 176, 2.4) },
  { id: "strand-2", d: buildWavePath(Math.PI * 0.4, 58, 196, 2.4) },
  { id: "strand-3", d: buildWavePath(Math.PI * 0.8, 48, 208, 2.4) },
  { id: "strand-4", d: buildWavePath(Math.PI * 1.2, 62, 190, 2.4) },
  { id: "strand-5", d: buildWavePath(Math.PI * 1.6, 54, 204, 2.4) },
];
