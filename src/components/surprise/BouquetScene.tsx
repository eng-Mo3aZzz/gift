import { useEffect, useRef, useState, type CSSProperties } from "react";
import bouquetImg from "@/assets/bouquet.webp";
import { seeded } from "@/lib/seeded";
import { cn } from "@/lib/utils";
import { Butterfly } from "./Butterfly";
import { Envelope } from "./Envelope";

const rand = seeded(7);
const SPARKLES = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2 + rand() * 0.4;
  const radius = 0.46 + rand() * 0.14;
  return {
    left: 50 + Math.cos(angle) * radius * 100,
    top: 42 + Math.sin(angle) * radius * 80,
    size: 8 + rand() * 12,
    duration: 2.4 + rand() * 2.6,
    delay: -rand() * 5,
  };
});

const FALLING = [
  { left: 24, delay: 0 },
  { left: 60, delay: 4.5 },
  { left: 78, delay: 8.2 },
];

/* Positions are fractions of the stage width (the stage is 1 wide and 1.25 tall). */
const KNOT = { x: 0.5, y: 0.875 };
const ENVELOPE = { x: 0.72, y: 1.0, width: 0.3 };
const PERCH = { x: 0.83, y: 0.915 };

const arrivalPath = (s: number) => {
  const p = (x: number, y: number) => `${(x * s).toFixed(1)},${(y * s).toFixed(1)}`;
  return [
    `M ${p(-0.35, 0.25)}`,
    `C ${p(-0.05, 0.02)} ${p(0.3, -0.06)} ${p(0.52, 0.06)}`,
    `S ${p(1.0, 0.3)} ${p(0.94, 0.62)}`,
    `S ${p(0.6, 1.16)} ${p(0.3, 1.0)}`,
    `S ${p(-0.02, 0.56)} ${p(0.2, 0.4)}`,
    `S ${p(0.72, 0.3)} ${p(0.88, 0.56)}`,
    `S ${p(0.87, 1.04)} ${p(PERCH.x, PERCH.y)}`,
  ].join(" ");
};

const leavingPath = (s: number) => {
  const p = (x: number, y: number) => `${(x * s).toFixed(1)},${(y * s).toFixed(1)}`;
  return `M ${p(PERCH.x, PERCH.y)} C ${p(0.8, 0.6)} ${p(1.0, 0.3)} ${p(0.7, 0.05)} S ${p(0.9, -0.7)} ${p(1.3, -1.0)}`;
};

type Step = "bouquet" | "envelope" | "flying" | "landed" | "opening";

export function BouquetScene({ onDone }: { onDone: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLButtonElement>(null);
  const [s, setS] = useState(0);
  const [step, setStep] = useState<Step>("bouquet");
  const [from, setFrom] = useState<{ x: number; y: number; scale: number } | null>(null);
  const [flapOpen, setFlapOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setS(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The bouquet arrives first, then the envelope, then the butterfly finds it.
  useEffect(() => {
    const timers = [
      setTimeout(() => setStep((c) => (c === "bouquet" ? "envelope" : c)), 2200),
      setTimeout(() => setStep((c) => (c === "envelope" ? "flying" : c)), 3100),
      setTimeout(() => setStep((c) => (c === "flying" ? "landed" : c)), 3100 + 6500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (step !== "opening") return;
    const timers = [
      setTimeout(() => setFlapOpen(true), 1250),
      setTimeout(() => setLeaving(true), 4300),
      setTimeout(onDone, 5000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [step, onDone]);

  const openEnvelope = () => {
    if (step === "opening" || step === "bouquet") return;
    const rect = envelopeRef.current?.getBoundingClientRect();
    if (rect) {
      const bigWidth = Math.min(window.innerWidth * 0.76, 400);
      setFrom({
        x: rect.left + rect.width / 2 - window.innerWidth / 2,
        y: rect.top + rect.height / 2 - window.innerHeight * 0.58,
        scale: rect.width / bigWidth,
      });
    }
    setStep("opening");
  };

  const opening = step === "opening";
  const showEnvelope = step !== "bouquet";
  const showButterfly = s > 0 && (step === "flying" || step === "landed" || opening);
  const string = {
    dx: (ENVELOPE.x - ENVELOPE.width / 2 + 0.03 - KNOT.x) * s,
    dy: (ENVELOPE.y - ENVELOPE.width / 3 + 0.02 - KNOT.y) * s,
  };

  return (
    <section className={cn("scene", leaving && "scene-leaving")}>
      <div ref={stageRef} className="bouquet-stage">
        <div className={cn("bouquet-halo", opening && "fade-away")} />
        <div className={cn("bouquet-shadow", opening && "fade-away")} />

        <div className="bouquet-float">
          <img
            src={bouquetImg}
            alt="A bouquet of blush and white roses, pink peonies and baby's breath, wrapped in cream and pink paper and tied with a satin ribbon"
            width={1024}
            height={1280}
            fetchPriority="high"
            draggable={false}
            className={cn("absolute inset-0 h-full w-full select-none", opening && "fade-away")}
          />

          {showEnvelope && s > 0 && (
            <>
              <span
                className={cn("string reveal", opening && "invisible")}
                style={{
                  left: KNOT.x * s,
                  top: KNOT.y * s,
                  width: Math.hypot(string.dx, string.dy),
                  rotate: `${Math.atan2(string.dy, string.dx)}rad`,
                }}
                aria-hidden="true"
              />
              <button
                ref={envelopeRef}
                type="button"
                onClick={openEnvelope}
                aria-label="Open the envelope"
                className={cn(
                  "reveal absolute cursor-pointer rounded-sm outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                  opening && "invisible",
                )}
                style={{
                  left: (ENVELOPE.x - ENVELOPE.width / 2) * s,
                  top: (ENVELOPE.y - ENVELOPE.width / 3) * s,
                  rotate: "-7deg",
                }}
              >
                <Envelope width={`${ENVELOPE.width * s}px`} />
              </button>
            </>
          )}

          {showButterfly && (
            <Butterfly
              path={opening ? leavingPath(s) : arrivalPath(s)}
              size={s * 0.2}
              mode={opening ? "leaving" : step === "landed" ? "resting" : "arriving"}
            />
          )}

          {step === "landed" && (
            <button
              type="button"
              onClick={openEnvelope}
              className="click-label absolute -translate-x-1/2 cursor-pointer whitespace-nowrap rounded-full border border-rose-gold/50 bg-card/85 px-4 py-1.5 font-display text-base font-medium italic text-rose-gold-deep shadow-(--shadow-soft) backdrop-blur-sm sm:text-lg"
              style={{ left: ENVELOPE.x * s, top: (ENVELOPE.y + ENVELOPE.width / 3 + 0.045) * s }}
            >
              Click Here {"\u2661"}
            </button>
          )}
        </div>

        <div className={cn("pointer-events-none absolute inset-0", opening && "fade-away")} aria-hidden="true">
          {SPARKLES.map((sp, i) => (
            <span
              key={i}
              className="star"
              style={{
                left: `${sp.left}%`,
                top: `${sp.top}%`,
                width: sp.size,
                height: sp.size,
                animationDuration: `${sp.duration}s`,
                animationDelay: `${sp.delay}s`,
              }}
            />
          ))}
          {FALLING.map((f, i) => (
            <span
              key={i}
              className="petal"
              style={
                {
                  left: `${f.left}%`,
                  top: "38%",
                  width: 15,
                  height: 17,
                  animationDuration: "11s",
                  animationDelay: `${f.delay}s`,
                  animationFillMode: "backwards",
                  "--drift": `${(i - 1) * 6}vw`,
                } as CSSProperties
              }
            >
              <i />
            </span>
          ))}
        </div>
      </div>

      {opening && (
        <div className="pointer-events-none fixed inset-0 z-30 grid place-items-center pt-[16svh]">
          <div
            className="envelope-arrive"
            style={
              {
                "--fx": `${from?.x ?? 0}px`,
                "--fy": `${from?.y ?? 0}px`,
                "--fs": from?.scale ?? 0.3,
              } as CSSProperties
            }
          >
            <Envelope width="min(76vw, 400px)" open={flapOpen} />
          </div>
        </div>
      )}
    </section>
  );
}
