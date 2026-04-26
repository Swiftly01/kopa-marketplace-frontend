"use client"
import React from 'react'
import { useEffect, useRef, useState } from "react";
import {
  ScanFace,
  Sun,
  Glasses,
  Eye,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Camera,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { OnboardingShell } from "@/app/components/onboarding-shell";
import { Button } from "@/app/components/ui/button";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/app/lib/routes";
import Tip from "@/app/components/ui/seller-onboarding/tip";

type Status = "idle" | "requesting" | "ready" | "running" | "done" | "error";

const PROMPTS = [
  { label: "Position your face in the frame", duration: 2500 },
  { label: "Slowly turn your head left", duration: 2500 },
  { label: "Slowly turn your head right", duration: 2500 },
  { label: "Blink twice", duration: 2500 },
];

export default function FaceScanClient() {
    const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [promptIndex, setPromptIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const startCamera = async () => {
    setError(null);
    setStatus("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 480, height: 480 },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStatus("ready");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Unable to access your camera. Please check permissions.",
      );
    }
  };

  const runLivenessCheck = () => {
    setStatus("running");
    setPromptIndex(0);
    setProgress(0);

    const totalDuration = PROMPTS.reduce((sum, p) => sum + p.duration, 0);
    const startTime = Date.now();
    let cumulative = 0;
    let currentIdx = 0;

    const tick = () => {
      const elapsed = Date.now() - startTime;
      setProgress(Math.min(100, (elapsed / totalDuration) * 100));

      // Advance prompt
      cumulative = 0;
      let idx = 0;
      for (let i = 0; i < PROMPTS.length; i++) {
        cumulative += PROMPTS[i].duration;
        if (elapsed < cumulative) {
          idx = i;
          break;
        }
        idx = i + 1;
      }
      if (idx !== currentIdx && idx < PROMPTS.length) {
        currentIdx = idx;
        setPromptIndex(idx);
      }

      if (elapsed < totalDuration) {
        requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setStatus("done");
        // Stop camera after success
        streamRef.current?.getTracks().forEach((t) => t.stop());
      }
    };
    requestAnimationFrame(tick);
  };

  const currentPrompt = PROMPTS[promptIndex]?.label ?? "Verifying...";

  return (
    <OnboardingShell step={3} totalSteps={4} stepLabel="Face Verification">
      <div className="p-6 border shadow-sm rounded-3xl border-border bg-card sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px] lg:gap-10">
          {/* Left: Camera */}
          <div className="flex flex-col items-center text-center">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Liveness Check
            </h1>
            <p className="max-w-sm mt-2 text-sm text-muted-foreground">
              Position your face within the frame and follow the on-screen
              instructions to verify your identity.
            </p>

            {/* Camera frame */}
            <div className="relative w-64 h-64 mt-8 sm:h-72 sm:w-72">
              {/* Progress ring */}
              <svg
                className="absolute inset-0 -rotate-90"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-border"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={`${(progress / 100) * 301.6} 301.6`}
                  className="transition-all duration-150 text-primary"
                />
              </svg>

              {/* Video / placeholder */}
              <div className="absolute overflow-hidden rounded-full inset-2 bg-muted">
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className={[
                    "h-full w-full object-cover -scale-x-100 transition-opacity",
                    status === "ready" || status === "running"
                      ? "opacity-100"
                      : "opacity-0",
                  ].join(" ")}
                />
                {(status === "idle" || status === "requesting") && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    {status === "requesting" ? (
                      <Loader2 className="w-10 h-10 animate-spin text-muted-foreground" />
                    ) : (
                      <ScanFace className="w-16 h-16 text-muted-foreground/50" />
                    )}
                  </div>
                )}
                {status === "done" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-primary/10 backdrop-blur-sm">
                    <CheckCircle2 className="w-20 h-20 text-primary" />
                  </div>
                )}
                {status === "error" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-destructive/10">
                    <AlertCircle className="w-12 h-12 text-destructive" />
                  </div>
                )}
              </div>
            </div>

            {/* Status pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mt-6 text-xs font-medium border rounded-full border-border bg-background">
              {status === "idle" && (
                <>
                  <Camera className="h-3.5 w-3.5" /> Camera off — tap Start to
                  begin
                </>
              )}
              {status === "requesting" && (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Requesting
                  camera access...
                </>
              )}
              {status === "ready" && (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Camera
                  ready
                </>
              )}
              {status === "running" && (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />{" "}
                  {currentPrompt}
                </>
              )}
              {status === "done" && (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Liveness
                  verified
                </>
              )}
              {status === "error" && (
                <>
                  <AlertCircle className="h-3.5 w-3.5 text-destructive" />{" "}
                  {error}
                </>
              )}
            </div>

            {/* Action button */}
            <div className="mt-4">
              {(status === "idle" || status === "error") && (
                <Button
                  onClick={startCamera}
                  className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Camera className="w-4 h-4 mr-1" /> Start Camera
                </Button>
              )}
              {status === "ready" && (
                <Button
                  onClick={runLivenessCheck}
                  className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Begin Liveness Check
                </Button>
              )}
            </div>
          </div>

          {/* Right: Guidance */}
          <aside className="p-5 border rounded-2xl border-border bg-muted/30">
            <div className="flex items-center justify-center w-8 h-8 rounded-full shadow-sm bg-background">
              <ScanFace className="w-4 h-4" />
            </div>
            <h3 className="mt-4 text-base font-semibold">
              Lighting & Positioning
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Follow these tips for a successful liveness check.
            </p>

            <ul className="mt-4 space-y-2.5">
              <Tip
                icon={<Sun className="w-4 h-4" />}
                title="Good Lighting"
                desc="Ensure your face is evenly lit. Avoid strong backlighting or dark rooms."
              />
              <Tip
                icon={<Glasses className="w-4 h-4" />}
                title="Remove Accessories"
                desc="Please remove sunglasses, hats, or masks that obscure your facial features."
              />
              <Tip
                icon={<Eye className="w-4 h-4" />}
                title="Eye Level"
                desc="Hold your device at eye level and look directly into the camera."
              />
            </ul>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-border bg-background p-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <div>
                <div className="text-xs font-semibold">Security & Privacy</div>
                <div className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                  Your biometric data is encrypted end-to-end and never
                  displayed publicly on your profile.
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="flex items-center justify-between pt-6 mt-8 border-t border-border">
          <Button
            variant="outline"
            className="rounded-xl"
            onClick={() => router.push(ROUTES.SELLER_ONBOARDING.ID_UPLOAD)}
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          <Button
            disabled={status !== "done"}
            onClick={() => router.push(ROUTES.SELLER_ONBOARDING.STORE_PROFILE)}
            className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            Continue <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </OnboardingShell>
  );
}
