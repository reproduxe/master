#!/usr/bin/env python3
"""
EJU 일본어(記述・読解) 예상문제 PDF 생성기.

scripts/content/sessions/*.json 에 정의된 회차별 문제 데이터를 읽어,
- public/pdfs/{id}-mondai.pdf   (문제 책자)
- public/pdfs/{id}-kaisetsu.pdf (정답 및 해설)
두 개의 PDF를 회차마다 생성한다.

일본어 폰트는 reportlab에 내장된 Adobe CID 폰트(HeiseiMin-W3/HeiseiKakuGo-W5)를
사용하므로 별도의 폰트 파일이 필요 없다.
"""
import json
import os
import glob

from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle,
    KeepTogether, HRFlowable,
)

MINCHO = "IPAMincho"
GOTHIC = "IPAGothic"
pdfmetrics.registerFont(TTFont(MINCHO, "/usr/share/fonts/opentype/ipafont-mincho/ipam.ttf"))
pdfmetrics.registerFont(TTFont(GOTHIC, "/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf"))

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SESSIONS_DIR = os.path.join(ROOT, "scripts", "content", "sessions")
OUT_DIR = os.path.join(ROOT, "public", "pdfs")

PAGE_SIZE = A4
MARGIN = 20 * mm

# ---------- 스타일 ----------
styles = {
    "cover_kicker": ParagraphStyle("cover_kicker", fontName=GOTHIC, fontSize=12,
                                    alignment=TA_CENTER, textColor=colors.HexColor("#444444"),
                                    spaceAfter=6),
    "cover_title": ParagraphStyle("cover_title", fontName=GOTHIC, fontSize=34,
                                   alignment=TA_CENTER, leading=42, spaceAfter=4),
    "cover_sub": ParagraphStyle("cover_sub", fontName=GOTHIC, fontSize=16,
                                 alignment=TA_CENTER, spaceAfter=30),
    "section_title": ParagraphStyle("section_title", fontName=GOTHIC, fontSize=24,
                                     leading=30, alignment=TA_CENTER, spaceBefore=10, spaceAfter=14),
    "section_sub": ParagraphStyle("section_sub", fontName=GOTHIC, fontSize=14,
                                   leading=18, alignment=TA_CENTER, spaceAfter=20),
    "box": ParagraphStyle("box", fontName=MINCHO, fontSize=10.5, leading=16),
    "instruction": ParagraphStyle("instruction", fontName=GOTHIC, fontSize=11, leading=15,
                                   spaceAfter=8),
    "passage": ParagraphStyle("passage", fontName=MINCHO, fontSize=10.5, leading=17.5,
                               alignment=TA_JUSTIFY, spaceAfter=4),
    "note": ParagraphStyle("note", fontName=MINCHO, fontSize=9, leading=13,
                            textColor=colors.HexColor("#333333"), spaceAfter=2),
    "source": ParagraphStyle("source", fontName=MINCHO, fontSize=9.5, alignment=TA_LEFT,
                              spaceBefore=4, spaceAfter=10, textColor=colors.HexColor("#222222")),
    "choice": ParagraphStyle("choice", fontName=MINCHO, fontSize=10.5, leading=16,
                              leftIndent=14, spaceAfter=4),
    "stem": ParagraphStyle("stem", fontName=GOTHIC, fontSize=10.8, leading=15,
                            spaceBefore=10, spaceAfter=6),
    "notice_title": ParagraphStyle("notice_title", fontName=GOTHIC, fontSize=12.5,
                                    alignment=TA_CENTER, spaceAfter=8),
    "notice_body": ParagraphStyle("notice_body", fontName=MINCHO, fontSize=9.8, leading=15.5),
    "h_page": ParagraphStyle("h_page", fontName=GOTHIC, fontSize=9,
                              alignment=TA_LEFT, textColor=colors.HexColor("#555555")),
    "kaisetsu_h1": ParagraphStyle("kaisetsu_h1", fontName=GOTHIC, fontSize=15,
                                   spaceBefore=14, spaceAfter=8,
                                   textColor=colors.HexColor("#111111")),
    "kaisetsu_h2": ParagraphStyle("kaisetsu_h2", fontName=GOTHIC, fontSize=11.5,
                                   spaceBefore=10, spaceAfter=4),
    "kaisetsu_body": ParagraphStyle("kaisetsu_body", fontName=MINCHO, fontSize=10, leading=16,
                                     spaceAfter=6),
    "kaisetsu_answer": ParagraphStyle("kaisetsu_answer", fontName=GOTHIC, fontSize=10.5,
                                       leading=15, textColor=colors.HexColor("#8a1f11"),
                                       spaceAfter=2),
    "bullet": ParagraphStyle("bullet", fontName=MINCHO, fontSize=10, leading=15,
                              leftIndent=12, spaceAfter=3),
}


for _s in styles.values():
    _s.wordWrap = "CJK"


def qbox(num):
    """정답 마크시트 문항번호를 박스 형태로."""
    t = Table([[str(num)]], colWidths=[9 * mm], rowHeights=[6 * mm])
    t.setStyle(TableStyle([
        ("BOX", (0, 0), (-1, -1), 0.8, colors.black),
        ("ALIGN", (0, 0), (-1, -1), "CENTER"),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("FONTNAME", (0, 0), (-1, -1), GOTHIC),
        ("FONTSIZE", (0, 0), (-1, -1), 10),
    ]))
    return t


def instruction_box(text):
    p = Paragraph(text, styles["box"])
    t = Table([[p]], colWidths=[PAGE_SIZE[0] - 2 * MARGIN])
    t.setStyle(TableStyle([
        ("BOX", (0, 0), (-1, -1), 1, colors.black),
        ("LEFTPADDING", (0, 0), (-1, -1), 12),
        ("RIGHTPADDING", (0, 0), (-1, -1), 12),
        ("TOPPADDING", (0, 0), (-1, -1), 10),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
    ]))
    return t


def header_row(roman, instruction, qnum=None):
    left = Paragraph(f"<b>{roman}</b>　{instruction}", styles["instruction"])
    cells = [[left, qbox(qnum) if qnum else ""]]
    t = Table(cells, colWidths=[PAGE_SIZE[0] - 2 * MARGIN - 20 * mm, 20 * mm])
    t.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("ALIGN", (1, 0), (1, 0), "RIGHT"),
    ]))
    return t


def choices_flowables(choices, offset=0):
    flows = []
    for i, c in enumerate(choices, start=1):
        flows.append(Paragraph(f"{i}．{c}", styles["choice"]))
    return flows


def build_mondai_pdf(session, out_path):
    doc = SimpleDocTemplate(out_path, pagesize=PAGE_SIZE,
                             leftMargin=MARGIN, rightMargin=MARGIN,
                             topMargin=18 * mm, bottomMargin=16 * mm,
                             title=f"{session['title']} - 문제")
    story = []

    # 표지
    story.append(Spacer(1, 30 * mm))
    story.append(Paragraph("EJU　日本留学試験　対策", styles["cover_kicker"]))
    story.append(Paragraph("日本語", styles["cover_title"]))
    story.append(Paragraph("（記述・読解　予想問題）", styles["cover_sub"]))
    story.append(Paragraph(f"予想問題　第{session['round']}回", styles["cover_sub"]))
    story.append(Spacer(1, 10 * mm))
    story.append(instruction_box(
        "・本冊子は「記述問題」「読解問題」の2部で構成されています。<br/>"
        "・記述問題の目安時間は30分、読解問題の目安時間は55分です。<br/>"
        "・読解問題は選択肢1・2・3・4の中から答えを一つだけ選んでください。<br/>"
        "・本冊子は学習用に作成されたオリジナルの予想問題であり、実際の試験問題ではありません。"
    ))
    story.append(PageBreak())

    # 記述問題
    story.append(Paragraph("記述問題", styles["section_title"]))
    story.append(Paragraph("説明", styles["section_sub"]))
    story.append(instruction_box(
        "記述問題は、二つのテーマのうち、<u>どちらか一つ</u>を選んで、記述の解答用紙に書いてください。<br/>"
        "解答用紙のテーマの番号を〇で囲んでください。文章は横書きで書いてください。"
    ))
    story.append(PageBreak())

    story.append(Paragraph("記述問題", styles["kaisetsu_h1"]))
    story.append(Paragraph(
        "以下の二つのテーマのうち、<u>どちらか一つ</u>を選んで400～500字程度で書いてください"
        "（句読点を含む）。", styles["instruction"]))
    story.append(Spacer(1, 6))
    for th in session["kijutsu"]["themes"]:
        story.append(Paragraph(f"{th['no']}．", styles["stem"]))
        story.append(Paragraph(th["prompt"], styles["passage"]))
        story.append(Spacer(1, 14))
    story.append(PageBreak())

    # 読解問題
    story.append(Paragraph("読解問題", styles["section_title"]))
    story.append(Paragraph("説明", styles["section_sub"]))
    story.append(instruction_box(
        "読解問題は、問題冊子に書かれていることを読んで答えてください。<br/>"
        "選択肢1、2、3、4の中から答えを一つだけ選び、読解の解答欄にマークしてください。"
    ))
    story.append(PageBreak())

    for item in session["dokkai"]:
        block = []
        if item["type"] == "single":
            block.append(header_row(item["no"], item["instruction"], item["qnum"]))
            block.append(Spacer(1, 8))
            if item.get("passageType") == "notice":
                block.append(Paragraph(item["noticeTitle"], styles["notice_title"]))
                notice_p = Paragraph(item["noticeBody"], styles["notice_body"])
                nt = Table([[notice_p]], colWidths=[PAGE_SIZE[0] - 2 * MARGIN - 16 * mm])
                nt.setStyle(TableStyle([
                    ("BOX", (0, 0), (-1, -1), 1, colors.black),
                    ("LEFTPADDING", (0, 0), (-1, -1), 14),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 14),
                    ("TOPPADDING", (0, 0), (-1, -1), 10),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
                ]))
                block.append(nt)
                block.append(Spacer(1, 10))
            else:
                block.append(Paragraph(item["passage"], styles["passage"]))
                if item.get("note"):
                    block.append(Paragraph(item["note"], styles["note"]))
                block.append(Paragraph(item.get("source", ""), styles["source"]))
            block.append(Spacer(1, 6))
            for c in choices_flowables(item["choices"]):
                block.append(c)
            story.append(KeepTogether(block[:2]))
            story.extend(block[2:])
        else:  # multi
            block.append(header_row(item["no"], item["instruction"]))
            block.append(Spacer(1, 8))
            block.append(Paragraph(item["passage"], styles["passage"]))
            if item.get("note"):
                block.append(Paragraph(item["note"], styles["note"]))
            block.append(Paragraph(item.get("source", ""), styles["source"]))
            story.append(KeepTogether(block))
            for qi, q in enumerate(item["questions"], start=1):
                qblock = []
                qblock.append(header_row("", q["stem"], q["qnum"]))
                for c in choices_flowables(q["choices"]):
                    qblock.append(c)
                qblock.append(Spacer(1, 6))
                story.append(KeepTogether(qblock))
        story.append(PageBreak())

    if story and isinstance(story[-1], PageBreak):
        story.pop()

    doc.build(story)


def build_kaisetsu_pdf(session, out_path):
    doc = SimpleDocTemplate(out_path, pagesize=PAGE_SIZE,
                             leftMargin=MARGIN, rightMargin=MARGIN,
                             topMargin=18 * mm, bottomMargin=16 * mm,
                             title=f"{session['title']} - 정답 및 해설")
    story = []

    story.append(Spacer(1, 20 * mm))
    story.append(Paragraph("EJU　日本留学試験　対策", styles["cover_kicker"]))
    story.append(Paragraph("正解・解説", styles["cover_title"]))
    story.append(Paragraph(f"予想問題　第{session['round']}回", styles["cover_sub"]))
    story.append(Spacer(1, 6 * mm))
    story.append(PageBreak())

    # 記述 해설
    story.append(Paragraph("１．記述問題　採点ガイド", styles["kaisetsu_h1"]))
    kj = session["kijutsu"]
    model_no = kj["modelAnswerThemeNo"]
    for th in kj["themes"]:
        story.append(Paragraph(f"テーマ{th['no']}", styles["kaisetsu_h2"]))
        story.append(Paragraph(th["prompt"], styles["kaisetsu_body"]))
        if th["no"] == model_no:
            story.append(Paragraph("● 採点のポイント", styles["kaisetsu_h2"]))
            for pt in kj["scoringPoints"]:
                story.append(Paragraph(f"・{pt}", styles["bullet"]))
            story.append(Paragraph("● 模範解答例（400～500字）", styles["kaisetsu_h2"]))
            story.append(instruction_box(kj["modelAnswer"]))
        else:
            story.append(Paragraph("● 解答作成のポイント", styles["kaisetsu_h2"]))
            for pt in kj["otherThemeOutline"]:
                story.append(Paragraph(f"・{pt}", styles["bullet"]))
        story.append(Spacer(1, 10))
    story.append(PageBreak())

    # 読解 정답 일람표
    story.append(Paragraph("２．読解問題　正解一覧", styles["kaisetsu_h1"]))
    rows = [["番号", "正解", "番号", "正解", "番号", "正解", "番号", "正解", "番号", "正解"]]
    answers = []
    for item in session["dokkai"]:
        if item["type"] == "single":
            answers.append((item["qnum"], item["answer"]))
        else:
            for q in item["questions"]:
                answers.append((q["qnum"], q["answer"]))
    answers.sort(key=lambda x: x[0])
    row = []
    for i, (qn, ans) in enumerate(answers):
        row.append(str(qn))
        row.append(str(ans))
        if len(row) == 10:
            rows.append(row)
            row = []
    if row:
        while len(row) < 10:
            row.append("")
        rows.append(row)
    tbl = Table(rows, colWidths=[16.4 * mm] * 10)
    tbl.setStyle(TableStyle([
        ("GRID", (0, 0), (-1, -1), 0.6, colors.grey),
        ("FONTNAME", (0, 0), (-1, -1), GOTHIC),
        ("FONTSIZE", (0, 0), (-1, -1), 9),
        ("ALIGN", (0, 0), (-1, -1), "CENTER"),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#eeeeee")),
    ]))
    story.append(tbl)
    story.append(PageBreak())

    # 読解 문항별 해설
    story.append(Paragraph("３．読解問題　解説", styles["kaisetsu_h1"]))
    for item in session["dokkai"]:
        if item["type"] == "single":
            story.append(Paragraph(f"{item['no']}（問題{item['qnum']}）", styles["kaisetsu_h2"]))
            story.append(Paragraph(f"正解：{item['answer']}", styles["kaisetsu_answer"]))
            story.append(Paragraph(item["explanation"], styles["kaisetsu_body"]))
        else:
            story.append(Paragraph(f"{item['no']}", styles["kaisetsu_h2"]))
            for q in item["questions"]:
                story.append(Paragraph(f"問{q['qnum'] - item['questions'][0]['qnum'] + 1}（問題{q['qnum']}）",
                                        styles["kaisetsu_body"]))
                story.append(Paragraph(f"正解：{q['answer']}", styles["kaisetsu_answer"]))
                story.append(Paragraph(q["explanation"], styles["kaisetsu_body"]))
        story.append(Spacer(1, 6))

    doc.build(story)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    files = sorted(glob.glob(os.path.join(SESSIONS_DIR, "*.json")))
    if not files:
        print("No session JSON files found in", SESSIONS_DIR)
        return
    for f in files:
        with open(f, encoding="utf-8") as fh:
            session = json.load(fh)
        mondai_path = os.path.join(OUT_DIR, f"{session['id']}-mondai.pdf")
        kaisetsu_path = os.path.join(OUT_DIR, f"{session['id']}-kaisetsu.pdf")
        build_mondai_pdf(session, mondai_path)
        build_kaisetsu_pdf(session, kaisetsu_path)
        print("generated:", session["id"])


if __name__ == "__main__":
    main()
