import Link from "next/link";

const navlink = [
  { href: "/", label: "Start" },
  { href: "/race", label: "Race" },
  { href: "/result", label: "Result" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/spec", label: "Spec" },
];

const tabClass =
  "flex items-center whitespace-nowrap border-r border-white/[.12] px-4 text-[10.5px] font-bold tracking-[.14em] text-grid-steel uppercase hover:bg-white/[.05] hover:text-grid-ink";

export function NavBar() {
  return (
    <header className="bg-grid-base flex items-stretch border-b-2 border-white/[.18]">
      <div className="flex items-center gap-2.5 border-r border-white/[.12] px-[18px] py-3">
        <div className="bg-grid-red h-3 w-3" />
        <span className="text-[13px] font-black tracking-[.06em] uppercase [font-stretch:78%]">
          Grid Reflex
        </span>
      </div>
      <nav className="flex min-w-0 flex-1 overflow-auto">
        {navlink.map((link) => (
          <Link key={link.href} href={link.href} className={tabClass}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center border-l border-white/[.12] py-0 pr-2 pl-[18px]">
        <button
          type="button"
          className="text-grid-ink px-3 py-2.5 text-[10.5px] font-bold tracking-[.14em] uppercase hover:bg-white/[.05]"
        >
          Sign in
        </button>
      </div>
    </header>
  );
}
