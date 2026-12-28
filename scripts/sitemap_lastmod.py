"""바뀐 페이지의 사이트맵 날짜를 오늘로 바꿉니다. 인자: 바뀐 파일 목록"""
import sys, datetime, re
today = (datetime.datetime.utcnow() + datetime.timedelta(hours=9)).strftime('%Y-%m-%d')
base = 'https://hny04094.github.io/yu-customs/'
s = open('sitemap.xml', encoding='utf-8').read()
for f in sys.argv[1:]:
    loc = base if f == 'index.html' else base + f
    s = re.sub(r'(<loc>' + re.escape(loc) + r'</loc><lastmod>)[^<]*', r'\g<1>' + today, s)
open('sitemap.xml', 'w', encoding='utf-8').write(s)
