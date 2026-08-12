"use client";

import { useEffect, useRef, useState } from "react";

type GridLightsProps = {
  litCount?: number;
  size?: "sm" | "lg";
  /** When true, lights turn on one-by-one, then go out after a random delay */
  animate?: boolean;
  /** Fired the moment all lights go out (reaction timer should start) */
  onLightsOut?: () => void;
};

const SIZE_CLASSES: Record<NonNullable<GridLightsProps["size"]>, string> = {
  sm: "w-[clamp(40px,7vw,64px)] shadow-[inset_0_5px_14px_rgba(0,0,0,.9)]",
  lg: "w-[clamp(52px,11vw,120px)] shadow-[inset_0_7px_20px_rgba(0,0,0,.95)]",
};

const GAP_CLASSES: Record<NonNullable<GridLightsProps["size"]>, string> = {
  sm: "gap-[clamp(10px,2vw,22px)]",
  lg: "gap-[clamp(14px,4vw,48px)]",
};

export function GridLights({
  litCount = 0,
  size = "sm",
  animate = false,
  onLightsOut,
}: GridLightsProps) {
  const [lit, setLit] = useState(0);
  const goneOutRef = useRef(false);
  const onLightsOutRef = useRef(onLightsOut);

  useEffect(() => {
    onLightsOutRef.current = onLightsOut;
  }, [onLightsOut]);

  useEffect(() => {
    if (!animate) return;

    // Sequence finished — stay dark
    if (goneOutRef.current) return;

    // All five on — wait a random delay, then lights out
    if (lit >= 5) {
      const delayMs = Math.floor(Math.random() * (3000 - 1000 + 1)) + 1000;
      const id = setTimeout(() => {
        goneOutRef.current = true;
        setLit(0);
        onLightsOutRef.current?.();
      }, delayMs);
      return () => clearTimeout(id);
    }

    // Light the next lamp every 1s
    const id = setTimeout(() => {
      setLit((prev) => prev + 1);
    }, 1000);

    return () => clearTimeout(id);
  }, [animate, lit]);

  const shown = animate ? lit : litCount;

  return (
    <div className={`flex items-center ${GAP_CLASSES[size]}`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const isLit = i < shown;
        return (
          <div
            key={i}
            className={`bg-grid-panel relative aspect-square rounded-full border-2 border-white/[.14] ${SIZE_CLASSES[size]}`}
          >
            {isLit && (
              <div className="absolute -inset-0.5 rounded-full bg-[radial-gradient(circle_at_50%_36%,#ff6a56_0%,#e10600_46%,#7a0300_100%)] shadow-[0_0_30px_8px_rgba(225,6,0,.5),0_0_90px_18px_rgba(225,6,0,.18),inset_0_0_20px_rgba(255,140,120,.45)]" />
            )}
          </div>
        );
      })}
    </div>
  );
}
