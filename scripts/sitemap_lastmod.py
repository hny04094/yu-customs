"""바뀐 페이지의 사이트맵 날짜를 오늘로 바꾸고, 빠진 새 페이지를 넣습니다. 인자: 바뀐 파일 목록"""
import sys, datetime, re, glob
today = (datetime.datetime.utcnow() + datetime.timedelta(hours=9)).strftime('%Y-%m-%d')
base = 'https://hny04094.github.io/yu-customs/'
s = open('sitemap.xml', encoding='utf-8').read()
for f in sys.argv[1:]:
    loc = base if f == 'index.html' else base + f
    s = re.sub(r'(<loc>' + re.escape(loc) + r'</loc><lastmod>)[^<]*', r'\g<1>' + today, s)
for f in sorted(glob.glob('*.html')):
    loc = base if f == 'index.html' else base + f
    if f != '404.html' and f'<loc>{loc}</loc>' not in s and 'content="noindex' not in open(f, encoding='utf-8').read():
        s = s.replace('</urlset>', f'  <url><loc>{loc}</loc><lastmod>{today}</lastmod></url>\n</urlset>')
open('sitemap.xml', 'w', encoding='utf-8').write(s)
