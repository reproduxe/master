import { useMemo, useState } from "react";
import { sessions } from "../data/sessions";
import { SessionCard } from "../components/SessionCard";

export function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"전체" | "기출" | "예상">("전체");

  const filtered = useMemo(() => {
    return sessions.filter((s) => {
      const matchesCategory = category === "전체" || s.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        q.length === 0 ||
        s.title.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <section className="mb-8">
        <h1 className="text-2xl font-bold text-stone-900 sm:text-3xl">EJU 일본어 회차별 문제 목록</h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-500">
          記述(기술)・読解(독해) 영역의 기출/예상 문제를 회차별로 모아둔 개인 학습용 아카이브입니다.
          회차를 클릭하면 문제 PDF와 정답 및 해설 PDF를 확인할 수 있습니다.
        </p>
      </section>

      <section className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1.5">
          {(["전체", "기출", "예상"] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                category === c
                  ? "bg-stone-900 text-white"
                  : "bg-white text-stone-600 ring-1 ring-inset ring-stone-200 hover:bg-stone-50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="제목 또는 태그로 검색 (예: 심리, 환경)"
          className="w-full rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-sm outline-none placeholder:text-stone-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:w-72"
        />
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white/50 p-10 text-center text-sm text-stone-400">
          조건에 맞는 회차가 없습니다.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <SessionCard key={s.id} session={s} />
          ))}
        </div>
      )}

      <section className="mt-10 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5 text-sm text-stone-600">
        <p className="font-medium text-indigo-800">회차를 더 추가하고 싶다면?</p>
        <p className="mt-1">
          <code className="rounded bg-white px-1.5 py-0.5 text-xs text-stone-700">
            scripts/content/sessions/
          </code>{" "}
          폴더에 새 회차 JSON을 작성하고{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs text-stone-700">
            python3 scripts/generate_pdfs.py
          </code>{" "}
          를 실행하면 PDF가 자동 생성됩니다. 자세한 방법은{" "}
          <a href="/guide" className="font-medium text-indigo-700 underline">
            출제 분석 가이드
          </a>
          를 참고하세요.
        </p>
      </section>
    </div>
  );
}
