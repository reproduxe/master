import type { ExamSession } from "../types";

/**
 * 회차 목록 데이터.
 *
 * 새 회차를 추가하려면:
 *   1. scripts/content/sessions/session-XX.json 에 문제 데이터를 작성
 *   2. `python3 scripts/generate_pdfs.py` 실행 → public/pdfs/ 에 PDF 2개 생성
 *   3. 아래 배열에 메타데이터 항목을 추가
 */
export const sessions: ExamSession[] = [
  {
    id: "predicted-01",
    round: 1,
    category: "예상",
    title: "일본어 예상문제 제1회",
    yearLabel: "2026년 EJU 대비",
    summary: "환경·심리·비즈니스·사회·생물 등 다양한 주제의 단문/중장문 독해와 기술 2테마 구성",
    tags: ["환경", "심리", "비즈니스", "사회", "생물"],
    difficulty: 3,
    mondaiPdf: "/pdfs/predicted-01-mondai.pdf",
    kaisetsuPdf: "/pdfs/predicted-01-kaisetsu.pdf",
    meta: {
      kijutsuThemeCount: 2,
      kijutsuCharRange: "400~500자",
      dokkaiPassageCount: 17,
      dokkaiQuestionCount: 25,
      timeMinutes: 85,
    },
  },
];
