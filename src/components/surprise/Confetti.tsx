import type { CSSProperties } from "react";
import { seeded } from "@/lib/seeded";

const rand = seeded(1912);
const COLORS = ["bg-blush", "bg-baby-pink", "bg-lavender", "bg-rose-gold", "bg-gold", "bg-card"];

const PIECES = Array.from({ length: 64 }, (_, i) => ({
  left: rand() * 100,
  width: 5 + rand() * 6,
  height: 8 + rand() * 9,
  round: rand() > 0.65,
  color: COLORS[i % COLORS.length] ?? "bg-blush",
  duration: 3.8 + rand() * 3.2,
  delay: rand() * 1.6,
  drift: (rand() - 0.5) * 30,
  spin: 300 + rand() * 700,
}));

/** One soft shower when the certificate appears. */
export function Confetti() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {PIECES.map((p, i) => (
        <span
          key={i}
          className={`confetti ${p.color} ${p.round ? "rounded-full" : "rounded-[1px]"}`}
          style={
            {
              left: `${p.left}%`,
              width: p.width,
              height: p.round ? p.width : p.height,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--drift": `${p.drift}vw`,
              "--spin": `${p.spin}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
