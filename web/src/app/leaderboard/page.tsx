import { Kicker } from "@/components/kicker";

const SEED = [
  { name: "V. KOVACS", tag: "HUN", ms: 141 },
  { name: "R. OKONKWO", tag: "NGA", ms: 148 },
  { name: "MIA T.", tag: "AUS", ms: 152 },
  { name: "D. LEFEVRE", tag: "BEL", ms: 159 },
  { name: "S. NAKAMURA", tag: "JPN", ms: 163 },
  { name: "A. ROSSI", tag: "ITA", ms: 171 },
  { name: "J. MBEKI", tag: "RSA", ms: 178 },
  { name: "K. LINDQVIST", tag: "SWE", ms: 186 },
  { name: "P. ALMEIDA", tag: "BRA", ms: 194 },
  { name: "T. HALVORSEN", tag: "NOR", ms: 203 },
];

const FASTEST = SEED[0].ms;

export default function LeaderboardPage() {
  return (
    <div className="mx-auto box-border w-full max-w-[1180px] flex-1 px-6 pt-11 pb-12">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-5">
        <div>
          <Kicker>Global standings · live</Kicker>
          <h2 className="m-0 text-[clamp(34px,5.5vw,64px)] leading-[.9] font-black tracking-[-.02em] uppercase [font-stretch:72%]">
            Leaderboard
          </h2>
        </div>
        <button
          type="button"
          className="bg-grid-red hover:bg-grid-red-hover active:bg-grid-red-active flex min-w-[190px] items-center justify-between gap-[18px] px-5 py-[14px] text-[13px] font-black tracking-[.08em] text-white uppercase [font-stretch:80%]"
        >
          Run again<span className="text-[17px] leading-none">→</span>
        </button>
      </div>

      <div className="border-t-2 border-white/[.18]">
        <div className="grid grid-cols-[56px_1fr_96px_104px] gap-3 border-b-2 border-white/[.18] py-3 text-[10px] font-bold tracking-[.18em] text-grid-steel uppercase">
          <span>Pos</span>
          <span>Driver</span>
          <span className="text-right">Time</span>
          <span className="text-right">Gap</span>
        </div>

        {SEED.map((row, i) => (
          <div
            key={row.name}
            className="grid grid-cols-[56px_1fr_96px_104px] items-center gap-3 border-b border-white/[.1] py-[15px]"
          >
            <span
              className={`text-[17px] font-black tabular-nums ${
                i === 0 ? "text-grid-red" : ""
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex min-w-0 items-center gap-3">
              <span
                className={`h-5 w-[3px] flex-none ${
                  i === 0 ? "bg-grid-red" : "bg-white/20"
                }`}
              />
              <span className="overflow-hidden text-[15px] font-extrabold tracking-[.06em] text-ellipsis whitespace-nowrap uppercase [font-stretch:84%]">
                {row.name}
              </span>
              <span className="text-grid-dim text-[10px] font-bold tracking-[.14em] whitespace-nowrap uppercase">
                {row.tag}
              </span>
            </span>
            <span className="text-right text-[17px] font-extrabold tabular-nums">
              {row.ms} ms
            </span>
            <span className="text-grid-steel text-right text-[14px] tabular-nums">
              {i === 0 ? "—" : `+${row.ms - FASTEST}`}
            </span>
          </div>
        ))}
      </div>

      <div className="text-grid-dim mt-[18px] text-[10.5px] font-bold tracking-[.16em] uppercase">
        Times measured from lights out · anything under 100 ms is rejected as a jump start
      </div>
    </div>
  );
}
