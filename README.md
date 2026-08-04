# EJU 日本語 스터디

EJU(일본유학시험) **日本語 - 記述(기술) / 読解(독해)** 영역만을 대상으로 한 개인 학습용 웹사이트입니다.
백엔드 없이 정적 파일만으로 동작하는 Pure Frontend 프로젝트이며, 회차별 문제 PDF와 정답·해설 PDF를
목록에서 바로 확인할 수 있습니다. (청해·청독해는 범위에서 제외)

## 기술 스택

- Vite + React + TypeScript
- Tailwind CSS v4
- React Router (해시 라우팅 — 정적 호스팅에서 별도 서버 설정 없이 동작)
- PDF 생성: Python + [reportlab](https://www.reportlab.com/) (`scripts/generate_pdfs.py`)

## 실행 방법

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ 에 정적 빌드 생성
```

## 프로젝트 구조

```
src/
  types.ts                 # ExamSession 타입 정의
  data/sessions.ts         # 회차 목록 메타데이터 (제목, 태그, PDF 경로 등)
  components/
    Header.tsx
    SessionCard.tsx        # 목록 카드
    Badge.tsx
  pages/
    HomePage.tsx            # 회차 목록 (검색 · 기출/예상 필터)
    SessionDetailPage.tsx   # 회차 상세 - PDF 뷰어 + 다운로드
    GuidePage.tsx           # 기출문제 분석/입력 가이드
public/
  pdfs/{id}-mondai.pdf      # 회차별 문제 PDF
  pdfs/{id}-kaisetsu.pdf    # 회차별 정답 및 해설 PDF
scripts/
  generate_pdfs.py          # JSON 데이터 → PDF 2종 렌더링
  content/sessions/*.json   # 회차별 문제 원본 데이터 (記述/読解)
```

## 데이터 구조 (`src/data/sessions.ts`)

```ts
interface ExamSession {
  id: string;              // "predicted-01" (URL slug 겸 PDF 파일명 접두어)
  round: number;
  category: "기출" | "예상";
  title: string;
  yearLabel: string;
  summary: string;
  tags: string[];
  difficulty: number;      // 1~5
  mondaiPdf: string;       // /pdfs/{id}-mondai.pdf
  kaisetsuPdf: string;     // /pdfs/{id}-kaisetsu.pdf
  meta: {
    kijutsuThemeCount: number;
    kijutsuCharRange: string;
    dokkaiPassageCount: number;
    dokkaiQuestionCount: number;
    timeMinutes: number;
  };
}
```

새 회차를 추가하려면 이 배열에 항목 하나를 더 추가하고, 아래 파이프라인으로 PDF를 준비하면 됩니다.

## 예상 문제 생성 파이프라인

1. `scripts/content/sessions/session-XX.json` 에 記述 테마 2개 + 読解 지문/문항/정답/해설을 작성합니다.
   (스키마는 `session-01.json` 참고)
2. `python3 scripts/generate_pdfs.py` 실행 → `public/pdfs/`에 문제 PDF · 해설 PDF가 자동 생성됩니다.
   - 일본어 폰트는 시스템에 설치된 IPA明朝/IPAゴシック TTF를 PDF에 직접 임베드합니다
     (`apt-get install fonts-ipafont-mincho fonts-ipafont-gothic`).
3. `src/data/sessions.ts`에 메타데이터 항목을 추가합니다.

## EJU 일본어 기출문제 분석 결과 (출제 양식)

2022~2023년도 기출문제 4회분(2022-1, 2022-2, 2023-1, 2023-2)을 대조 분석해 확인한 표준 양식입니다.
자세한 설명과 새 기출문제 입력 체크리스트는 앱 내 **`/guide`** 페이지에도 정리되어 있습니다.

| 영역 | 구성 | 세부 규칙 |
|---|---|---|
| 記述 | 테마 2개 중 택1 | 400~500자(구두점 포함), 가로쓰기. "이유+향후 전망" 형식과 "상반된 두 관점 제시 후 자신의 생각" 형식이 번갈아 출제 |
| 読解 (단문) | 지문 I~X (10개) | 지문당 문항 1개, 4지선다. 지문 길이 약 150~300자. 두 번째 지문(II)은 항상 공지·안내문(お知らせ) 형식 |
| 読解 (중장문) | 지문 XI~ (복수) | 지문당 문항 2~3개(問1・問2・問3), 4지선다. 전체 문항 수는 1~25번으로 마무리 |

## 저작권 안내

`public/pdfs/`에 포함된 PDF는 위 분석을 바탕으로 **새로 작성한 오리지널 예상 문제**이며, 실제 EJU
기출문제 원문을 복제한 것이 아닙니다. 실제 기출문제 PDF는 일본학생지원기구(JASSO)가 저작권을
보유하므로, 저장소에 커밋하지 않고 `public/pdfs/past/`(gitignore 처리됨) 같은 로컬 전용 폴더에서만
개인적으로 연결해 사용하는 것을 권장합니다.
