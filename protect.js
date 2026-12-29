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
