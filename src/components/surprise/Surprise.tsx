import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Ambient } from "./Ambient";
import { BouquetScene } from "./BouquetScene";
import { CertificateScene } from "./CertificateScene";
import { GreetingScene } from "./GreetingScene";

type Scene = "greeting" | "bouquet" | "certificate";

export function Surprise() {
  const [scene, setScene] = useState<Scene>("greeting");
  const [musicStarted, setMusicStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  const openSurprise = () => {
    const audio = audioRef.current;
    if (audio && audio.paused) {
      audio.volume = 0.4;
      // Browsers only allow sound after a tap, which this is.
      void audio.play().catch(() => undefined);
    }
    setMusicStarted(true);
    setScene("bouquet");
  };

  const showCertificate = useCallback(() => setScene("certificate"), []);

  return (
    <main className="dream-bg relative h-svh w-full overflow-hidden">
      <Ambient />
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}its-you.mp3`} loop preload="auto" />

      {musicStarted && (
        <Button
          variant="soft"
          size="icon-lg"
          className="reveal fixed right-4 top-4 z-40 [&_svg]:size-[18px]"
          aria-label={muted ? "Unmute music" : "Mute music"}
          aria-pressed={muted}
          onClick={() => setMuted((m) => !m)}
        >
          {muted ? <VolumeX /> : <Volume2 />}
        </Button>
      )}

      {scene === "greeting" && <GreetingScene onOpen={openSurprise} />}
      {scene === "bouquet" && <BouquetScene onDone={showCertificate} />}
      {scene === "certificate" && <CertificateScene onReplay={() => setScene("greeting")} />}
    </main>
  );
}
