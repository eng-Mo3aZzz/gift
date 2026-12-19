import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface EnvelopeProps {
  /** Any CSS length; every detail scales from it. */
  width: string;
  open?: boolean;
  className?: string;
}

/** A cream envelope with a wax seal; `open` lifts the flap and slides the letter out. */
export function Envelope({ width, open = false, className }: EnvelopeProps) {
  return (
    <div
      className={cn("envelope", open && "envelope-open", className)}
      style={{ "--e": width } as CSSProperties}
      aria-hidden="true"
    >
      <div className="envelope-back" />
      <div className="envelope-letter">
        <span
          className="font-display font-semibold tracking-[0.18em] text-rose-gold-deep"
          style={{ fontSize: "calc(var(--e) * 0.042)" }}
        >
          CERTIFICATE
        </span>
        <span className="h-px w-1/3 bg-rose-gold/60" />
        <span className="h-px w-1/2 bg-rose-gold/30" />
        <span className="h-px w-2/5 bg-rose-gold/30" />
      </div>
      <div className="envelope-pocket">
        <i />
        <i />
        <i />
      </div>
      <div className="envelope-flap">
        <i />
        <span className="envelope-seal">{"\u2661"}</span>
      </div>
    </div>
  );
}
