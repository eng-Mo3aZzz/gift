import butterflyImg from "@/assets/butterfly.webp";
import { cn } from "@/lib/utils";

interface ButterflyProps {
  /** Flight path in pixels, relative to the bouquet stage. */
  path: string;
  size: number;
  mode: "arriving" | "resting" | "leaving";
}

export function Butterfly({ path, size, mode }: ButterflyProps) {
  const wing = { backgroundImage: `url(${butterflyImg})` };
  return (
    <div
      // a new path needs a fresh element so the flight starts from its beginning
      key={mode === "leaving" ? "leaving" : "arriving"}
      className={cn(
        "butterfly",
        mode === "resting" && "butterfly-rest",
        mode === "leaving" && "butterfly-away",
      )}
      style={{ offsetPath: `path('${path}')`, width: size, height: size }}
      aria-hidden="true"
    >
      <div className="wing wing-l" style={wing} />
      <div className="wing wing-r" style={wing} />
    </div>
  );
}
