document.addEventListener('copy',function(e){
  var g=window.getSelection&&String(getSelection()); if(!g||g.length<200||!e.clipboardData) return;
  var t=e.target; if(t&&t.closest&&t.closest('input,textarea')) return;
  e.clipboardData.setData('text/plain',g+'\n\n출처: 유한나 관세사 '+location.href.split('#')[0]); e.preventDefault();
});
if(location.hostname==='hny04094.github.io'&&window.top!==window.self){
  document.addEventListener('DOMContentLoaded',function(){
    var a=document.createElement('a'); a.href=location.href; a.target='_top'; a.textContent='유한나 관세사 홈페이지에서 보기'; a.style.cssText='display:block;padding:40px 20px;text-align:center';
    document.body.replaceChildren(a);
  });
}
/* anchor */(function(){if(location.hash.length<2)return;var m=false,e;['wheel','touchstart','keydown','mousedown'].forEach(function(v){addEventListener(v,function(){m=true},{passive:true,once:true})});
function go(){if(m)return;try{e=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch(x){}if(!e)return;var g=parseFloat(getComputedStyle(e).scrollMarginTop)+parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;if(Math.abs(e.getBoundingClientRect().top-g)>24)e.scrollIntoView({behavior:'instant',block:'start'})}
function run(){go();setTimeout(go,400);setTimeout(go,1200)}if(document.readyState==='complete')run();else addEventListener('load',run);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go)})();

/* 내 방문 제외 안내: 주소 뒤 ?me=1 (제외), ?me=0 (다시 포함) */
document.addEventListener('DOMContentLoaded', function () {
  var m = /[?&]me=([01])(?=&|$)/.exec(location.search); if (!m || document.getElementById('yume')) return;
  var on = null; try { on = localStorage.getItem('yu_me') === '1'; } catch (e) {}
  var ok = on !== null && on === (m[1] === '1');
  var d = document.createElement('div'); d.id = 'yume'; d.setAttribute('role', 'status');
  d.style.cssText = 'position:fixed;left:16px;right:16px;top:16px;z-index:9999;max-width:520px;margin:0 auto;padding:18px 20px;border-radius:14px;background:#0B7A62;color:#fff;font-weight:600;line-height:1.6;box-shadow:0 12px 40px rgba(0,0,0,.35)';
  d.textContent = !ok ? '이 브라우저에는 설정을 저장할 수 없습니다. 시크릿 창이 아닌 일반 창에서 다시 열어 주세요.' : on ? '설정했습니다. 이 브라우저의 방문은 이제 방문 통계에 들어가지 않습니다.' : '설정을 풀었습니다. 이 브라우저의 방문이 다시 방문 통계에 들어갑니다.';
  var b = document.createElement('button'); b.type = 'button'; b.textContent = '확인'; b.style.cssText = 'display:block;margin-top:12px;min-height:44px;padding:0 22px;border:0;border-radius:10px;background:#fff;color:#0B7A62;font:inherit;cursor:pointer';
  b.onclick = function () { d.remove(); }; d.appendChild(b); document.body.appendChild(d);
  try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
});
