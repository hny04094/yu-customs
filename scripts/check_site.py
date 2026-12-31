"""배포 전 안전 검사: 검색 등록 코드, 구조화 데이터, 금지 정보"""
import glob, json, re, sys
bad = []
idx = open('index.html', encoding='utf-8').read()
if idx.count('site-verification') != 2:
    bad.append('index.html: 구글·네이버 소유 확인 메타태그가 2개가 아닙니다')
for f in sorted(glob.glob('*.html')):
    s = open(f, encoding='utf-8').read()
    for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try:
            json.loads(m)
        except Exception as e:
            bad.append(f'{f}: 구조화 데이터 오류 {e}')
    if re.search(r'010[-\s.]?8844', s):
        bad.append(f'{f}: 휴대폰 번호가 들어 있습니다')
    if re.search(r'제\s?\d+\s?기', s):
        bad.append(f'{f}: 기수 표기가 들어 있습니다')
    if 'claude:search' in s or 'self.claude' in s:
        bad.append(f'{f}: 시안용 코드가 남아 있습니다')
    if '<title>' not in s or 'name="description"' not in s:
        bad.append(f'{f}: 제목이나 설명이 없습니다')
# 보류 항목이 실제 홈페이지에 들어가지 않았는지
for f, pats in {'index.html': ['id="youtube"', 'id="mk"', 'yt-m9ygB40T8ek']}.items():
    t = open(f, encoding='utf-8').read()
    for p in pats:
        if p in t: bad.append(f'{f}: 보류 항목({p})이 들어 있습니다')
# 내부 링크와 앵커가 실제로 있는지
import os
files = {f: open(f, encoding='utf-8').read() for f in glob.glob('*.html')}
for f, s in files.items():
    for h in re.findall(r'href="([^"]+)"', s):
        if re.match(r'(https?:|mailto:|tel:|javascript:)', h) or h.startswith('#') and len(h) == 1: continue
        path, _, anc = h.split('?')[0].partition('#')
        path = (path.replace('/yu-customs/', '') or 'index.html') if path.startswith('/yu-customs/') else path
        if path and not os.path.exists(path): bad.append(f'{f}: 없는 페이지로 가는 링크 {h}'); continue
        tgt = files.get(path or f, '')
        if anc and tgt and f'id="{anc}"' not in tgt: bad.append(f'{f}: 없는 위치로 가는 링크 {h}')
    if s.count('<h1') != 1 and f != '404.html' or s.count('<h1') != 1: bad.append(f'{f}: 제목(h1)이 1개가 아닙니다')
    if f != '404.html' and 'rel="canonical"' not in s: bad.append(f'{f}: 표준 주소(canonical)가 없습니다')
    m = re.search(r'<title>(.*?)</title>', s)
    if m and len(m.group(1)) > 60: bad.append(f'{f}: 제목이 깁니다 ({len(m.group(1))}자)')
    for tag in re.findall(r'<meta [^>]*content="[^>]*>', s):
        if not re.fullmatch(r'<meta (?:[\w:-]+="[^"]*"\s*)+/?>', tag): bad.append(f'{f}: 메타 태그 따옴표 오류 {tag[:60]}')
    if len(set(re.findall(r'hreflang="([^"]+)"', s))) != len(re.findall(r'hreflang="([^"]+)"', s)): bad.append(f'{f}: hreflang 중복')
# 사이트맵에 모든 공개 페이지가 있는지
sm = open('sitemap.xml', encoding='utf-8').read()
for f in files:
    if f == '404.html': continue
    u = 'https://hny04094.github.io/yu-customs/' + ('' if f == 'index.html' else f)
    if f'<loc>{u}</loc>' not in sm: bad.append(f'sitemap.xml: {f}가 빠졌습니다')
# 검색과 공유에 필요한 태그, 겹치는 제목과 설명
seen = {}
for f, s in files.items():
    if f == '404.html': continue
    for name, pat in (('공유 제목', 'property="og:title"'), ('공유 설명', 'property="og:description"'), ('공유 이미지', 'property="og:image"'), ('방문 기록', 'G-6E7DW7782F'), ('구조화 데이터', 'application/ld+json'), ('보안 정책(CSP)', 'http-equiv="Content-Security-Policy"'), ('모바일 설정', 'name="viewport"')):
        if pat not in s: bad.append(f'{f}: {name}가 없습니다')
    for k, r in (('제목', r'<title>(.*?)</title>'), ('설명', r'name="description" content="([^"]*)')):
        m = re.search(r, s); v = (k, m.group(1) if m else '')
        if v in seen: bad.append(f'{f}: {k}이 {seen[v]}와 같습니다')
        seen[v] = f
    h = [int(x) for x in re.findall(r'<h([1-6])[\s>]', re.sub(r'<script.*?</script>', '', s, flags=re.S))]
    if any(b - a > 1 for a, b in zip(h, h[1:])): bad.append(f'{f}: 제목 단계(h1~h4)를 건너뛰었습니다')
    if re.search(r'<img(?![^>]*\balt=)[^>]*>', s): bad.append(f'{f}: 설명(alt)이 없는 이미지가 있습니다')
    if re.search(r'<a(?=[^>]*target="_blank")(?![^>]*noopener)[^>]*>', s): bad.append(f'{f}: 새 창 링크에 noopener가 없습니다')
# 비밀값이 들어가지 않았는지
KEY = re.compile(r'AIza[0-9A-Za-z_-]{35}|sk-ant-[\w-]{20}|gh[pousr]_[A-Za-z0-9]{30}|github_pat_\w{20}|\b\d{8,10}:AA[\w-]{30}|PRIVATE KEY-----|crkyCn=[A-Za-z0-9]{10}')
for f in glob.glob('**/*', recursive=True):
    if os.path.isfile(f) and f.endswith(('.html', '.js', '.css', '.json', '.txt', '.xml', '.py', '.md')) and f != 'scripts/check_site.py':
        if KEY.search(open(f, encoding='utf-8', errors='ignore').read()): bad.append(f'{f}: 비밀값으로 보이는 문자열이 있습니다')
if bad:
    print('\n'.join(bad)); sys.exit(1)
print('검사 통과:', len(glob.glob('*.html')), '페이지')
