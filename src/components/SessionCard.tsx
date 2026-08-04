import { Link } from "react-router-dom";
import type { ExamSession } from "../types";
import { Badge } from "./Badge";

export function SessionCard({ session }: { session: ExamSession }) {
  return (
    <Link
      to={`/sessions/${session.id}`}
      className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
    >
      <div>
        <div className="flex items-center justify-between">
          <Badge tone={session.category === "기출" ? "default" : "accent"}>{session.category}</Badge>
          <span className="text-xs text-stone-400">{session.yearLabel}</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold text-stone-900 group-hover:text-indigo-700">
          {session.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-stone-500">{session.summary}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {session.tags.slice(0, 4).map((t) => (
            <span key={t} className="rounded-md bg-stone-50 px-2 py-0.5 text-[11px] text-stone-500">
              #{t}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs text-stone-500">
        <span>
          記述 {session.meta.kijutsuThemeCount}테마 · 読解 {session.meta.dokkaiQuestionCount}문항
        </span>
        <span className="font-medium text-indigo-600 group-hover:underline">문제 보기 →</span>
      </div>
    </Link>
  );
}
