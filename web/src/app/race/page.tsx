"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { GridLights } from "@/components/grid-lights";

export default function RacePage() {
  const router = useRouter();
  const lightsOutAt = useRef<number | null>(null);
  const responded = useRef(false);
  const [status, setStatus] = useState("Lights on — hold");
  const [jumped, setJumped] = useState(false);
  const [runKey, setRunKey] = useState(0);

  const resetRace = useCallback(() => {
    lightsOutAt.current = null;
    responded.current = false;
    setJumped(false);
    setStatus("Lights on — hold");
    setRunKey((k) => k + 1);
  }, []);

  const finish = useCallback(
    (ms: number) => {
      if (responded.current || jumped) return;
      responded.current = true;
      router.push(`/result?ms=${ms}`);
    },
    [jumped, router],
  );

  const jumpStart = useCallback(() => {
    if (responded.current || jumped) return;
    responded.current = true;
    setJumped(true);
    setStatus("Jump start");
  }, [jumped]);

  const onLightsOut = useCallback(() => {
    lightsOutAt.current = performance.now();
    setStatus("Lights out — react");
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        router.push("/");
        return;
      }

      if (jumped) {
        if (event.code === "Space" || event.key === " ") {
          event.preventDefault();
          resetRace();
        }
        return;
      }

      if (event.code === "Space" || event.key === " ") {
        event.preventDefault();
        if (lightsOutAt.current == null) {
          jumpStart();
          return;
        }
        const ms = Math.round(performance.now() - lightsOutAt.current);
        if (ms < 100) {
          jumpStart();
          return;
        }
        finish(ms);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [finish, jumpStart, jumped, resetRace, router]);

  return (
    <div
      className="relative flex flex-1 flex-col items-center justify-center gap-11 px-5 py-8"
      onClick={() => {
        if (jumped) return;
        if (lightsOutAt.current == null) {
          jumpStart();
          return;
        }
        const ms = Math.round(performance.now() - lightsOutAt.current);
        if (ms < 100) {
          jumpStart();
          return;
        }
        finish(ms);
      }}
    >
      {jumped && (
        <div
          className="pointer-events-none absolute inset-0 z-10 animate-[gr-jump-flash_0.55s_ease-out]"
          aria-hidden
        />
      )}

      <div className="absolute top-5 left-6 z-20 flex items-center gap-2.5">
        <div
          className={`h-2 w-2 ${jumped ? "bg-grid-red animate-[gr-blink_0.4s_steps(1)_infinite]" : "bg-grid-red"}`}
        />
        <span
          className={`text-[10.5px] font-bold tracking-[.2em] uppercase ${
            jumped ? "text-grid-red" : "text-grid-steel"
          }`}
        >
          {status}
        </span>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          router.push("/");
        }}
        className="text-grid-steel hover:border-grid-red hover:text-grid-ink absolute top-5 right-6 z-20 flex items-center gap-3 border-2 border-white/[.24] px-4 py-2.5 text-[10.5px] font-bold tracking-[.2em] uppercase transition-colors"
      >
        Exit
        <kbd className="text-grid-dim border border-white/[.16] px-1.5 py-0.5 text-[9px] font-bold tracking-[.12em]">
          Esc
        </kbd>
      </button>

      {jumped ? (
        <div
          className="relative z-20 flex flex-col items-center gap-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-center">
            <h2 className="text-grid-red m-0 text-[clamp(48px,12vw,96px)] leading-[.85] font-black tracking-[-.02em] uppercase [font-stretch:70%]">
              Jump
              <br />
              Start
            </h2>
            <p className="text-grid-steel mt-5 text-[11px] font-bold tracking-[.2em] uppercase">
              False start — wait for lights out
            </p>
          </div>
          <button
            type="button"
            onClick={resetRace}
            className="bg-grid-red hover:bg-grid-red-hover active:bg-grid-red-active flex min-w-[220px] items-center justify-between gap-5 px-[22px] py-4 text-[14px] font-black tracking-[.08em] text-white uppercase [font-stretch:80%]"
          >
            Try again<span className="text-lg leading-none">→</span>
          </button>
          <span className="text-grid-dim text-[10.5px] font-bold tracking-[.16em] uppercase">
            or press space
          </span>
        </div>
      ) : (
        <>
          <GridLights
            key={runKey}
            size="lg"
            animate
            onLightsOut={onLightsOut}
          />
          <div className="text-[11px] font-bold tracking-[.2em] text-[#4c4c55] uppercase">
            Click, tap or press space
          </div>
        </>
      )}
    </div>
  );
}
