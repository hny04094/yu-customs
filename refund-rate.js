(()=>{const f=document.getElementById('rrf');if(!f)return;const q=document.getElementById('rrq'),s=document.getElementById('rrs'),w=document.getElementById('rrw'),b=document.getElementById('rrb'),c=document.getElementById('rrc');let P,T,L=0;
const load=()=>P||(P=fetch('refund-2027.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{P=0;throw e}));
const code=c=>c.slice(0,4)+'.'+c.slice(4,6)+'-'+c.slice(6),cell=(t,l,c)=>{const e=document.createElement('td');e.dataset.l=l;e.textContent=t;if(c)e.className=c;return e};
const run=async sent=>{const v=q.value.trim(),d=v.replace(/[\s.\-]/g,''),num=/^\d+$/.test(d);b.textContent='';c.hidden=true;
if(num?d.length<4:d.length<1){w.hidden=true;s.textContent='HS코드 앞 4자리 이상이나 품명을 넣어 주세요.';return}
let R;try{R=await load()}catch(e){s.textContent='표를 불러오지 못했습니다. 잠시 뒤 다시 찾아 주세요.';return}
if(q.value.trim()!==v)return;const n=v.replace(/\s/g,''),H=R.filter(r=>num?r[0].startsWith(d.slice(0,10)):r[1].replace(/\s/g,'').includes(n));w.hidden=!H.length;c.hidden=!H.length&&!num;
if(!H.length){s.textContent=num?'2027년 표에 없는 코드입니다. 개별환급으로 받을 수 있는지 카카오톡이나 전화로 물어봐 주세요.':'그 이름으로는 찾지 못했습니다. 수출신고필증에 적힌 HS코드로 찾아 주세요.';return}
for(const r of H.slice(0,40)){const t=document.createElement('tr'),h=document.createElement('th'),m=document.createElement('small');h.scope='row';h.append(r[1],document.createElement('br'));m.textContent='HS '+code(r[0]);h.append(m);t.append(h,cell(r[2]===null?'없음':r[2]+'원','2026년'),cell(r[3]+'원','2027년','pr'));b.append(t)}
s.textContent=H.length+'개 품목을 찾았습니다.'+(H.length>40?' 앞의 40개만 보여 드립니다. HS코드를 더 길게 넣어 주세요.':'')+' 금액은 수출금액(FOB) 1만 원당 환급액입니다.';
if(sent&&!L){L=1;window.gtag&&gtag('event','rate_search')}};
q.addEventListener('focus',()=>load().catch(()=>{}),{once:true});q.addEventListener('input',()=>{clearTimeout(T);T=setTimeout(()=>run(1),250)});f.addEventListener('submit',e=>{e.preventDefault();clearTimeout(T);run(1)})})();
