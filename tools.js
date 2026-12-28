/* 홈페이지 도구: 기한 계산기, 수입 요건 자가진단, 상담 버튼 주제 채우기 */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var track = function (n, p) { if (window.gtag && location.hostname === 'hny04094.github.io') gtag('event', n, p || {}); };
  var go = function (q) { return 'index.html?q=' + encodeURIComponent(q) + '#contact'; };

  /* 1. 기한 계산기 */
  var dl = $('dl-tool');
  if (dl) {
    var K = {
      fta: ['FTA 협정관세 사후 적용', '수입신고 수리일', 1, 'year'],
      use: ['관세환급 · 원재료를 수출에 써야 하는 기한', '원재료 수입신고 수리일', 2, 'year'],
      claim: ['관세환급 청구 기한', '수출신고 수리일', 5, 'year']
    };
    var sel = $('dl-type'), inp = $('dl-date'), lab = $('dl-lab');
    if (dl.dataset.def) sel.value = dl.dataset.def;
    var fmt = function (d) { return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일'; };
    var once = false;
    var run = function () {
      var k = K[sel.value]; lab.firstChild.nodeValue = k[1];
      var v = inp.value;
      if (!v) { $('dl-sum').textContent = '-'; $('dl-detail').textContent = k[1] + '을 넣어 주세요.'; $('dl-left').textContent = ''; $('dl-go').href = 'index.html#contact'; return; }
      var p = v.split('-'), s = new Date(+p[0], +p[1] - 1, +p[2]);
      var e = new Date(s.getFullYear() + k[2], s.getMonth(), s.getDate());
      if (e.getMonth() !== s.getMonth()) e = new Date(s.getFullYear() + k[2], s.getMonth() + 1, 0);
      var t = new Date(); t.setHours(0, 0, 0, 0);
      var left = Math.round((e - t) / 864e5);
      $('dl-sum').textContent = fmt(e) + '까지';
      $('dl-detail').textContent = k[0] + ' · ' + k[1] + ' ' + fmt(s) + '부터 ' + k[2] + '년';
      $('dl-left').textContent = left > 0 ? '오늘부터 ' + left + '일 남았습니다.' + (left <= 60 ? ' 기한이 가깝습니다. 서둘러 확인하세요.' : '') : left === 0 ? '오늘이 마지막 날입니다.' : '기한이 ' + (-left) + '일 지났습니다. 다른 방법이 있는지 상담으로 확인해 보세요.';
      $('dl-go').href = go('[기한 확인] ' + k[0] + '\n' + k[1] + ': ' + fmt(s) + '\n계산된 기한: ' + fmt(e) + '\n');
      if (!once) { once = true; track('deadline_calc', { type: sel.value }); }
    };
    sel.addEventListener('change', run); inp.addEventListener('input', run); inp.addEventListener('change', run); run();
  }

  /* 2. 수입 요건 자가진단 */
  var rq = $('rq-tool');
  if (rq) {
    var R = {
      food: ['식품·건강기능식품', ['식약처(지방식약청) 수입신고', '수입식품등 수입·판매업 영업등록', '해외제조업소 등록 (수입신고 7일 전까지)', '판매용이면 한글표시사항'], '원재료와 배합 비율, 제조 공정, 제품 사진과 라벨'],
      utensil: ['식품용 기구·용기·포장', ['식약처(지방식약청) 수입신고', '재질별 기준·규격 확인', '판매용이면 한글표시사항'], '재질 정보, 제품 사진, 용도'],
      liquor: ['주류', ['주류 수입업 면허 (국세청)', '식약처(지방식약청) 수입신고', '판매용이면 한글표시사항'], '원재료, 알코올 도수, 라벨'],
      meat: ['축산물 (육류·유가공품 등)', ['농림축산검역본부 검역', '식약처(지방식약청) 수입신고', '수출국 위생증명서'], '수출국 정부 발행 위생증명서, 제품 정보'],
      plant: ['식물·종자·신선 농산물', ['농림축산검역본부 식물검역', '품목에 따라 수입 금지·제한 여부 확인', '수출국 식물검역증명서'], '학명과 품목명, 수출국 검역증명서'],
      cosme: ['화장품', ['화장품책임판매업 등록 (식약처)', '수입 전 표준통관예정보고 (대한화장품협회)', '한글표시사항'], '전성분, 제품 사진과 라벨'],
      elec: ['전기용품·생활용품', ['KC 안전인증·안전확인·공급자적합성확인 대상 여부', '세관장 확인 대상이면 통관 때 요건 확인'], '제품 사양서, 인증서(있다면), 제품 사진'],
      kids: ['어린이제품 (13세 이하용)', ['어린이제품 KC 안전인증·안전확인·공급자적합성확인 대상 여부', 'KC 표시'], '사용 연령, 재질, 인증서(있다면)'],
      radio: ['무선·전자기기 (블루투스, 와이파이 등)', ['전파법 적합성평가 (국립전파연구원) 대상 여부', '인증 받은 모델인지 확인'], '모델명, 사양서, 인증서(있다면)'],
      chem: ['화학제품·생활화학제품', ['화학물질 등록·신고 등 화평법 확인', '생활화학제품이면 안전확인 대상 여부'], '성분과 함량(MSDS), 용도'],
      etc: ['그 밖의 물품', ['품목분류(HS코드)에 따라 요건이 정해집니다', '요건이 없는 품목도 많습니다'], '제품 사진, 재질, 용도']
    };
    var box = $('rq-chips'), out = $('rq-out'), first = true;
    Object.keys(R).forEach(function (k) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'rq-chip'; b.textContent = R[k][0]; b.dataset.k = k;
      b.setAttribute('aria-pressed', 'false'); box.appendChild(b);
    });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.rq-chip'); if (!b) return;
      [].forEach.call(box.children, function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      var r = R[b.dataset.k];
      $('rq-name').textContent = r[0];
      $('rq-list').innerHTML = r[1].map(function (x) { return '<li>' + x + '</li>'; }).join('');
      $('rq-prep').textContent = '준비하면 좋은 자료: ' + r[2];
      $('rq-go').href = go('[요건 확인] ' + r[0] + '\n품목명: \n제품 설명(재질·성분·용도): \n');
      out.hidden = false;
      if (first) { first = false; } track('requirement_check', { item: b.dataset.k });
    });
  }

  /* 공유 버튼 */
  [].forEach.call(document.querySelectorAll('[data-share]'), function (b) {
    b.addEventListener('click', function () {
      var u = location.href.split('?')[0].split('#')[0], t = document.title;
      track('share', { page: location.pathname });
      if (navigator.share) { navigator.share({ title: t, url: u }).catch(function () {}); return; }
      var done = function () { b.textContent = '링크가 복사되었습니다'; setTimeout(function () { b.textContent = '이 글 공유하기'; }, 2500); };
      if (navigator.clipboard) navigator.clipboard.writeText(u).then(done, function () { prompt('아래 링크를 복사하세요', u); });
      else prompt('아래 링크를 복사하세요', u);
    });
  });

  /* 3. 상담 버튼에 주제 채우기 */
  var topic = document.body.dataset.topic;
  if (topic) {
    [].forEach.call(document.querySelectorAll('a[href="index.html#contact"]'), function (a) {
      if (a.id === 'c-go' || a.id === 'dl-go' || a.id === 'rq-go') return;
      a.href = go('[' + topic + '] 문의드립니다.\n');
    });
  }
  /* 4. 질문·안내 글 검색 */
  var qs = document.getElementById('qs');
  if (qs) {
    var items = [].slice.call(document.querySelectorAll(qs.dataset.items));
    var out = document.getElementById('qs-out');
    var norm = function (x) { return x.toLowerCase().replace(/\s+/g, ''); };
    var idx = items.map(function (el) { return norm(el.textContent); });
    var groups = []; items.forEach(function (el) { var g = el.closest('section'); if (g && groups.indexOf(g) < 0) groups.push(g); });
    var t1, t2;
    var run = function () {
      var v = qs.value.trim(), words = v.split(/\s+/).filter(Boolean).map(norm), n = 0;
      items.forEach(function (el, i) {
        var hit = !words.length || words.every(function (w) { return idx[i].indexOf(w) > -1; });
        el.hidden = !hit; if (hit) n++;
        if (el.tagName === 'DETAILS') el.open = !!words.length && hit && n <= 3;
      });
      if (qs.dataset.hideGroups) groups.forEach(function (g) { g.hidden = !g.querySelector(qs.dataset.items + ':not([hidden])'); });
      if (!words.length) { out.textContent = ''; return; }
      if (n) out.textContent = n + '개를 찾았습니다.';
      else { out.textContent = '찾는 내용이 아직 없습니다. '; var a = document.createElement('a'); a.href = go(v); a.textContent = '이 질문 그대로 관세사에게 물어보기 →'; a.style.textDecoration = 'underline'; out.appendChild(a); }
      clearTimeout(t2); t2 = setTimeout(function () { if (typeof gtag === 'function') gtag('event', 'search', { search_term: v.slice(0, 80), results: n }); }, 1500);
    };
    qs.addEventListener('input', function () { clearTimeout(t1); t1 = setTimeout(run, 120); });
    var q0 = new URLSearchParams(location.search).get('s'); if (q0) { qs.value = q0; run(); }
  }

  /* 5. 수입 세금 계산기 */
  var tx = document.getElementById('tx');
  if (tx) {
    var num = function (id) { return Number(String(document.getElementById(id).value).replace(/[^0-9.]/g, '')) || 0; };
    var won = function (n) { return Math.floor(n).toLocaleString('ko-KR') + '원'; };
    var tt;
    var calc = function () {
      var g = num('tx-goods'), cif = g + num('tx-frt') + num('tx-ins'), r = num('tx-rate');
      if (!g) { document.getElementById('tx-sum').textContent = '-'; document.getElementById('tx-detail').textContent = '물품 가격을 넣어 주세요.'; return; }
      var duty = Math.floor(cif * r / 100), vat = Math.floor((cif + duty) / 10);
      document.getElementById('tx-sum').textContent = won(duty + vat);
      document.getElementById('tx-detail').textContent = '과세가격 ' + won(cif) + ' · 관세 ' + won(duty) + ' (' + r + '%) · 부가세 ' + won(vat);
      document.getElementById('tx-go').href = go('[수입 세금 계산] 과세가격 ' + won(cif) + ', 관세율 ' + r + '% 기준으로 계산했습니다. 품목 관세율 확인 부탁드립니다.\n품목: ');
      clearTimeout(tt); tt = setTimeout(function () { if (typeof gtag === 'function') gtag('event', 'tax_calc', { rate: r }); }, 1500);
    };
    ['tx-goods', 'tx-frt', 'tx-ins'].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener('input', function () { var v = el.value.replace(/[^0-9]/g, ''); el.value = v ? Number(v).toLocaleString('ko-KR') : ''; calc(); });
    });
    document.getElementById('tx-rate').addEventListener('input', calc);
    [].forEach.call(tx.querySelectorAll('.tx-pre button'), function (b) {
      b.addEventListener('click', function () { document.getElementById('tx-rate').value = b.dataset.r; calc(); });
    });
  }
})();
