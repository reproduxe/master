const sectionClass = "rounded-2xl border border-stone-200 bg-white p-6 shadow-sm";

export function GuidePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-stone-900">기출문제 학습 분석 체계 &amp; 입력 가이드</h1>
      <p className="mt-2 text-sm text-stone-500">
        EJU 일본어(記述・読解) 기출문제를 분석해서 같은 양식의 예상 문제를 만들어내는 방법을 정리했습니다.
        새 기출문제 PDF를 준비해서 아래 순서대로 진행하면, 이 사이트의 회차 데이터 포맷에 맞는 예상 문제를 뽑아낼 수 있습니다.
      </p>

      <div className="mt-8 flex flex-col gap-6">
        <section className={sectionClass}>
          <h2 className="text-lg font-semibold text-stone-900">1. 확인된 EJU 일본어 표준 양식</h2>
          <p className="mt-2 text-sm text-stone-500">
            2022~2023년도 기출문제 4회분(2022-1, 2022-2, 2023-1, 2023-2)을 대조 분석한 결과, 아래 구조가 회차마다
            동일하게 유지되고 있음을 확인했습니다.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-left text-stone-500">
                  <th className="py-2 pr-4">영역</th>
                  <th className="py-2 pr-4">구성</th>
                  <th className="py-2">세부 규칙</th>
                </tr>
              </thead>
              <tbody className="text-stone-700">
                <tr className="border-b border-stone-100">
                  <td className="py-2 pr-4 font-medium">記述</td>
                  <td className="py-2 pr-4">테마 2개 중 택1</td>
                  <td className="py-2">
                    400~500자(구두점 포함), 가로쓰기. &quot;왜 ~한가/이유+향후 전망&quot; 형식과 &quot;상반된 두
                    관점 제시 후 자신의 생각&quot; 형식 두 가지가 번갈아 출제됨.
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="py-2 pr-4 font-medium">読解 (단문)</td>
                  <td className="py-2 pr-4">지문 I~X (10개)</td>
                  <td className="py-2">
                    지문 1개당 문항 1개, 4지선다. 지문 길이 약 150~300자. 두 번째 지문(II)은 항상 공지/안내문
                    형식(お知らせ・募集要項 등)으로 출제됨.
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 font-medium">読解 (중장문)</td>
                  <td className="py-2 pr-4">지문 XI~ (복수)</td>
                  <td className="py-2">
                    지문 1개당 문항 2~3개(問1・問2・問3), 4지선다. 마지막 지문이 가장 길고 문항이 가장 많은
                    경향. 전체 문항 수는 1~25번으로 마무리.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-stone-400">
            ※ 청해・청독해는 본 사이트의 대상 범위에서 제외했습니다 (요구사항에 따름).
          </p>
        </section>

        <section className={sectionClass}>
          <h2 className="text-lg font-semibold text-stone-900">2. 새 기출문제를 입력할 때 체크리스트</h2>
          <p className="mt-2 text-sm text-stone-500">
            새로운 기출문제 PDF를 분석 요청할 때 아래 항목을 함께 알려주면 더 정확하게 양식을 맞출 수 있습니다.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-stone-600">
            <li>회차 정보 (연도・제N회) — 표지에서 확인 가능</li>
            <li>記述 테마 2개의 문장 전체 (글자수 제한 문구 포함)</li>
            <li>読解 각 지문의 지시문("次の文章の内容と合っているものはどれですか" 등)과 선택지 4개</li>
            <li>공지문(お知らせ) 형태의 지문이 있다면 원본 레이아웃(제목/항목 구조) 그대로</li>
            <li>지문 주제 카테고리 (과학・사회・비즈니스・심리・문화・안전 등) — 예상 문제의 주제 다양성 확보용</li>
          </ul>
        </section>

        <section className={sectionClass}>
          <h2 className="text-lg font-semibold text-stone-900">3. 예상 문제 생성 파이프라인</h2>
          <p className="mt-2 text-sm text-stone-500">
            이 사이트의 PDF는 아래 파이프라인으로 생성됩니다. 새 회차를 추가할 때도 동일한 흐름을 따릅니다.
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-stone-600">
            <li>
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">scripts/content/sessions/session-XX.json</code>{" "}
              에 記述 테마 2개 + 読解 지문/문항/정답/해설 데이터를 위 표준 양식에 맞춰 작성
            </li>
            <li>
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">python3 scripts/generate_pdfs.py</code>{" "}
              실행 → <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">public/pdfs/</code> 에 문제 PDF와
              해설 PDF가 각각 생성됨
            </li>
            <li>
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">src/data/sessions.ts</code> 배열에 새
              회차 메타데이터(제목, 태그, PDF 경로 등)를 추가
            </li>
          </ol>
        </section>

        <section className={sectionClass}>
          <h2 className="text-lg font-semibold text-stone-900">4. 실제 기출문제 PDF를 함께 올리고 싶다면</h2>
          <p className="mt-2 text-sm text-stone-500">
            EJU 기출문제는 일본학생지원기구(JASSO)가 저작권을 보유하고 있어, 원본 PDF를 공개 저장소나 배포용
            웹사이트에 그대로 올리는 것은 권장하지 않습니다. 개인 학습 용도로는 로컬 환경에서만 아래처럼
            연결해서 사용하는 것을 추천합니다.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-stone-600">
            <li>
              보유한 기출문제 PDF를 <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">public/pdfs/past/</code>{" "}
              같은 로컬 전용 폴더에 두고, git에는 커밋하지 않도록{" "}
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">.gitignore</code>에 등록
            </li>
            <li>
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">src/data/sessions.ts</code>에{" "}
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">category: "기출"</code> 항목을 추가하고
              해당 로컬 경로를 지정
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
