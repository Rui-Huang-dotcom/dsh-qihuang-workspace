#!/usr/bin/env python3
"""Extract the user-supplied local PDF; output is deliberately excluded from package files."""
import hashlib
import json
import re
import sys
from pathlib import Path
from pypdf import PdfReader

source = Path(sys.argv[1] if len(sys.argv) > 1 else '《伤寒论》条文.pdf')
target = Path(sys.argv[2] if len(sys.argv) > 2 else 'local-data/shanghan-pdf.json')
reader = PdfReader(source)
chapters = []
current = None
verse = None
issues = []
for page_number, page in enumerate(reader.pages, 1):
    for raw in (page.extract_text() or '').splitlines():
        line = raw.strip()
        if not line or line == str(page_number) or line == '《伤寒论》条文':
            continue
        heading = re.fullmatch(r'(辨[^（(]+)[（(](\d+)\s*[-－—]\s*(\d+)[）)]', line)
        if heading:
            current = {'id': f'pdf-chapter-{len(chapters)+1:02}', 'title': heading.group(1), 'start': int(heading.group(2)), 'end': int(heading.group(3)), 'verses': []}
            chapters.append(current)
            verse = None
            continue
        match = re.match(r'^(\d{1,3})[.．]\s*(.*)', line)
        if match:
            number = int(match.group(1))
            if current is None:
                issues.append(f'第 {page_number} 页条文无章节：{number}')
                continue
            verse = {'id': f'pdf-shanghan-{number:03}', 'bookId': 'shanghanlun', 'chapterId': current['id'], 'number': number, 'text': match.group(2), 'pdfPages': [page_number], 'pdfFile': source.name}
            current['verses'].append(verse)
        elif verse is not None:
            verse['text'] += line
            if page_number not in verse['pdfPages']:
                verse['pdfPages'].append(page_number)
        else:
            issues.append(f'第 {page_number} 页未归属行：{line[:50]}')
for c in chapters:
    numbers = [v['number'] for v in c['verses']]
    if numbers != list(range(c['start'], c['end'] + 1)):
        issues.append(f"章节 {c['title']} 编号不连续：{numbers}")
    for v in c['verses']:
        if not v['text'] or not re.search(r'[。！？]$', v['text']):
            issues.append(f"第 {v['number']} 条结尾需要核对")
result = {'format': 'qihuang-local-pdf', 'version': 1, 'title': '伤寒论', 'pdfFile': source.name, 'pdfSha256': hashlib.sha256(source.read_bytes()).hexdigest(), 'pages': len(reader.pages), 'chapters': chapters, 'issues': issues}
target.parent.mkdir(parents=True, exist_ok=True)
target.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
print(f"识别 {len(chapters)} 个章节、{sum(len(c['verses']) for c in chapters)} 条；{len(issues)} 项待核对。")
for issue in issues:
    print(issue)
