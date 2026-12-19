import { useEffect, useRef, useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CERTIFICATE,
  drawCertificate,
  formatCertificateDate,
  loadCertificateFonts,
} from "@/lib/certificate";
import { deliverFile } from "@/lib/download";
import { Confetti } from "./Confetti";

const FILE_NAME = "Salma-Hossam-Certificate-of-Excellence.png";

export function CertificateScene({ onReplay }: { onReplay: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<Blob | null>(null);
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    let cancelled = false;
    const today = new Date();
    setDate(formatCertificateDate(today));
    void loadCertificateFonts().then(() => {
      const canvas = canvasRef.current;
      if (cancelled || !canvas) return;
      drawCertificate(canvas, today);
      // Prepared ahead of the click so the download starts instantly on phones too.
      canvas.toBlob((blob) => {
        if (!cancelled && blob) setImage(blob);
      }, "image/png");
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="scene justify-start! overflow-y-auto px-4 py-6 sm:justify-center!">
      <Confetti />
      <div className="my-auto flex flex-col items-center">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`${CERTIFICATE.title}. ${CERTIFICATE.award}. ${CERTIFICATE.presentedTo} ${CERTIFICATE.recipient}. ${CERTIFICATE.recognition.join(" ")} ${CERTIFICATE.awarded.join(" ")} Special title: ${CERTIFICATE.specialTitle}. Presented by ${CERTIFICATE.presenter}. Date: ${date}.`}
          className="certificate-paper"
        />
        <div className="reveal mt-6 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "1.2s" }}>
          <Button
            variant="romance"
            size="pill"
            disabled={!image}
            onClick={() => {
              if (image) void deliverFile(image, FILE_NAME);
            }}
          >
            <Download />
            Download Certificate
          </Button>
          <Button variant="soft" size="pill" onClick={onReplay}>
            <RotateCcw />
            Replay the Surprise
          </Button>
        </div>
      </div>
    </section>
  );
}
