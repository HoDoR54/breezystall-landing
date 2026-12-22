export type Point = { x: number; y: number };

function quad(p0: Point, p1: Point, p2: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

function toPath(pts: Point[]) {
  return `M${pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join("L")}Z`;
}

// Builds a tapered ribbon path from p0 -> p2 (via control p1).
// Width grows from w0 at the start to w1 at the end.
function ribbon(p0: Point, p1: Point, p2: Point, w0: number, w1: number) {
  const steps = 24;
  const left: Point[] = [];
  const right: Point[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const pt = quad(p0, p1, p2, t);
    const next = quad(p0, p1, p2, Math.min(t + 0.01, 1));
    const prev = quad(p0, p1, p2, Math.max(t - 0.01, 0));
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;
    const w = w0 + (w1 - w0) * t;
    left.push({ x: pt.x + (nx * w) / 2, y: pt.y + (ny * w) / 2 });
    right.push({ x: pt.x - (nx * w) / 2, y: pt.y - (ny * w) / 2 });
  }

  return toPath([...left, ...right.reverse()]);
}

// Same tapered ribbon, but following an arbitrary sampled centerline.
function ribbonFromPoints(points: Point[], w0: number, w1: number) {
  const left: Point[] = [];
  const right: Point[] = [];
  const n = points.length - 1;

  for (let i = 0; i <= n; i++) {
    const p = points[i];
    const prev = points[Math.max(i - 1, 0)];
    const next = points[Math.min(i + 1, n)];
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;
    const w = w0 + (w1 - w0) * (i / n);
    left.push({ x: p.x + (nx * w) / 2, y: p.y + (ny * w) / 2 });
    right.push({ x: p.x - (nx * w) / 2, y: p.y - (ny * w) / 2 });
  }

  return toPath([...left, ...right.reverse()]);
}

type StrokeProps = {
  startWidth: number;
  endWidth: number;
  opacity?: number;
  fill?: string;
  filter?: string;
};

type SwooshLineProps = StrokeProps & {
  start: Point;
  control: Point;
  end: Point;
};

export function SwooshLine({
  start,
  control,
  end,
  startWidth,
  endWidth,
  opacity = 1,
  fill = "url(#swoosh-grad)",
  filter,
}: SwooshLineProps) {
  return (
    <path
      d={ribbon(start, control, end, startWidth, endWidth)}
      fill={fill}
      opacity={opacity}
      filter={filter}
    />
  );
}

type SwooshCurveProps = StrokeProps & {
  points: Point[];
};

export function SwooshCurve({
  points,
  startWidth,
  endWidth,
  opacity = 1,
  fill = "url(#swoosh-grad)",
  filter,
}: SwooshCurveProps) {
  return (
    <path
      d={ribbonFromPoints(points, startWidth, endWidth)}
      fill={fill}
      opacity={opacity}
      filter={filter}
    />
  );
}
