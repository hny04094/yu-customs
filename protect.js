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
