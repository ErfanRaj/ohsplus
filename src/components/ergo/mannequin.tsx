import { forwardRef } from "react";
import type { LiftInput, RiskLevel } from "@/lib/niosh";

export const RISK_COLOR: Record<RiskLevel, string> = { low: "var(--eg-ok)", moderate: "var(--hz-amber)", high: "var(--hz-red)" };
const S = 1.6, G = 320, ANKLE = 80;

/** Side-view 3D-shaded schematic on an engineering grid whose posture follows H, V, D and A. */
export const Mannequin = forwardRef<SVGSVGElement, { input: LiftInput; risk: RiskLevel }>(({ input, risk }, ref) => {
  const c = RISK_COLOR[risk];
  const V = Math.min(Math.max(input.V, 0), 175), H = Math.min(Math.max(input.H, 0), 80);
  const hand = { x: ANKLE + H * S, y: G - V * S };
  const squat = Math.max(0, 50 - V) * 0.9;
  const hip = { x: ANKLE - 6 - squat * 0.3, y: G - 150 + squat };
  const knee = { x: ANKLE + 14 + squat * 0.6, y: (G + hip.y) / 2 + squat * 0.2 };
  const lean = Math.min(85, Math.max(0, (95 - V) * 0.75 + Math.max(0, H - 30) * 0.6)) * (Math.PI / 180);
  const sh = { x: hip.x + 85 * Math.sin(lean), y: hip.y - 85 * Math.cos(lean) };
  const head = { x: sh.x + 22 * Math.sin(lean), y: sh.y - 22 * Math.cos(lean) };
  const dx = hand.x - sh.x, dy = hand.y - sh.y, dist = Math.hypot(dx, dy), half = 58;
  const reach = dist >= 2 * half;
  const off = reach ? 0 : Math.sqrt(half * half - (dist / 2) ** 2);
  const elbow = { x: (sh.x + hand.x) / 2 - (dy / dist) * off * -1, y: (sh.y + hand.y) / 2 + (dx / dist) * off };
  const lumbar = { x: hip.x + 14 * Math.sin(lean), y: hip.y - 14 * Math.cos(lean) };
  const destY = G - Math.min(175, V + input.D) * S;
  const bx = hand.x - 2, by = hand.y - 14;
  return (
    <svg ref={ref} viewBox="0 0 300 340" className="h-full w-full" role="img" aria-label="آدمک شماتیک وضعیت بلند کردن بار">
      <defs>
        <pattern id="eg-minor" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="var(--eg-cyan)" strokeOpacity=".08" strokeWidth=".6" />
        </pattern>
        <pattern id="eg-major" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="url(#eg-minor)" />
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke="var(--eg-cyan)" strokeOpacity=".18" strokeWidth="1" />
        </pattern>
        <linearGradient id="eg-limb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--eg-ink)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--eg-cyan)" stopOpacity=".55" />
        </linearGradient>
        <linearGradient id="eg-torso" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c} stopOpacity="1" />
          <stop offset="100%" stopColor="var(--eg-bg)" stopOpacity=".7" />
        </linearGradient>
        <radialGradient id="eg-head" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="var(--eg-ink)" />
          <stop offset="70%" stopColor="var(--eg-cyan)" stopOpacity=".75" />
          <stop offset="100%" stopColor="var(--eg-bg)" stopOpacity=".9" />
        </radialGradient>
        <radialGradient id="eg-joint" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="var(--eg-ink)" />
          <stop offset="100%" stopColor="var(--eg-cyan)" stopOpacity=".6" />
        </radialGradient>
      </defs>
      <rect width="300" height="340" fill="var(--eg-bg)" />
      <rect width="300" height={G} fill="url(#eg-major)" />
      {/* Scale ticks on V axis (left) and H axis (floor) */}
      {[0, 50, 100, 150].map((v) => {
        const y = G - v * S;
        return (
          <g key={`v-${v}`}>
            <line x1="0" y1={y} x2="8" y2={y} stroke="var(--eg-cyan)" strokeOpacity=".45" strokeWidth="1" />
            {v > 0 && <text x="10" y={y + 3} fill="var(--eg-cyan)" fillOpacity=".5" fontSize="8" fontFamily="Times New Roman">{v}</text>}
          </g>
        );
      })}
      {[25, 50, 75].map((h) => {
        const x = ANKLE + h * S;
        return <line key={`h-${h}`} x1={x} y1={G - 4} x2={x} y2={G + 4} stroke="var(--eg-cyan)" strokeOpacity=".45" strokeWidth="1" />;
      })}
      <line x1="10" y1={G} x2="290" y2={G} stroke="var(--eg-cyan)" strokeOpacity=".55" strokeWidth="2" />
      {/* Floor shadow */}
      <ellipse cx={ANKLE + 8} cy={G + 1} rx="26" ry="4" fill="var(--eg-cyan)" fillOpacity=".18" />
      {/* D travel */}
      <line x1={hand.x + 26} y1={hand.y} x2={hand.x + 26} y2={destY} stroke="var(--eg-pink)" strokeDasharray="4 4" strokeWidth="1.5" />
      <text x={hand.x + 30} y={(hand.y + destY) / 2} fill="var(--eg-pink)" fontSize="10" fontFamily="Times New Roman">D {input.D}</text>
      {/* H & V */}
      <line x1={ANKLE} y1={G + 10} x2={hand.x} y2={G + 10} stroke="var(--eg-cyan)" strokeWidth="1.5" />
      <text x={(ANKLE + hand.x) / 2 - 12} y={G + 20} fill="var(--eg-cyan)" fontSize="10" fontFamily="Times New Roman">H {input.H}</text>
      <line x1="20" y1={G} x2="20" y2={hand.y} stroke="var(--eg-cyan)" strokeWidth="1.5" />
      <text x="24" y={(G + hand.y) / 2} fill="var(--eg-cyan)" fontSize="10" fontFamily="Times New Roman">V {input.V}</text>
      {/* Back leg (depth layer) */}
      <g stroke="var(--eg-cyan)" strokeOpacity=".35" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <polyline points={`${ANKLE - 6},${G - 5} ${knee.x - 5},${knee.y} ${hip.x - 3},${hip.y}`} />
      </g>
      {/* Front leg */}
      <g stroke="url(#eg-limb)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1={ANKLE} y1={G - 5} x2={knee.x} y2={knee.y} />
        <line x1={knee.x} y1={knee.y} x2={hip.x} y2={hip.y} strokeWidth="14" />
      </g>
      {/* Foot */}
      <path d={`M ${ANKLE - 11} ${G - 2} L ${ANKLE + 16} ${G - 2} Q ${ANKLE + 20} ${G - 6} ${ANKLE + 12} ${G - 8} L ${ANKLE - 6} ${G - 8} Z`} fill="url(#eg-limb)" />
      {/* Torso (3D contoured) */}
      <line x1={hip.x} y1={hip.y} x2={sh.x} y2={sh.y} stroke="url(#eg-torso)" strokeWidth="22" strokeLinecap="round" />
      <line x1={hip.x} y1={hip.y} x2={sh.x} y2={sh.y} stroke={c} strokeOpacity=".55" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 5" />
      {/* Head */}
      <circle cx={head.x} cy={head.y} r="15.5" fill="url(#eg-head)" stroke="var(--eg-cyan)" strokeOpacity=".5" strokeWidth="1" />
      {/* Arm */}
      <g stroke="url(#eg-limb)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1={sh.x} y1={sh.y} x2={elbow.x} y2={elbow.y} strokeWidth="10" strokeDasharray={reach ? "6 4" : undefined} />
        <line x1={elbow.x} y1={elbow.y} x2={hand.x} y2={hand.y} strokeDasharray={reach ? "6 4" : undefined} />
      </g>
      {/* Shaded Joints */}
      <circle cx={sh.x} cy={sh.y} r="6.5" fill="url(#eg-joint)" />
      <circle cx={elbow.x} cy={elbow.y} r="5" fill="url(#eg-joint)" />
      <circle cx={hip.x} cy={hip.y} r="7" fill="url(#eg-joint)" />
      <circle cx={knee.x} cy={knee.y} r="6" fill={squat > 20 ? c : "url(#eg-joint)"} />
      <circle className="eg-pulse" cx={lumbar.x} cy={lumbar.y} r="8" fill={c} fillOpacity=".85" stroke="var(--eg-ink)" strokeWidth="1.2" />
      {/* 3D Isometric Load Box */}
      <g>
        <polygon points={`${bx},${by} ${bx + 8},${by - 7} ${bx + 42},${by - 7} ${bx + 34},${by}`} fill={c} fillOpacity=".65" stroke="var(--eg-ink)" strokeWidth=".8" />
        <polygon points={`${bx + 34},${by} ${bx + 42},${by - 7} ${bx + 42},${by + 21} ${bx + 34},${by + 28}`} fill={c} fillOpacity=".45" stroke="var(--eg-ink)" strokeWidth=".8" />
        <rect x={bx} y={by} width="34" height="28" rx="2" fill={c} fillOpacity=".9" stroke="var(--eg-ink)" strokeWidth="1" />
        <text x={bx + 17} y={by + 18} textAnchor="middle" fill="var(--eg-bg)" fontSize="10" fontWeight="bold" fontFamily="Times New Roman">{input.load}kg</text>
      </g>
      {input.A > 0 && (
        <g>
          <path d={`M ${hip.x - 22} ${hip.y + 8} A 24 10 0 1 0 ${hip.x + 22} ${hip.y + 8}`} stroke="var(--eg-pink)" strokeWidth="2" fill="none" />
          <text x={hip.x - 30} y={hip.y + 34} fill="var(--eg-pink)" fontSize="10" fontFamily="Times New Roman">A {input.A}°</text>
        </g>
      )}
    </svg>
  );
});
Mannequin.displayName = "Mannequin";
