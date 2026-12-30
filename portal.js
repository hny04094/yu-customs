/* 고객사 통관현황 화면. yuPortal(자리, 자료, {demo:true})
   자료 모양은 아래 sample()과 같습니다. 실제 고객사 자료는 이 파일에 넣지 않습니다. */
(function(){
var H=3600e3,D=24*H;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function p2(n){return (n<10?'0':'')+n}
function day(t){if(!t)return '';var d=new Date(t);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
function dt(t){if(!t)return '';var d=new Date(t);return p2(d.getMonth()+1)+'.'+p2(d.getDate())+' '+p2(d.getHours())+':'+p2(d.getMinutes())}
function n(x){return Number(x||0).toLocaleString('ko-KR')}
function span(ms){var m=Math.round(Math.abs(ms)/60e3),h=Math.floor(m/60);return (h?h+'시간 ':'')+(m%60?m%60+'분':(h?'':'0분'))}
function sum(a){return a.reduce(function(x,y){return x+y},0)}
function badge(k,t){return '<span class="pt-b '+k+'"><i aria-hidden="true">'+({ok:'✓',no:'!',go:'…'}[k])+'</i>'+t+'</span>'}

/* 가상 자료: 날짜는 오늘을 기준으로 만들어 늘 최근으로 보입니다 */
function sample(){
 var b=new Date();b.setHours(0,0,0,0);b=b.getTime();
 function t(d,h,m){return b+d*D+h*H+(m||0)*60e3}
 var ms=[],x=new Date(b);x.setDate(1);for(var i=12;i>0;i--){var y=new Date(x);y.setMonth(y.getMonth()-i);ms.push(y.getTime())}
 return {company:'예시상사',now:t(0,9),target:48,months:ms,
 ex:[38,41,36,44,47,43,49,52,46,55,58,61],im:[29,31,27,33,30,35,34,32,37,36,41,39],
 exAmt:[412,455,398,480,516,470,538,561,507,602,640,668],imAmt:[286,301,264,322,298,341,330,315,362,349,398,381],
 duty:[820,870,760,905,840,930,890,815,905,860,915,842],fta:[48,49,51,50,53,55,54,57,58,61,60,63],
 items:[['의류',38],['생활용품',27],['기계 부품',21],['식품',14]],
 cargo:[
 {no:'예시BL-1008',kind:'항공',product:'무선 이어폰',from:'중국',arr:t(-1,16,20),inn:t(-1,20,5),decl:t(-1,17,10),amt:18400,step:'요건 확인 중'},
 {no:'예시BL-1007',kind:'해상',product:'기계 부품',from:'독일',arr:t(-1,7,30),inn:t(-1,15,40),decl:t(-1,10,12),done:t(-1,16,48),amt:42100,duty:0,vat:561,fta:'한-EU'},
 {no:'예시BL-1006',kind:'해상',product:'스테인리스 텀블러',from:'중국',arr:t(-3,6,10),inn:t(-3,14,25),decl:t(-2,9,40),amt:9800,step:'식품용 기구 검사 중'},
 {no:'예시BL-1005',kind:'항공',product:'니트 의류',from:'베트남',arr:t(-4,11),inn:t(-4,15,30),decl:t(-4,13,15),done:t(-4,16,5),amt:15600,duty:0,vat:208,fta:'한-아세안'},
 {no:'예시BL-1004',kind:'해상',product:'커피 원두',from:'콜롬비아',arr:t(-9,8),inn:t(-9,17,10),decl:t(-8,10,30),done:t(-6,14,20),amt:22300,duty:0,vat:297,fta:'한-콜롬비아'},
 {no:'예시BL-1003',kind:'해상',product:'면 셔츠',from:'베트남',arr:t(-11,7,15),inn:t(-11,13,50),decl:t(-11,9,20),done:t(-11,15,35),amt:12700,duty:220,vat:191,fta:''},
 {no:'예시BL-1002',kind:'항공',product:'기계 부품',from:'독일',arr:t(-14,10,40),inn:t(-14,14,5),decl:t(-14,15,30),done:t(-14,17,10),amt:31800,duty:0,vat:424,fta:'한-EU'},
 {no:'예시BL-1001',kind:'해상',product:'주방용품',from:'중국',arr:t(-17,6,45),inn:t(-17,12,30),decl:t(-17,9,5),done:t(-16,11,25),amt:8900,duty:95,vat:128,fta:''}],
 exports:[
 {no:'예시수출-2006',product:'화장품',to:'미국',amt:27400,done:t(-2,11)},
 {no:'예시수출-2005',product:'화장품',to:'일본',amt:13900,done:t(-6,15),load:t(-3,9)},
 {no:'예시수출-2004',product:'기계 부품',to:'베트남',amt:38200,done:t(-25,10)},
 {no:'예시수출-2003',product:'생활용품',to:'대만',amt:9600,done:t(-19,14),load:t(-15,20)}],
 permits:[['무선 이어폰','전파법 적합성평가','서류 확인 중','go'],['스테인리스 텀블러','식품용 기구 수입신고','검사 중','go'],['커피 원두','수입식품 신고','적합','ok'],['면 셔츠','원산지·섬유 혼용률 표시','확인 완료','ok']],
 docs:[['수입신고필증','예시BL-1007',t(-1,17)],['관세·부가세 납부 영수증','예시BL-1005',t(-3,10)],['수출신고필증','예시수출-2006',t(-2,11)],['원산지증명서(한-EU)','예시BL-1007',t(-1,10)],['수입신고필증','예시BL-1004',t(-6,15)]]}}

var MENU=[['report','통관 레포트'],['cargo','화물 진행현황'],['imp','수입신고 내역'],['exp','수출신고·적재기한'],['tax','세금 납부'],['fta','FTA·원산지'],['req','수입요건'],['doc','서류함']];

window.yuPortal=function(el,d,o){
 d=d||sample();o=o||{};var S={tab:'report',per:1,unit:'cnt',rule:'lead',judge:'',q:''},csv=null;
 function table(head,rows,cap,num){csv=[head].concat(rows.map(function(r){return r.map(function(c){return String(c).replace(/<i[^>]*>.*?<\/i>/g,'').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').trim()})}));num=num||[];
  return '<div class="pt-tw" tabindex="0" role="region" aria-label="'+cap+' 표"><table class="pt-t"><caption>'+cap+'</caption><thead><tr>'+head.map(function(h,i){return '<th scope="col"'+(num.indexOf(i)>-1?' class="r"':'')+'>'+h+'</th>'}).join('')+'</tr></thead><tbody>'+
  (rows.length?rows.map(function(r){return '<tr>'+r.map(function(c,i){return i?'<td'+(num.indexOf(i)>-1?' class="r"':'')+'>'+(c||'–')+'</td>':'<th scope="row">'+c+'</th>'}).join('')+'</tr>'}).join(''):'<tr><td colspan="'+head.length+'">조건에 맞는 내역이 없습니다.</td></tr>')+'</tbody></table></div>'}
 function tile(l,v,u,s){return '<div class="pt-k"><span>'+l+'</span><b>'+v+'<small>'+u+'</small></b>'+(s?'<em>'+s+'</em>':'')+'</div>'}
 function head(t,s,tools){return '<div class="pt-h"><div><h3>'+t+'</h3><p>'+s+'</p></div>'+(tools?'<div class="pt-tools">'+tools+'</div>':'')+'</div>'}
 function sel(k,l,op){return '<label class="pt-s"><span>'+l+'</span><select data-k="'+k+'">'+op.map(function(x){return '<option value="'+x[0]+'"'+(String(S[k])===String(x[0])?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label>'}
 var XL='<button type="button" class="pt-x" data-x>엑셀용 저장</button>';
 function judge(c){
  if(S.rule==='decl'){if(!c.inn&&!c.decl)return ['go','대기',''];if(c.decl&&(!c.inn||c.decl<c.inn))return ['ok','달성','반입 '+(c.inn?span(c.inn-c.decl)+' 전':'전')];if(!c.decl)return ['no','미달','신고 전'];return ['no','미달','반입 '+span(c.decl-c.inn)+' 뒤']}
  var e=(c.done||d.now)-c.arr,ok=e<=d.target*H;return c.done?[ok?'ok':'no',ok?'달성':'지연',span(e)]:[ok?'go':'no',ok?'진행 중':'목표 초과',span(e)+' 경과']}
 function todo(){var a=[];
  d.exports.forEach(function(x){if(!x.load){var r=Math.ceil((x.done+30*D-d.now)/D);if(r<=10)a.push(['적재기한 '+r+'일 남음',x.no+' · '+x.product+' → '+x.to,'exp'])}});
  d.cargo.forEach(function(c){if(c.done&&c.duty+c.vat&&d.now-c.done<2*D)a.push(['납부기한 '+day(c.done+15*D),c.no+' · '+n(c.duty+c.vat)+'만 원','tax']);if(!c.done&&judge(c)[0]==='no'&&S.rule==='lead')a.push(['통관 목표시간 초과',c.no+' · '+(c.step||''),'cargo']);if(c.done&&!c.fta&&c.duty&&/베트남/.test(c.from))a.push(['FTA 적용 검토',c.no+' · '+c.from+'산 '+c.product,'fta'])});return a}
 var V={
 report:function(){var L=12,k=+S.per;function cut(a){return [sum(a.slice(L-k)),sum(a.slice(L-2*k,L-k))]}
  function cmp(a){var r=(a[0]-a[1])/a[1]*100;return (r>=0?'▲ ':'▼ ')+Math.abs(r).toFixed(1)+'% '+(k===1?'전월':'직전 '+k+'개월')+' 대비'}
  function wf(i,j){var a=0,b=0;for(;i<j;i++){a+=d.fta[i]*d.imAmt[i];b+=d.imAmt[i]}return a/b}
  var e=cut(d.ex),i=cut(d.im),ea=cut(d.exAmt),ia=cut(d.imAmt),du=cut(d.duty),f=wf(L-k,L),f0=wf(L-2*k,L-k);
  var A=S.unit==='cnt'?d.ex:d.exAmt,B=S.unit==='cnt'?d.im:d.imAmt,un=S.unit==='cnt'?'건':'천 달러',mx=Math.max.apply(0,A.slice(6).concat(B.slice(6))),st=S.unit==='cnt'?20:200,top=Math.ceil(mx/st)*st,tk=[];for(var q=top;q>=0;q-=st)tk.push(q);
  var bars='';for(var m=6;m<12;m++){var mn=new Date(d.months[m]).getMonth()+1,last=m===11;bars+='<div class="pt-m" tabindex="0" role="img" aria-label="'+mn+'월 수출 '+n(A[m])+un+', 수입 '+n(B[m])+un+'"><div class="pt-c"><i class="e" style="height:'+A[m]/top*100+'%">'+(last?'<u>'+n(A[m])+'</u>':'')+'</i><i class="m" style="height:'+B[m]/top*100+'%">'+(last?'<u>'+n(B[m])+'</u>':'')+'</i></div><span>'+mn+'월</span><div class="pt-tip"><b>'+mn+'월</b><span><i class="e"></i>수출 '+n(A[m])+un+'</span><span><i class="m"></i>수입 '+n(B[m])+un+'</span></div></div>'}
  var ds=sum(d.duty.slice(6)),td=todo();
  var out=head('통관 레포트','지난달까지 신고 수리된 건을 모았습니다.',sel('per','기간',[[1,'지난달'],[3,'최근 3개월'],[6,'최근 6개월']]))+
  '<div class="pt-ks">'+tile('수출 건수',n(e[0]),'건',cmp(e))+tile('수입 건수',n(i[0]),'건',cmp(i))+tile('수출 금액',n(ea[0]),'천 달러',cmp(ea))+tile('수입 금액',n(ia[0]),'천 달러',cmp(ia))+tile('납부 관세',n(du[0]),'만 원',cmp(du))+tile('FTA 적용률',f.toFixed(1),'%',(f>=f0?'▲ ':'▼ ')+Math.abs(f-f0).toFixed(1)+'%p '+(k===1?'전월':'직전 '+k+'개월')+' 대비')+'</div>'+
  '<div class="pt-2"><div class="pt-p"><div class="pt-ph"><h4>월별 수출입 (최근 6개월)</h4><div class="pt-seg" role="group" aria-label="단위"><button type="button" data-u="cnt" aria-pressed="'+(S.unit==='cnt')+'">건수</button><button type="button" data-u="amt" aria-pressed="'+(S.unit==='amt')+'">금액</button></div></div>'+
  '<p class="pt-lg"><span><i class="e"></i>수출</span><span><i class="m"></i>수입</span><span class="un">단위: '+un+'</span></p><div class="pt-ch"><div class="pt-y" aria-hidden="true">'+tk.map(function(x){return '<span>'+n(x)+'</span>'}).join('')+'</div><div class="pt-bs"><div class="pt-g" aria-hidden="true">'+tk.map(function(){return '<i></i>'}).join('')+'</div>'+bars+'</div></div></div>'+
  '<div class="pt-p"><h4>확인할 일</h4><ul class="pt-td">'+td.map(function(x){return '<li><button type="button" data-t="'+x[2]+'"><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></button></li>'}).join('')+'</ul></div></div>'+
  '<div class="pt-p"><h4>품목별 납부 관세 (최근 6개월)</h4><ul class="pt-it">'+d.items.map(function(x){return '<li><span>'+esc(x[0])+'</span><i><u style="width:'+x[1]/d.items[0][1]*100+'%"></u></i><b>'+n(Math.round(ds*x[1]/100))+'만 원</b></li>'}).join('')+'</ul></div>';
  var rows=[];for(m=11;m>5;m--){var z=new Date(d.months[m]);rows.push([z.getFullYear()+'-'+p2(z.getMonth()+1),n(d.ex[m]),n(d.im[m]),n(d.exAmt[m]),n(d.imAmt[m]),n(d.duty[m]),d.fta[m]+'%'])}
  return out+'<details class="pt-d"><summary>월별 숫자를 표로 보기</summary>'+table(['월','수출(건)','수입(건)','수출(천 달러)','수입(천 달러)','관세(만 원)','FTA 적용률'],rows,'월별 수출입',[1,2,3,4,5,6])+'<p>'+XL+'</p></details>'},
 cargo:function(){var j=d.cargo.map(judge),ok=0,no=0,go=0,ld=[];d.cargo.forEach(function(c,i){j[i][0]==='ok'?ok++:j[i][0]==='no'?no++:go++;if(c.done)ld.push(c.done-c.arr)});
  var rows=[];d.cargo.forEach(function(c,i){if(S.judge&&j[i][0]!==S.judge)return;if(S.q&&(c.no+c.product+c.from).toLowerCase().indexOf(S.q.toLowerCase())<0)return;
   rows.push([esc(c.no),badge(j[i][0],j[i][1]),j[i][2],dt(c.arr),dt(c.inn),dt(c.decl),c.done?dt(c.done):'<span class="pt-w">'+esc(c.step||'대기')+'</span>',c.kind,esc(c.product),esc(c.from)])});
  return head('화물 진행현황','입항부터 통관완료까지 걸린 시간과 목표 달성 여부입니다.',sel('rule','판정 기준',[['lead','입항 뒤 '+d.target+'시간 안에 통관'],['decl','반입 전에 수입신고']])+sel('judge','판정',[['','전체'],['ok','달성'],['go','진행 중'],['no','지연·미달']])+'<label class="pt-s"><span>찾기</span><input type="search" data-k="q" value="'+esc(S.q)+'" placeholder="B/L 또는 품명"></label>'+XL)+
  '<div class="pt-ks">'+tile('전체 화물',d.cargo.length,'건')+tile('달성',ok,'건')+tile('지연·미달',no,'건')+tile('진행 중',go,'건')+tile('달성률',(ok+no?ok/(ok+no)*100:0).toFixed(1),'%')+tile('평균 통관 시간',(sum(ld)/ld.length/H).toFixed(1),'시간')+'</div>'+
  table(['B/L 번호','판정',S.rule==='lead'?'입항 뒤 걸린 시간':'신고 시점','입항','반입','수입신고','통관완료','운송','품명','수출국'],rows,'화물별 진행 시각')},
 imp:function(){return head('수입신고 내역','신고한 건의 금액과 세액을 모았습니다.',XL)+table(['B/L 번호','상태','신고일','수리일','품명','원산지','신고금액(달러)','관세(만 원)','부가세(만 원)','적용 세율'],d.cargo.filter(function(c){return c.decl}).map(function(c){return [esc(c.no),c.done?badge('ok','수리'):badge('go','심사 중'),day(c.decl),day(c.done),esc(c.product),esc(c.from),n(c.amt),c.done?n(c.duty):'',c.done?n(c.vat):'',c.done?(c.fta?esc(c.fta)+' FTA':'기본'):'']}),'수입신고',[6,7,8])},
 exp:function(){return head('수출신고·적재기한','수출신고가 수리되면 원칙적으로 30일 안에 배나 비행기에 실어야 합니다. 남은 날을 보여 줍니다.',XL)+table(['신고 번호','적재','남은 기한','수리일','적재기한','적재일','품명','도착국','신고금액(달러)'],d.exports.map(function(x){var r=Math.ceil((x.done+30*D-d.now)/D);return [esc(x.no),x.load?badge('ok','적재 완료'):r<=7?badge('no','기한 임박'):badge('go','적재 전'),x.load?'':r+'일',day(x.done),day(x.done+30*D),day(x.load),esc(x.product),esc(x.to),n(x.amt)]}),'수출신고와 적재기한',[8])},
 tax:function(){var c=d.cargo.filter(function(x){return x.done});function un(x){return d.now-x.done<2*D}return head('세금 납부','관세와 부가세는 수입신고 수리일부터 15일 안에 납부합니다.',XL)+'<div class="pt-ks">'+tile('납부할 세액',n(sum(c.filter(un).map(function(x){return x.duty+x.vat}))),'만 원')+tile('납부한 세액',n(sum(c.filter(function(x){return !un(x)}).map(function(x){return x.duty+x.vat}))),'만 원')+'</div>'+table(['B/L 번호','상태','납부기한','관세(만 원)','부가세(만 원)','합계(만 원)','품명'],c.map(function(x){return [esc(x.no),un(x)?badge('go','납부 전'):badge('ok','납부 완료'),day(x.done+15*D),n(x.duty),n(x.vat),n(x.duty+x.vat),esc(x.product)]}),'세금 납부',[3,4,5])},
 fta:function(){return head('FTA·원산지','협정세율을 적용한 건과 더 살펴볼 건입니다. 수입신고 때 적용하지 못했다면 수리일부터 1년 안에 사후적용을 신청할 수 있습니다.',XL)+table(['B/L 번호','FTA 적용','협정','원산지','품명','낸 관세(만 원)','사후적용 신청기한'],d.cargo.filter(function(c){return c.done}).map(function(c){var z=new Date(c.done);z.setFullYear(z.getFullYear()+1);var chk=!c.fta&&c.duty;return [esc(c.no),c.fta?badge('ok','적용'):badge('go','검토'),c.fta?esc(c.fta):'',esc(c.from),esc(c.product),n(c.duty),chk?day(z.getTime()):'']}),'FTA 적용 현황',[5])},
 req:function(){return head('수입요건','품목마다 필요한 허가·검사·표시와 지금 상태입니다.',XL)+table(['품명','상태','필요한 요건'],d.permits.map(function(x){return [esc(x[0]),badge(x[3],esc(x[2])),esc(x[1])]}),'수입요건')},
 doc:function(){return head('서류함','신고필증과 납부 영수증, 원산지증명서를 한곳에서 찾습니다.','')+table(['문서','관련 번호','등록일','받기'],d.docs.map(function(x){return [esc(x[0]),esc(x[1]),day(x[2]),o.demo?'<span class="pt-w">로그인 후 내려받기</span>':'']}),'서류')}};
 function draw(keep){csv=null;var body=V[S.tab]();
  el.innerHTML='<div class="pt'+(o.demo?' demo':'')+'">'+(o.demo?'<p class="pt-demo"><b>예시 화면</b> 회사 이름과 번호, 숫자는 모두 가상입니다. 메뉴를 눌러 보세요.</p>':'')+'<div class="pt-f"><div class="pt-n"><p><b>'+esc(d.company)+'</b><span>'+day(d.now)+' 기준</span></p><div role="group" aria-label="통관현황 메뉴">'+MENU.map(function(m){return '<button type="button" data-t="'+m[0]+'"'+(m[0]===S.tab?' aria-current="true"':'')+'>'+m[1]+'</button>'}).join('')+'</div></div><div class="pt-body">'+body+'</div></div></div>';
  if(keep){var k=el.querySelector(keep);if(k){k.focus({preventScroll:true});if(k.type==='search')k.setSelectionRange(k.value.length,k.value.length)}}}
 function go(t){S.tab=t;var a=el.querySelector('.pt-n [role=group]'),x=a.scrollLeft;draw('.pt-n [data-t='+t+']');a=el.querySelector('.pt-n [role=group]');a.scrollLeft=x;var b=a.querySelector('[aria-current]');if(b.offsetLeft<a.scrollLeft||b.offsetLeft+b.offsetWidth>a.scrollLeft+a.clientWidth)a.scrollLeft=b.offsetLeft-24;if(window.gtag)gtag('event','portal_menu',{menu:t,demo:!!o.demo})}
 el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.t)go(b.dataset.t);else if(b.dataset.u){S.unit=b.dataset.u;draw('[data-u='+S.unit+']')}
  else if('x' in b.dataset&&csv){var s='\ufeff'+csv.map(function(r){return r.map(function(c){c=String(c);if(/^[=+\-@]/.test(c))c="'"+c;return '"'+c.replace(/"/g,'""')+'"'}).join(',')}).join('\r\n');var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/csv'}));a.download=(o.demo?'예시_':'')+MENU.filter(function(m){return m[0]===S.tab})[0][1]+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)}});
 el.addEventListener('change',function(e){var k=e.target.dataset.k;if(k&&k!=='q'){S[k]=e.target.value;draw('[data-k='+k+']')}});
 var ime=false;el.addEventListener('compositionstart',function(){ime=true});el.addEventListener('compositionend',function(e){ime=false;S.q=e.target.value;draw('[data-k=q]')});
 el.addEventListener('input',function(e){if(e.target.dataset.k==='q'&&!ime){S.q=e.target.value;draw('[data-k=q]')}});
 draw()};
var x=document.getElementById('pt-demo');if(x)yuPortal(x,null,{demo:true});
})();
