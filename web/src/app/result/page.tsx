import Link from "next/link";
import { Kicker } from "@/components/kicker";

const F1_AVERAGE = 200;

type ResultPageProps = {
  searchParams: Promise<{ ms?: string }>;
};

export default async function ResultPage({ searchParams }: ResultPageProps) {
  const params = await searchParams;
  const ms = Number.parseInt(params.ms ?? "", 10);
  const displayMs = Number.isFinite(ms) && ms >= 100 ? ms : null;
  const delta = displayMs != null ? displayMs - F1_AVERAGE : null;

  const rows = [
    { label: "F1 driver average", value: `${F1_AVERAGE} ms` },
    {
      label: "Delta to average",
      value:
        delta == null ? "—" : `${delta > 0 ? "+" : ""}${delta} ms`,
      accent: true,
    },
    {
      label: "Your best",
      value: displayMs != null ? `${displayMs} ms` : "—",
    },
    { label: "Board position", value: "—" },
  ];

  const sub =
    displayMs != null && displayMs < F1_AVERAGE
      ? "Faster than the grid average"
      : displayMs != null
        ? "Slower than the grid average"
        : "No time recorded";

  return (
    <div className="mx-auto box-border flex w-full max-w-[1180px] flex-1 flex-col justify-center px-6 pt-11 pb-10">
      <Kicker dot="bg-grid-cyan">Telemetry · reaction</Kicker>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] border-t-2 border-b-2 border-white/[.18]">
        <div className="pt-7 pr-7 pb-8 pl-0">
          <div className="flex items-baseline gap-2">
            <span className="text-grid-cyan text-[clamp(76px,14vw,164px)] leading-[.82] font-black tracking-[-.04em] tabular-nums [font-stretch:80%]">
              {displayMs != null ? displayMs : "—"}
            </span>
            {displayMs != null && (
              <span className="text-grid-steel text-[clamp(18px,2.4vw,30px)] font-extrabold">
                ms
              </span>
            )}
          </div>
          <div className="text-grid-steel mt-4 text-[11px] font-bold tracking-[.2em] uppercase">
            {sub}
          </div>
        </div>

        <div className="flex flex-col justify-center border-l border-white/[.12] pt-7 pr-0 pb-8 pl-7">
          {rows.map((row, i) => (
            <div
              key={row.label}
              className={`flex items-center justify-between gap-4 py-[11px] ${
                i < rows.length - 1 ? "border-b border-white/[.1]" : ""
              }`}
            >
              <span className="text-grid-steel text-[11px] font-bold tracking-[.14em] uppercase">
                {row.label}
              </span>
              <span
                className={`text-[15px] font-extrabold tabular-nums ${
                  row.accent ? "text-grid-cyan" : ""
                }`}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[26px] flex flex-wrap items-stretch gap-[14px]">
        <input
          maxLength={3}
          placeholder="ABC"
          className="bg-grid-panel text-grid-ink w-[120px] appearance-none border-2 border-white/[.18] px-[18px] py-4 text-[18px] font-black tracking-[.22em] uppercase [font-stretch:80%] focus:outline-none"
        />
        <button
          type="button"
          className="bg-grid-red hover:bg-grid-red-hover active:bg-grid-red-active flex min-w-[250px] items-center justify-between gap-5 px-[22px] py-4 text-[14px] font-black tracking-[.08em] text-white uppercase [font-stretch:80%]"
        >
          Submit to leaderboard<span className="text-lg leading-none">→</span>
        </button>
        <Link
          href="/race"
          className="text-grid-ink hover:border-grid-red border-2 border-white/[.24] px-[22px] py-4 text-[14px] font-black tracking-[.08em] uppercase [font-stretch:80%] hover:text-white"
        >
          Try again
        </Link>
      </div>
      <div className="text-grid-dim mt-[14px] text-[10.5px] font-bold tracking-[.16em] uppercase">
        Three characters, driver-style
      </div>
    </div>
  );
}
