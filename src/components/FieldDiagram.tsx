import type { Diagram } from '../types';

interface Props {
  diagram: Diagram;
  caption?: string;
}

const W = 320;
const H = 240;
const LOS = 120;

export default function FieldDiagram({ diagram, caption }: Props) {
  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full rounded-2xl border border-ink-200 bg-[#2f7a3f]"
        role="img"
        aria-label={caption || diagram.caption || 'Football diagram'}
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX={8}
            refY={5}
            markerWidth={4}
            markerHeight={4}
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#fde68a" />
          </marker>
        </defs>
        <Field />

        {diagram.zones?.map((z, i) => (
          <g key={`z${i}`}>
            <rect
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              rx={6}
              fill="rgba(255, 230, 120, 0.22)"
              stroke="rgba(255, 230, 120, 0.7)"
              strokeDasharray="4 3"
              strokeWidth={1}
            />
            {z.label && (
              <text
                x={z.x + z.w / 2}
                y={z.y + z.h / 2 + 3}
                textAnchor="middle"
                fontSize={9}
                fill="#fff8d8"
                fontWeight={600}
              >
                {z.label}
              </text>
            )}
          </g>
        ))}

        {diagram.routes?.map((r, i) => (
          <Route key={`r${i}`} d={r.d} dashed={r.dashed} />
        ))}

        {diagram.players.map((p, i) => (
          <Player key={`p${i}`} {...p} />
        ))}
      </svg>
      {(caption || diagram.caption) && (
        <p className="text-xs text-ink-500 text-center px-2">
          {caption || diagram.caption}
        </p>
      )}
    </div>
  );
}

function Field() {
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#2f7a3f" />
      <rect x={4} y={4} width={W - 8} height={H - 8} fill="none" stroke="#ffffff" strokeOpacity={0.25} strokeWidth={1} />
      <line x1={0} y1={LOS} x2={W} y2={LOS} stroke="#ffffff" strokeOpacity={0.85} strokeWidth={1.5} />
      {[40, 80, 160, 200].map((y) => (
        <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#ffffff" strokeOpacity={0.18} strokeWidth={0.6} />
      ))}
      {[40, 80, 160, 200].flatMap((y) =>
        [120, 200].map((x) => (
          <line key={`${x}-${y}`} x1={x - 3} y1={y} x2={x + 3} y2={y} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={1} />
        ))
      )}
      <text x={8} y={LOS - 4} fontSize={8} fill="#ffffff" fillOpacity={0.55}>
        LOS
      </text>
    </g>
  );
}

function Player({
  side,
  label,
  x,
  y,
}: {
  side: 'O' | 'D';
  label: string;
  x: number;
  y: number;
}) {
  const r = 11;
  const isD = side === 'D';
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={isD ? '#1f2937' : '#ffffff'}
        stroke={isD ? '#ffffff' : '#1f2937'}
        strokeWidth={1.5}
      />
      <text
        x={x}
        y={y + 3}
        textAnchor="middle"
        fontSize={9}
        fontWeight={700}
        fill={isD ? '#ffffff' : '#1f2937'}
      >
        {label}
      </text>
    </g>
  );
}

function Route({ d, dashed }: { d: string; dashed?: boolean }) {
  return (
    <path
      d={d}
      stroke="#fde68a"
      strokeWidth={1.6}
      fill="none"
      strokeDasharray={dashed ? '4 3' : undefined}
      strokeLinecap="round"
      markerEnd="url(#arrow)"
    />
  );
}
