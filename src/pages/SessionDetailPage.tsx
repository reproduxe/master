import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { sessions } from "../data/sessions";
import { Badge } from "../components/Badge";

export function SessionDetailPage() {
  const { sessionId } = useParams();
  const session = sessions.find((s) => s.id === sessionId);
  const [tab, setTab] = useState<"mondai" | "kaisetsu">("mondai");

  if (!session) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-stone-500">해당 회차를 찾을 수 없습니다.</p>
        <Link to="/" className="mt-4 inline-block text-indigo-600 underline">
          목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const activeSrc = tab === "mondai" ? session.mondaiPdf : session.kaisetsuPdf;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Link to="/" className="text-sm text-stone-500 hover:text-indigo-600">
        ← 회차 목록
      </Link>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge tone={session.category === "기출" ? "default" : "accent"}>{session.category}</Badge>
            <span className="text-xs text-stone-400">{session.yearLabel}</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-stone-900">{session.title}</h1>
          <p className="mt-1 text-sm text-stone-500">{session.summary}</p>
        </div>
        <dl className="grid shrink-0 grid-cols-2 gap-x-6 gap-y-1 rounded-xl bg-stone-50 p-4 text-xs text-stone-500 sm:text-sm">
          <dt>記述 테마</dt>
          <dd className="text-right font-medium text-stone-800">
            {session.meta.kijutsuThemeCount}개 중 택1 · {session.meta.kijutsuCharRange}
          </dd>
          <dt>読解 문항</dt>
          <dd className="text-right font-medium text-stone-800">
            지문 {session.meta.dokkaiPassageCount}개 · {session.meta.dokkaiQuestionCount}문항
          </dd>
          <dt>목표 시간</dt>
          <dd className="text-right font-medium text-stone-800">{session.meta.timeMinutes}분</dd>
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {session.tags.map((t) => (
          <span key={t} className="rounded-md bg-stone-100 px-2 py-0.5 text-xs text-stone-500">
            #{t}
          </span>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1.5">
          <button
            onClick={() => setTab("mondai")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              tab === "mondai" ? "bg-stone-900 text-white" : "bg-white text-stone-600 ring-1 ring-inset ring-stone-200"
            }`}
          >
            문제 PDF
          </button>
          <button
            onClick={() => setTab("kaisetsu")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              tab === "kaisetsu"
                ? "bg-stone-900 text-white"
                : "bg-white text-stone-600 ring-1 ring-inset ring-stone-200"
            }`}
          >
            정답 및 해설 PDF
          </button>
        </div>
        <div className="flex gap-2">
          <a
            href={session.mondaiPdf}
            download
            className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-600 hover:bg-stone-50"
          >
            문제 PDF 다운로드
          </a>
          <a
            href={session.kaisetsuPdf}
            download
            className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm text-stone-600 hover:bg-stone-50"
          >
            해설 PDF 다운로드
          </a>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-inner">
        <object data={activeSrc} type="application/pdf" className="h-[80vh] w-full">
          <div className="flex h-[50vh] flex-col items-center justify-center gap-3 p-8 text-center text-sm text-stone-500">
            <p>이 브라우저에서는 PDF 미리보기를 표시할 수 없습니다.</p>
            <a href={activeSrc} className="text-indigo-600 underline" target="_blank" rel="noreferrer">
              새 탭에서 PDF 열기
            </a>
          </div>
        </object>
      </div>
    </div>
  );
}
