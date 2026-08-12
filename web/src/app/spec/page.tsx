import { Kicker } from "@/components/kicker";

const SWATCHES = [
  { label: "Base", hex: "#0A0A0C", swatchClass: "bg-grid-base border-2 border-white/[.18]" },
  { label: "Panel / light off", hex: "#14141A", swatchClass: "bg-grid-panel" },
  { label: "Racing red", hex: "#E10600", swatchClass: "bg-grid-red" },
  { label: "Telemetry cyan", hex: "#00E5FF", swatchClass: "bg-grid-cyan" },
  { label: "Steel / muted", hex: "#8A8A93", swatchClass: "bg-grid-steel" },
];

export default function SpecPage() {
  return (
    <div className="mx-auto box-border w-full max-w-[1180px] flex-1 px-6 pt-11 pb-14">
      <Kicker dot="bg-grid-cyan">Handoff</Kicker>
      <h2 className="mt-0 mb-[26px] text-[clamp(30px,4.6vw,52px)] leading-[.9] font-black tracking-[-.02em] uppercase [font-stretch:72%]">
        Palette &amp; type
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] border-t-2 border-b border-white/[.18] border-b-white/[.12]">
        {SWATCHES.map((s, i) => (
          <div
            key={s.label}
            className={`py-4 ${i < SWATCHES.length - 1 ? "border-r border-white/[.12]" : ""} ${
              i === 0 ? "pr-4 pb-5 pl-0" : i === SWATCHES.length - 1 ? "pr-0 pb-5 pl-4" : "px-4 pb-5"
            }`}
          >
            <div className={`h-14 ${s.swatchClass}`} />
            <div className="text-grid-steel mt-2.5 text-[10px] font-bold tracking-[.16em] uppercase">
              {s.label}
            </div>
            <div className="text-[15px] font-extrabold tabular-nums">{s.hex}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] border-b-2 border-white/[.18]">
        <div className="border-r border-white/[.12] pt-[22px] pr-6 pb-[26px] pl-0">
          <div className="text-grid-steel mb-3 text-[10px] font-bold tracking-[.18em] uppercase">
            Type
          </div>
          <div className="text-[30px] leading-none font-black uppercase [font-stretch:70%]">
            Archivo 900 · width 70
          </div>
          <p className="text-grid-body mt-2.5 text-[14px] leading-[1.5]">
            Headings use Archivo&rsquo;s variable width axis at 70–80% for the condensed
            motorsport cut. Body copy is Archivo 400–500 at 100%. Every number uses{" "}
            <span className="text-grid-cyan">font-variant-numeric: tabular-nums</span> so digits
            never shift while the timer runs.
          </p>
        </div>
        <div className="pt-[22px] pr-0 pb-[26px] pl-6">
          <div className="text-grid-steel mb-3 text-[10px] font-bold tracking-[.18em] uppercase">
            Build notes
          </div>
          <p className="text-grid-body m-0 text-[14px] leading-[1.5]">
            Tailwind: extend theme with the five colors above,{" "}
            <span className="text-grid-cyan">fontFamily.display</span> = Archivo, and one custom
            utility for the lit-light bloom (
            <span className="text-grid-cyan">
              shadow-[0_0_28px_6px_rgba(225,6,0,.55)]
            </span>{" "}
            plus a radial-gradient background). Everything else is stock utilities: grid,
            border-2, tracking, tabular-nums. No corner radius except the lights themselves,
            which are <span className="text-grid-cyan">rounded-full</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
