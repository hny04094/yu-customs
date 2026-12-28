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
if bad:
    print('\n'.join(bad)); sys.exit(1)
print('검사 통과:', len(glob.glob('*.html')), '페이지')
