import { Link, NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
    isActive ? "bg-indigo-600 text-white" : "text-stone-600 hover:bg-stone-100"
  }`;

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            日
          </span>
          <span className="text-base font-semibold text-stone-900">EJU 日本語 스터디</span>
        </Link>
        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            회차 목록
          </NavLink>
          <NavLink to="/guide" className={navLinkClass}>
            출제 분석 가이드
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
