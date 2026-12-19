import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HELLO = "Hello Lomy! \u2661";
const MESSAGE =
  "This gift is for you because you are the smartest girl I know, and one of the most amazing minds in the world.";

export function GreetingScene({ onOpen }: { onOpen: () => void }) {
  const [typed, setTyped] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const letters = Array.from(HELLO);
  const done = typed >= letters.length;

  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 700 : 115);
    return () => clearTimeout(t);
  }, [typed, done]);

  const open = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(onOpen, 700);
  };

  return (
    <section className={cn("scene px-7 text-center", leaving && "scene-leaving")}>
      <h1
        aria-label={HELLO}
        className="font-display text-rose-gradient min-h-[1.2em] whitespace-nowrap text-[clamp(2.5rem,12.5vw,6rem)] font-medium leading-tight"
      >
        <span aria-hidden="true">{letters.slice(0, typed).join("")}</span>
        {!done && <span className="caret" aria-hidden="true" />}
      </h1>

      <div
        className={cn(
          "mt-7 flex flex-col items-center transition-opacity duration-300",
          done ? "opacity-100" : "opacity-0",
        )}
      >
        {done && (
          <>
            <p
              className="reveal max-w-md text-lg font-light leading-relaxed text-foreground/85 sm:text-xl"
              style={{ animationDelay: "0.4s" }}
            >
              {MESSAGE}
            </p>
            <div className="reveal mt-10" style={{ animationDelay: "1.5s" }}>
              <Button variant="romance" size="pill" onClick={open}>
                Open Your Surprise {"\u2661"}
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
