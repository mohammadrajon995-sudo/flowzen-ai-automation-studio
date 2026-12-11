import { useReducedMotion } from "framer-motion";
import { Bot, Sparkles, User, Zap } from "lucide-react";

const NODES = [
  { x: 70, y: 70, label: "Customer", icon: User },
  { x: 330, y: 70, label: "AI Processing", icon: Bot },
  { x: 330, y: 290, label: "Automation", icon: Zap },
  { x: 70, y: 290, label: "Business Result", icon: Sparkles },
];
const PATHS = ["M110 70 C 190 20, 210 120, 290 70", "M330 110 C 390 170, 270 200, 330 250", "M290 290 C 210 340, 190 240, 110 290"];

/** Illustrative workflow: Customer → AI Processing → Automation → Business Result. */
export function WorkflowViz() {
  const reduce = useReducedMotion();
  return (
    <figure className="relative mx-auto w-full max-w-[480px]">
      <svg viewBox="0 0 400 360" className="w-full" role="img" aria-label="Workflow: Customer to AI Processing to Automation to Business Result">
        <defs>
          <pattern id="wf-grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" className="fill-border" /></pattern>
        </defs>
        <rect width="400" height="360" fill="url(#wf-grid)" />
        {PATHS.map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" className="stroke-border" strokeWidth="2" />
            <path d={d} fill="none" className="stroke-orange" strokeWidth="2" strokeDasharray="6 6" style={reduce ? undefined : { animation: `flow-dash 1.2s linear infinite` }} />
            {!reduce && [0, 1].map((k) => (
              <circle key={k} r="4" className="fill-orange">
                <animateMotion dur="2.4s" begin={`${i * 0.8 + k * 1.2}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
          </g>
        ))}
        {NODES.map((n, i) => {
          const Icon = n.icon;
          const last = i === NODES.length - 1;
          return (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r="40" className={last ? "fill-foreground" : "fill-background stroke-foreground"} strokeWidth="1.5" />
              <circle cx={n.x} cy={n.y} r="48" fill="none" className="stroke-orange" strokeWidth="1" style={reduce ? undefined : { animation: `pulse-node 2.4s ease-in-out ${i * 0.6}s infinite` }} />
              <foreignObject x={n.x - 12} y={n.y - 12} width="24" height="24"><Icon className={last ? "h-6 w-6 text-orange" : "h-6 w-6 text-foreground"} /></foreignObject>
              <text x={n.x} y={n.y + 66} textAnchor="middle" className="fill-foreground font-display text-[13px] font-semibold">{n.label}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">Conceptual illustration of an automated workflow.</figcaption>
    </figure>
  );
}

export function MiniFlow({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-0">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2 sm:gap-0">
          <span className={i === steps.length - 1 ? "rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background" : "rounded-full border border-foreground/20 px-3 py-1.5 text-xs font-medium"}>{s}</span>
          {i < steps.length - 1 && <svg aria-hidden viewBox="0 0 40 8" className="hidden h-2 w-10 sm:block"><path d="M0 4 H40" className="stroke-orange" strokeWidth="1.5" strokeDasharray="4 3" style={{ animation: "flow-dash 1s linear infinite" }} /></svg>}
        </li>
      ))}
    </ol>
  );
}
