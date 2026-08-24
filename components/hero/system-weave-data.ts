const VIEW_WIDTH = 440;
const VIEW_HEIGHT = 340;
const SAMPLES = 48;

function buildWavePath(phase: number, amplitude: number, centerY: number, cycles: number): string {
  const points: string[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const t = i / SAMPLES;
    const x = t * VIEW_WIDTH;
    const y = centerY + Math.sin(t * cycles * Math.PI * 2 + phase) * amplitude;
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
  { id: "strand-1", d: buildWavePath(0, 85, 130, 2.6) },
  { id: "strand-2", d: buildWavePath(Math.PI * 0.4, 75, 150, 2.6) },
  { id: "strand-3", d: buildWavePath(Math.PI * 0.8, 65, 170, 2.6) },
  { id: "strand-4", d: buildWavePath(Math.PI * 1.2, 78, 190, 2.6) },
  { id: "strand-5", d: buildWavePath(Math.PI * 1.6, 70, 210, 2.6) },
];
