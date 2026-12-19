import type { CSSProperties } from "react";
import { seeded } from "@/lib/seeded";

const rand = seeded(20261219);
const between = (min: number, max: number) => min + rand() * (max - min);

const PETALS = Array.from({ length: 12 }, () => ({
  left: between(0, 100),
  size: between(12, 22),
  duration: between(13, 22),
  delay: -between(0, 22),
  drift: between(-10, 14),
  spin: between(200, 620),
  opacity: between(0.55, 0.9),
}));

const MOTES = Array.from({ length: 26 }, () => ({
  left: between(2, 98),
  top: between(3, 97),
  size: between(1.5, 3.5),
  duration: between(3, 7),
  delay: -between(0, 7),
}));

/** Soft light, drifting petals and tiny glowing particles behind every scene. */
export function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="glow-orb bg-baby-pink" style={{ left: "-12%", top: "-8%", width: "55vmax", height: "55vmax" }} />
      <div
        className="glow-orb bg-lavender"
        style={{ right: "-18%", bottom: "-14%", width: "60vmax", height: "60vmax", animationDelay: "-6s" }}
      />
      <div
        className="glow-orb bg-card"
        style={{ left: "25%", top: "30%", width: "45vmax", height: "45vmax", animationDelay: "-11s" }}
      />
      {MOTES.map((m, i) => (
        <span
          key={`m${i}`}
          className="mote"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: m.size,
            height: m.size,
            animationDuration: `${m.duration}s`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}
      {PETALS.map((p, i) => (
        <span
          key={`p${i}`}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.15,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--drift": `${p.drift}vw`,
              "--spin": `${p.spin}deg`,
            } as CSSProperties
          }
        >
          <i />
        </span>
      ))}
    </div>
  );
}
