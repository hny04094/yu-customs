/* 질문 칸: 자주 묻는 질문과 안내 글에서 맞는 답을 찾아 보여 준다. 적은 내용은 어디로도 보내지 않는다. */
(function(){
var KC='https://pf.kakao.com/_cinkX/chat',DB=null,WAIT=null;
var SYN=[[/옷|티셔츠|의류|패션|가방|신발|모자/,'의류'],[/그릇|텀블러|컵|접시|냄비|주방|식기|프라이팬/,'식기 텀블러'],[/과자|간식|디저트|초콜릿|음식|소스|라면|젤리|식료/,'식품'],[/강아지|고양이|반려|사료|펫/,'사료'],[/와인|맥주|위스키|술|사케/,'주류'],[/원두|커피/,'커피'],[/돈|얼마(?!나)|가격|비싸|비싼|요금|수수료|견적|비용/,'비용 수수료'],[/멈|묶|안나와|안풀|걸렸|보류|잡혀|막혔/,'보류'],[/바꾸|옮기|갈아|교체/,'관세사 바꾸'],[/돌려|환급|환불/,'환급'],[/며칠|얼마나|기간|언제|오래|빨리/,'기간 걸리'],[/세금|관세|부가세|세율/,'세금 관세'],[/중고차|자동차|차량/,'중고차'],[/화장품|스킨케어|크림|샴푸|마스크팩/,'화장품'],[/영양제|건기식|비타민|건강기능/,'건강기능식품'],[/블루투스|전기|충전|이어폰|가전|장난감|완구|어린이|전자/,'KC'],[/중국|알리|1688|타오바오|이우/,'중국'],[/처음|초보|시작|창업|모르|무엇부터|뭐부터/,'처음'],[/샘플|견본/,'샘플'],[/반품|돌아온|재수입/,'재수입'],[/창고|보관료/,'보세창고'],[/올리브/,'올리브유'],[/혼자|셀프/,'직접'],[/공구|공동구매|인플루언서|스마트스토어|쿠팡|셀러/,'공동구매 판매용'],[/서류|준비물/,'서류'],[/hs|품목번호|품목분류/,'HS코드'],[/fta|원산지/,'FTA 원산지']];
var STOP=/^(어떻게|무엇|뭐|뭘|하나요|되나요|있나요|인가요|싶어요|싶은데|하려면|하려고|좀|요|알려줘|알려|주세요|궁금해요|궁금|저는|제가|저희|우리|회사|때|할|것|수|은|는|하는|해야|해요|하면|합니다|있어요|있는지|받을|하고|해서|어떤|그냥|이거|그거|건가요|인데|방법|싶습니다|정도|나요|까요|돼요|되는지|들어요|걸|건)$/;
var N=function(s){return String(s).toLowerCase().replace(/[^0-9a-z가-힣]+/g,' ').trim()};
var J=/(으로는|에서는|이라도|하려면|하려고|했는데|했어요|인데요|입니다|에서|으로|까지|부터|이나|하고|에게|한테|이랑|하면|할때|은|는|이|가|을|를|에|로|와|과|도|만|의|요|서)$/;
function toks(q){var o={},add=function(t,w){if(t&&(t.length>1)&&!STOP.test(t))o[t]=Math.max(o[t]||0,w)};
  N(q).split(' ').forEach(function(t){if(STOP.test(t))return;var b=t.replace(J,'');add(b.length>1?b:t,1)});
  var f=N(q).replace(/ /g,'');SYN.forEach(function(r){if(r[0].test(f))r[1].toLowerCase().split(' ').forEach(function(t,i){add(t,i?.8:1.15)})});return o}
function bi(s){var o={};for(var i=0;i<s.length-1;i++)o[s.slice(i,i+2)]=1;return o}
function prep(d){var L=[];d.q.forEach(function(r){L.push({k:'q',q:r[0],a:r[1],u:d.u[r[2]],m:r[3]?1:0})});d.g.forEach(function(r){L.push({k:'g',q:r[0],a:r[1],u:r[2]})});
  L.forEach(function(x){x.nq=N(x.q).replace(/ /g,'');x.na=N(x.a).replace(/ /g,'')+(x.u||'').replace(/-/g,'');x.b=bi(x.nq)});return L}
function rank(L,q){var T=toks(q),K=Object.keys(T),n=L.length,idf={},fb=bi(N(q).replace(/ /g,''));
  K.forEach(function(t){var c=0;L.forEach(function(x){if(x.nq.indexOf(t)>-1||x.na.indexOf(t)>-1)c++});idf[t]=c?Math.log(1+n/c):0});
  var full=0;K.forEach(function(t){full+=T[t]*Math.max(idf[t],1.2)});
  return {full:full,r:L.map(function(x){var s=0,h=0;K.forEach(function(t){var w=T[t]*idf[t];if(x.nq.indexOf(t)>-1){s+=w*2;h++}else if(x.na.indexOf(t)>-1){s+=w*.7;h+=.5}else if(t.length>3&&x.nq.indexOf(t.slice(0,-1))>-1){s+=w;h+=.5}});
    var c=0,m=0;for(var b in fb){m++;if(x.b[b])c++}s*=1+(K.length?h/K.length:0)*.6;s+=(m?c/m:0)*4;if(x.m)s*=1.12;return {x:x,s:s}}).sort(function(a,b){return b.s-a.s})}}
var PINS=[];function pinned(q){var f=String(q).toLowerCase().replace(/[^0-9a-z가-힣\/]+/g,'');if(/반려|강아지|고양이|사료|중고차|원산지증명/.test(f))return null;for(var i=0;i<PINS.length;i++){var p=PINS[i];if(new RegExp(p[0]).test(f)&&new RegExp(p[2]).test(f)&&!(p[1].indexOf('세금은')>-1&&/환급|수출|반품|재수입/.test(f)))return p[1]}return null}
window.yuPin=function(d,q){PINS=d.p||[];return pinned(q)};
window.yuRank=function(d,q){return rank(prep(d),q)};
function load(){if(DB)return Promise.resolve(DB);if(!WAIT)WAIT=fetch('ask.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){PINS=d.p||[];return DB=prep(d)}).catch(function(e){WAIT=null;throw e});return WAIT}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function copy(t){var x=document.createElement('textarea'),ok=false;x.value=t;x.setAttribute('readonly','');x.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';document.body.appendChild(x);x.select();x.setSelectionRange(0,9999);try{ok=document.execCommand('copy')}catch(e){}x.remove();return ok}
function box(B){var T=B.querySelector('.ask-t'),F=B.querySelector('form'),I=F.querySelector('input'),busy=0;
  function chips(p,L,cap){if(!L.length)return;var w=el('div','ask-c');if(cap)p.append(el('p','ask-n',cap));L.forEach(function(o){var b=el('button',0,o.q);b.type='button';b.onclick=function(){go(o.q,o)};w.append(b)});p.append(w)}
  function kakao(q){var a=el('a','btn','관세사에게 이대로 물어보기');a.href=KC;a.target='_blank';a.rel='noopener';a.onclick=function(){if(window.gtag)gtag('event','ask_send');if(copy('안녕하세요, 홈페이지 보고 문의드립니다.\n'+q+'\n품목:\n수입·수출 국가:'))a.textContent='복사했습니다. 채팅창에 붙여 넣으세요'};return a}
  function show(q,pick,L){var R=rank(L,q),qs=R.r.filter(function(o){return o.x.k==='q'}),gs=R.r.filter(function(o){return o.x.k==='g'}),pn=pick?null:pinned(q),top=pick||(pn&&L.filter(function(x){return x.q===pn})[0])||(qs[0]&&qs[0].s>=Math.max(4.5,R.full*.75)?qs[0].x:null),m=el('div','ask-m bot');
    if(top){m.append(el('b',0,top.q));m.append(el('p',0,top.a))}else m.append(el('p',0,'딱 맞는 답을 아직 적어 두지 못했습니다. 아래 단추를 누르시면 질문이 복사되고 카카오톡이 열립니다. 유한나 관세사가 직접 답해 드립니다.'));
    var seen={},lk=el('p','ask-l');(top?[{x:{u:top.u,q:null}}]:[]).concat(gs.slice(0,3).filter(function(o){return o.s>4})).forEach(function(o){var u=o.x.u;if(!u||seen[u]||Object.keys(seen).length>2)return;seen[u]=1;var g=L.filter(function(x){return x.k==='g'&&x.u===u})[0],a=el('a',0,(g?g.q:'자세히 보기')+' →');a.href=u;lk.append(a)});if(lk.childNodes.length)m.append(lk);
    m.append(kakao(q));
    var nx=[],used={};if(top)used[top.nq]=1;qs.forEach(function(o){if(nx.length<3&&!used[o.x.nq]&&o.s>4){used[o.x.nq]=1;nx.push(o.x)}});if(top)L.forEach(function(x){if(nx.length<3&&x.k==='q'&&x.u===top.u&&!used[x.nq]){used[x.nq]=1;nx.push(x)}});chips(m,nx,'이어서 볼 질문');
    T.append(m);if(window.gtag)gtag('event','ask_search',{found:top?1:0});return m}
  function go(q,pick){q=q.trim().slice(0,120);if(!q||busy)return;busy=1;var u=el('div','ask-m mine',q);T.append(u);I.value='';B.classList.add('on');
    load().then(function(L){show(q,pick&&pick.a?pick:null,L)}).catch(function(){var m=el('div','ask-m bot');m.append(el('p',0,'답을 불러오지 못했습니다. 카카오톡으로 물어보시면 유한나 관세사가 직접 답해 드립니다.'),kakao(q));T.append(m)}).then(function(){busy=0;T.scrollTop=u.offsetTop-10;var r=u.getBoundingClientRect();var h=(document.querySelector('header')||{}).offsetHeight||70;if(r.top<h||r.top>innerHeight*.6)scrollTo({top:scrollY+r.top-h-14,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})}
  F.addEventListener('submit',function(e){e.preventDefault();go(I.value)});I.addEventListener('focus',function(){load().catch(function(){})},{once:true});
  [].forEach.call(B.querySelectorAll('.ask-c button'),function(b){b.onclick=function(){go(b.dataset.q||b.textContent)}})}
[].forEach.call(document.querySelectorAll('[data-askbox]'),box);
/* 배우기: 읽은 글 표시. 이 브라우저에만 남는다 */
var R={};try{R=JSON.parse(localStorage.getItem('yu_read')||'{}')}catch(e){}
var me=location.pathname.split('/').pop();
if(/^guide-|^check\.html/.test(me)){R[me]=1;try{localStorage.setItem('yu_read',JSON.stringify(R))}catch(e){}}
[].forEach.call(document.querySelectorAll('.lp'),function(o){var A=[].slice.call(o.querySelectorAll('li a')),n=0,f=0;A.forEach(function(a){var on=R[a.getAttribute('href')];if(on){n++;a.parentNode.classList.add('done');a.append(el('em',0,'읽음'))}else if(!f){f=1;if(n||A.some(function(z){return R[z.getAttribute('href')]}))a.parentNode.classList.add('next')}});
  var p=o.querySelector('.lp-p');if(p&&n)p.textContent=n===A.length?A.length+'편을 모두 읽으셨습니다':A.length+'편 중 '+n+'편 읽음'});
if(innerWidth<700)[].forEach.call(document.querySelectorAll('.tmb[open],.lp~.lp'),function(d){if(!d.querySelector('.done'))d.open=false});
})();
