export type SessionCategory = "기출" | "예상";

export interface ExamSession {
  /** 고유 ID, URL slug로도 사용 (예: "predicted-01") */
  id: string;
  /** 목록에 표시되는 회차 번호 */
  round: number;
  /** "기출" | "예상" */
  category: SessionCategory;
  /** 카드/상세 페이지 제목 */
  title: string;
  /** 연도 라벨 (예: "2026 대비") */
  yearLabel: string;
  /** 한 줄 요약: 다룬 지문 주제 등 */
  summary: string;
  /** 읽기 지문 주제 태그 */
  tags: string[];
  /** 난이도 표시용 (1~5) */
  difficulty: number;
  /** 문제 책자 PDF 경로 (public 기준 절대경로) */
  mondaiPdf: string;
  /** 정답 및 해설 PDF 경로 */
  kaisetsuPdf: string;
  /** 記述 시험 시간(분) 및 문항 구성 메모 */
  meta: {
    kijutsuThemeCount: number; // 記述 테마 수 (선택은 1개)
    kijutsuCharRange: string; // 예: "400~500자"
    dokkaiPassageCount: number; // 読解 지문 수
    dokkaiQuestionCount: number; // 読解 문항 수
    timeMinutes: number; // 記述+読解 배정 시간
  };
}
