/* 화물추적 결과: 1 단계 그림, 2 화물 정보 표, 3 처리 이력 표 */
(function(){
var K=['적하목록','입항','하선·하기','반입','수입신고','수리','반출'];
var L={
ko:{st:K,h1:'진행 단계',h2:'화물 정보',h3:'처리 이력',n:'건',fix:'정정',cur:'현재 단계',none:'기록 없음',f:['통관 진행상태','진행상태','품명','입항세관','입항일자','양륙항','선사·항공사','포워더','포장개수','총중량','컨테이너 개수','화물관리번호','House B/L','Master B/L'],c:['처리일시','처리구분','장치장','포장개수·중량','반출입내용'],src:'관세청 UNI-PASS 조회 결과',ask:'진행이 멈춰 있다면',go:'관세사에게 바로 물어보세요 →',url:'index.html#contact'},
en:{st:['Manifest','Arrival','Unloading','Warehouse entry','Import declaration','Accepted','Release'],h1:'Progress',h2:'Cargo details',h3:'History',n:'',fix:'Amended',cur:'Current step',none:'No record',f:['Clearance status','Cargo status','Item','Customs office','Arrival date','Port of discharge','Carrier','Forwarder','Packages','Gross weight','Containers','Cargo control no.','House B/L','Master B/L'],c:['Date and time','Step','Location','Packages / weight','Details'],src:'Korea Customs UNI-PASS',ask:'Stuck?',go:'Ask a customs broker →',url:'#contact'},
ja:{st:['積荷目録','入港','荷卸し','搬入','輸入申告','受理','搬出'],h1:'進行段階',h2:'貨物情報',h3:'処理履歴',n:'件',fix:'訂正',cur:'現在の段階',none:'記録なし',f:['通関状況','貨物状況','品名','入港税関','入港日','荷揚港','船会社・航空会社','フォワーダー','個数','総重量','コンテナ数','貨物管理番号','House B/L','Master B/L'],c:['処理日時','処理区分','蔵置場所','個数・重量','搬出入内容'],src:'韓国関税庁 UNI-PASS 照会結果',ask:'進行が止まっている場合は',go:'関税士に相談する →',url:'#contact'},
cn:{st:['舱单','到港','卸货','入库','进口申报','放行','出库'],h1:'进度',h2:'货物信息',h3:'处理记录',n:'条',fix:'更正',cur:'当前阶段',none:'无记录',f:['通关状态','货物状态','品名','到港海关','到港日期','卸货港','船公司·航空公司','货代','件数','总重量','集装箱数','货物管理号','House B/L','Master B/L'],c:['处理时间','处理类别','存放地点','件数·重量','出入库内容'],src:'韩国关税厅 UNI-PASS 查询结果',ask:'进度停滞时',go:'咨询关税士 →',url:'#contact'},
tw:{st:['艙單','到港','卸貨','入庫','進口申報','放行','出庫'],h1:'進度',h2:'貨物資訊',h3:'處理紀錄',n:'筆',fix:'更正',cur:'目前階段',none:'無紀錄',f:['通關狀態','貨物狀態','品名','到港海關','到港日期','卸貨港','船公司·航空公司','貨代','件數','總重量','貨櫃數','貨物管理號','House B/L','Master B/L'],c:['處理時間','處理類別','存放地點','件數·重量','出入庫內容'],src:'韓國關稅廳 UNI-PASS 查詢結果',ask:'進度停滯時',go:'諮詢關稅士 →',url:'#contact'}};
/* 외국어 페이지: 자주 나오는 관세청 용어 (한국어 원문을 함께 표시) */
var T={'통관완료':['Cleared','通関完了','通关完成','通關完成'],'반출완료':['Released','搬出完了','已出库','已出庫'],'반입신고':['Warehouse entry','搬入申告','入库申报','入庫申報'],'반출신고':['Warehouse release','搬出申告','出库申报','出庫申報'],'수입신고':['Import declaration','輸入申告','进口申报','進口申報'],'수입신고수리':['Import declaration accepted','輸入申告受理','进口申报放行','進口申報放行'],'수입신고전':['Before import declaration','輸入申告前','进口申报前','進口申報前'],'보세공장사용신고':['Bonded factory use declaration','保税工場 使用申告','保税工厂使用申报','保稅工廠使用申報'],'보세공장사용신고수리':['Bonded factory use declaration accepted','保税工場 使用申告 受理','保税工厂使用申报批准','保稅工廠使用申報核准'],'보세운송신고접수':['Bonded transport declaration received','保税運送申告 受付','保税运输申报受理','保稅運輸申報收件'],'보세운송신고수리':['Bonded transport declaration accepted','保税運送申告 受理','保税运输申报批准','保稅運輸申報核准'],'입항보고수리':['Arrival report accepted','入港報告 受理','到港报告批准','到港報告核准'],'입항보고제출':['Arrival report filed','入港報告 提出','提交到港报告','提交到港報告'],'하기신고수리':['Unloading (air) accepted','取卸申告 受理','卸机申报批准','卸機申報核准'],'하선신고수리':['Unloading (sea) accepted','荷卸申告 受理','卸船申报批准','卸船申報核准'],'입항적재화물목록제출':['Cargo manifest filed','積荷目録 提出','提交舱单','提交艙單'],'입항적재화물목록심사완료':['Cargo manifest reviewed','積荷目録 審査完了','舱单审核完成','艙單審核完成']};
var DE={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"};
function esc(t){return String(t==null?'':t).replace(/&(amp|lt|gt|quot|apos);/g,function(_,k){return DE[k]}).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function stage(s){var n=(s.name||'').replace(/\s/g,''),m=(s.note||'').replace(/\s/g,'');
 if(/적재화물목록|적하목록/.test(n))return 0; if(/^입항/.test(n))return 1; if(/^(하선|하기)/.test(n))return 2;
 if(/^반입/.test(n))return 3; /* 보세공장 사용신고는 수입신고, 그 수리는 수리 단계로 본다 */
 if(/^수입.*수리|^보세공장사용신고.*수리|통관목록심사완료/.test(n))return 5; if(/^수입|^보세공장사용신고|통관목록접수/.test(n))return 4;
 if(/^반출/.test(n)&&!/보세운송/.test(m))return 6; return -1}
window.yuTrack=function(out,j){
 var g=(document.documentElement.lang||'ko').toLowerCase(),k=/^en/.test(g)?'en':/^ja/.test(g)?'ja':/hant|tw|hk/.test(g)?'tw':/^zh/.test(g)?'cn':'ko',l=L[k],ti={en:0,ja:1,cn:2,tw:3}[k];
 function tr(x){var t=ti==null?null:T[(x||'').replace(/\s/g,'')];return t?esc(t[ti])+' <small lang="ko">'+esc(x)+'</small>':'<span'+(ti==null?'':' lang="ko"')+'>'+esc(x)+'</span>'}
 var S=(j.steps||[]).slice();
 if(!j.v){var r=[],i=0;while(i<S.length){var e=i;while(e<S.length&&S[e].time===S[i].time)e++;r=r.concat(S.slice(i,e).reverse());i=e}S=r}
 var P=K.map(function(){return {d:'',fix:0}}),top=-1;
 S.slice().reverse().forEach(function(s){var n=stage(s);if(n<0)return;if(/정정/.test(s.name)){P[n].fix++;return}if(!P[n].d||n===6)P[n].d=s.time;if(n>top)top=n});
 var c=(j.clearance||'').replace(/\s/g,'');if(/수리$/.test(c)&&top<5)top=5;if(/반출완료/.test(j.status||''))top=6;
 /* 수입신고나 보세공장 사용신고가 수리됐으면 '통관완료'. 관세청이 다른 상태(취하 등)를 주면 그대로 보여 준다 */
 var cl=j.clearance,pre=!c||/신고전$/.test(c);
 if(/수리$|통관목록심사완료/.test(c)||(pre&&P[5].d))cl='통관완료';else if(pre&&P[4].d)cl=(S.filter(function(s){return stage(s)===4})[0]||{}).name||cl;
 var h='<p class="tk-s">'+l.src+(j.updated?' · '+esc(j.updated):'')+'</p><p class="tk-b">'+tr(j.status||l.st[Math.max(top,0)])+'</p>';
 h+='<ol class="tk-p" aria-label="'+l.h1+'">'+l.st.map(function(n,i){var p=P[i],q=i>top?'':i===top?'now':p.d?'on':'on no';
  return '<li class="'+q+'"'+(i===top?' aria-current="step"':'')+'><i></i><b>'+n+'</b><span>'+(p.d?esc(p.d.slice(5,10).replace('-','.')):i<top?'<span class="sr">'+l.none+'</span>–':'')+'</span>'+(p.fix?'<em>'+l.fix+' '+p.fix+'</em>':'')+'</li>'}).join('')+'</ol>';
 var V=[cl&&tr(cl),j.status&&tr(j.status),esc(j.product),esc(j.customs),esc(j.arrival),esc(j.port),esc(j.carrier),esc(j.forwarder),esc(j.packages),esc(j.weight),esc(j.containers),esc(j.cargo),esc(j.hbl),esc(j.mbl)];
 h+='<h4>'+l.h2+'</h4><dl class="tk-i">'+l.f.map(function(n,i){return V[i]?'<div><dt>'+n+'</dt><dd>'+V[i]+'</dd></div>':''}).join('')+'</dl>';
 if(S.length){var w=S.some(function(s){return s.pkg||s.weight});
  h+='<h4>'+l.h3+' <small>'+S.length+l.n+'</small></h4><table class="tk-t"><thead><tr>'+l.c.map(function(n,i){return i===3&&!w?'':'<th scope="col">'+n+'</th>'}).join('')+'</tr></thead><tbody>'+S.map(function(s){
   return '<tr><td class="t">'+esc(s.time)+'</td><td class="n">'+tr(s.name)+'</td><td'+(s.place?'':' class="e"')+'>'+(esc(s.place)||'–')+'</td>'+(w?'<td class="pw'+((s.pkg&&s.pkg!=='0')||s.weight?'':' e')+'">'+([s.pkg==='0'?'':esc(s.pkg),esc(s.weight)].filter(Boolean).map(function(x){return '<span>'+x+'</span>'}).join(' ')||'–')+'</td>':'')+'<td'+(s.note||s.extra?'':' class="e"')+'>'+(esc(s.note)||(s.extra?'':'–'))+(s.extra?(s.note?'<br>':'')+'<small>'+esc(s.extra)+'</small>':'')+'</td></tr>'}).join('')+'</tbody></table>'}
 h+='<p class="tk-a">'+l.ask+' <a href="'+l.url+'">'+l.go+'</a></p>';
 out.innerHTML=h;out.classList.add('tk');var b=out.closest('.tcard');if(b)b.classList.add('tk-w');
};})();
