"""실제 홈페이지가 저장소 내용과 같은지, 안전한 주소(HTTPS)로만 열리는지 확인합니다"""
import subprocess, sys, urllib.request, urllib.parse
from concurrent.futures import ThreadPoolExecutor
B = 'hny04094.github.io/yu-customs/'
bad = []
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'site-watch', 'Cache-Control': 'no-cache'}), timeout=30)
files = [f for f in subprocess.check_output(['git', '-c', 'core.quotepath=off', 'ls-files'], text=True).split('\n')
         if f.endswith(('.html', '.js', '.css', '.xml', '.txt', '.json')) and not f.startswith('.')]
def one(f):
    try:
        if get('https://' + B + urllib.parse.quote(f)).read() != open(f, 'rb').read(): return f'{f}: 실제 홈페이지 내용이 저장소와 다릅니다'
    except Exception as e: return f'{f}: 열리지 않습니다 ({e})'
with ThreadPoolExecutor(8) as x: bad += [r for r in x.map(one, files) if r]
try:
    r = get('http://' + B)
    if not r.geturl().startswith('https://'): bad.append('http 주소가 https로 넘어가지 않습니다')
    if not r.headers.get('Strict-Transport-Security'): bad.append('HSTS 헤더가 없습니다')
except Exception as e: bad.append(f'첫 화면이 열리지 않습니다 ({e})')
if bad: print('\n'.join(bad)); sys.exit(1)
print('같음:', len(files), '개 파일')
