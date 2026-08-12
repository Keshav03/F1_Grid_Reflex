"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { GridLights } from "@/components/grid-lights";
import { Kicker } from "@/components/kicker";

const STATS = [
  { label: "Your best", value: "—", accent: true },
  { label: "Grid record", value: "141", unit: "ms" },
  { label: "F1 driver average", value: "200", unit: "ms" },
];



export default function Home() {

  useEffect(() => {
    document.addEventListener('keydown', function(event) {
      if (event.code === 'Space' || event.key === ' ') {
        event.preventDefault();
        window.location.href = '/race';
      }
    });
    document.addEventListener('keydown', function(event) {
      if (event.code === 'Escape' || event.key === 'Escape') {
        event.preventDefault();
        window.location.href = '/';
      }
    });

  }, []); 

  return (
    <div className="mx-auto box-border flex w-full max-w-[1180px] flex-1 flex-col justify-center px-6 pt-14 pb-10">
      <Kicker>Reaction test · Start-line protocol</Kicker>

      <h1 className="m-0 text-[clamp(52px,10.5vw,132px)] leading-[.86] font-black tracking-[-.02em] uppercase [font-stretch:70%]">
        Grid
        <br />
        Reflex
      </h1>

      <div className="mt-[22px] mb-[18px] h-0.5 w-[180px] bg-grid-red" />

      <p className="text-grid-body m-0 max-w-[34ch] text-[clamp(15px,1.5vw,19px)] leading-[1.45]">
        React the instant the lights go out.
      </p>

      <div className="mt-[34px] flex flex-wrap items-center gap-[18px]">
        <Link
          href="/race"
          className="bg-grid-red hover:bg-grid-red-hover active:bg-grid-red-active flex min-w-[260px] items-center justify-between gap-6 px-[26px] py-5 text-[16px] font-black tracking-[.08em] text-white uppercase [font-stretch:80%]"
        >
          Start engine<span className="text-xl leading-none">→</span>
        </Link>
        <span className="text-grid-dim text-[10.5px] font-bold tracking-[.16em] uppercase">
          or press space
        </span>
      </div>

      <div className="mt-[46px] border-t-2 border-white/[.18] pt-[22px]">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="text-grid-steel text-[10.5px] font-bold tracking-[.2em] uppercase">
            Grid lights
          </span>
          <span className="text-grid-cyan text-[10.5px] font-bold tracking-[.2em] uppercase">
            Idle
          </span>
        </div>
        <GridLights litCount={0} size="sm" />
      </div>

      <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] border-t border-white/[.12]">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`pt-[18px] pb-1 ${
              i < STATS.length - 1 ? "border-r border-white/[.12]" : ""
            } ${i === 0 ? "pr-5 pl-0" : i === STATS.length - 1 ? "pr-0 pl-5" : "px-5"}`}
          >
            <div className="text-grid-steel text-[10px] font-bold tracking-[.18em] uppercase">
              {stat.label}
            </div>
            <div
              className={`mt-1.5 text-[34px] font-extrabold tracking-[-.01em] tabular-nums ${
                stat.accent ? "text-grid-cyan" : ""
              }`}
            >
              {stat.value}
              {stat.unit && (
                <span className="text-grid-steel ml-1 text-[15px]">{stat.unit}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
