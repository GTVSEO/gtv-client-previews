/* Tương tác của bản vẽ. Mọi chữ có sẵn trong HTML, script này chỉ đóng, mở, lọc và tính. Tắt JavaScript thì mọi phần đều hiện. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var tien = function (n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ'; };
  var dt = function () { return innerWidth <= 860; };
  // menu điện thoại
  var mn = $('.mn'); if (mn) mn.onclick = function () { var m = $('.hd').classList.toggle('mo'); mn.setAttribute('aria-expanded', m); };
  // info tab: đóng sẵn, bấm mới mở, mỗi lần mở một ô
  $$('.it').forEach(function (k) {
    var b = $$('[data-vs-infotab]', k); b.forEach(function (n) { var p = document.getElementById(n.getAttribute('aria-controls')); p.hidden = true;
      n.onclick = function () { var mo = p.hidden; b.forEach(function (x) { document.getElementById(x.getAttribute('aria-controls')).hidden = true; x.setAttribute('aria-expanded', false); }); p.hidden = !mo; n.setAttribute('aria-expanded', mo); }; });
  });
  // read more và xem thêm
  $$('[data-vs-readmore]').forEach(function (n) { var p = document.getElementById(n.getAttribute('aria-controls')), dong = n.textContent, mo = n.dataset.mo || 'Thu gọn'; p.hidden = true; n.hidden = false;
    n.onclick = function () { p.hidden = !p.hidden; n.setAttribute('aria-expanded', !p.hidden); n.textContent = p.hidden ? dong : mo; }; });
  // tab ngang sản phẩm
  $$('[role=tablist]').forEach(function (l) { var b = $$('[role=tab]', l); function chon(i, f) { b.forEach(function (x, j) { x.setAttribute('aria-selected', i === j); x.tabIndex = i === j ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = i !== j; }); if (f) b[i].focus(); }
    b.forEach(function (x, i) { x.onclick = function () { chon(i); }; x.onkeydown = function (e) { if (e.key === 'ArrowRight') chon((i + 1) % b.length, 1); if (e.key === 'ArrowLeft') chon((i - 1 + b.length) % b.length, 1); }; }); chon(0); });
  // switcher dọc
  $$('.vs').forEach(function (k) { var b = $$('.n', k); function chon(i) { b.forEach(function (x, j) { x.setAttribute('aria-expanded', i === j); document.getElementById(x.getAttribute('aria-controls')).hidden = i !== j; }); }
    b.forEach(function (x, i) { x.onclick = function () { chon(i); }; x.onkeydown = function (e) { var d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (d) { e.preventDefault(); b[(i + d + b.length) % b.length].focus(); } }; }); chon(0); });
  // tooltip
  $$('.tt').forEach(function (t) { var b = $('button', t); b.onclick = function (e) { e.stopPropagation(); var m = !t.classList.contains('mo'); dongTt(); t.classList.toggle('mo', m); b.setAttribute('aria-expanded', m); }; });
  function dongTt() { $$('.tt.mo').forEach(function (t) { t.classList.remove('mo'); $('button', t).setAttribute('aria-expanded', false); }); }
  document.addEventListener('click', dongTt); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { dongTt(); var h = $('.mg[open]'); if (h) h.open = false; } });
  document.addEventListener('click', function (e) { var h = $('.mg[open]'); if (h && !h.contains(e.target)) h.open = false; });
  // danh sách báo giá: bấm thẻ hàng thì tên hàng vào thẳng ô "Cần báo giá"
  var ds = [], o = $('#f-can'); function ve() { $$('.gio b').forEach(function (x) { x.textContent = ds.length; }); if (o) o.value = ds.join('\n'); }
  $$('[data-them]').forEach(function (b) { var chu = b.textContent; b.onclick = function () { var i = ds.indexOf(b.dataset.them); if (i < 0) { ds.push(b.dataset.them); b.classList.add('co'); b.textContent = 'Đã thêm, bấm để bỏ'; } else { ds.splice(i, 1); b.classList.remove('co'); b.textContent = chu; } ve(); }; });
  // chọn lớp
  var cl = $('.lop .chon'); if (cl) $$('button', cl).forEach(function (b, i) { b.onclick = function () { $$('button', cl).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $$('.lop tbody tr').forEach(function (r, j) { r.classList.toggle('chon1', i === j); }); }; });
  // lọc danh mục
  var lk = $('.loc'); if (lk) {
    var the = $$('#luoi>li'), het = false, xt = $('#xt'), bt = $('.bt'); if (bt) bt.onclick = function () { bt.setAttribute('aria-expanded', lk.classList.toggle('mo')); };
    var goc = the.slice(), v = function (n) { return $('[name=' + n + ']', lk).value; };
    var loc = function () { var g = v('gia').split('-').map(Number), n = 0, co = v('loai') || v('cl') || v('cao') || v('hinh') || v('gia');
      the.forEach(function (x) { var d = x.dataset, p = +d.gia, ok = (!v('loai') || d.loai === v('loai')) && (!v('cl') || d.cl === v('cl')) && (!v('hinh') || d.hinh === v('hinh')) && (!v('cao') || (' ' + d.cao + ' ').indexOf(' ' + v('cao') + ' ') >= 0) && (!v('gia') || (v('gia') === 'hoi' ? !p : p >= g[0] && p <= g[1])); if (ok) n++; x.hidden = !ok || (!co && !het && n > 12); });
      $('output', lk).textContent = n + ' mẫu'; $('.rong').hidden = n > 0; xt.hidden = !!co || het; };
    $$('select', lk).forEach(function (s) { s.onchange = function () { if (s.name === 'xep') { var k = s.value, u = $('#luoi'); the = k ? the.slice().sort(function (a, b) { a = +a.dataset.gia || 9e9; b = +b.dataset.gia || 9e9; return k === 'tang' ? a - b : (b === 9e9 ? -1 : a === 9e9 ? 1 : b - a); }) : goc.slice(); the.forEach(function (x) { u.appendChild(x); }); } loc(); }; });
    $('.xoa', lk).onclick = function () { $$('select', lk).forEach(function (s) { s.value = ''; }); the = goc.slice(); the.forEach(function (x) { $('#luoi').appendChild(x); }); loc(); };
    $('button', xt).onclick = function () { het = true; loc(); }; loc(); $$('[data-loc]').forEach(function (a) { a.onclick = function () { var t = a.dataset.loc.split('='); $$('select', lk).forEach(function (s) { s.value = ''; }); $('[name=' + t[0] + ']', lk).value = t[1]; loc(); }; });
  }
  // ghép ghế với bàn
  var gh = $('#ghe'); if (gh) { gh.onchange = function () { var h = +gh.value; $('#ban').textContent = 'Bàn cao từ ' + (h + 22) + ' đến ' + (h + 27) + ' cm'; $$('[data-ghe]').forEach(function (x) { x.hidden = +x.dataset.ghe !== h; }); }; gh.onchange(); }
  // số bàn, số ghế một lớp
  var ml = $('#lop'); if (ml) { var tinh = function () { var q = ml.value.split('-').map(Number), n = Math.max(1, Math.min(60, Math.round(+$('#solop').value) || 1)), b = +$('#mauban').value, g = +$('#maughe').value; $('#kq-sl').textContent = q[0] * n + ' ghế và ' + q[1] * n + ' bàn'; $('#kq-tien').textContent = 'Tạm tính ' + tien(q[0] * n * g + q[1] * n * b) + ' theo giá niêm yết ngày 31/12/2026, chưa gồm VAT và phí giao hàng.'; }; ['lop', 'solop', 'mauban', 'maughe'].forEach(function (i) { var x = $('#' + i); x.onchange = tinh; x.oninput = tinh; }); tinh(); }
  // thử sân trường
  var sv = $('#v-san'); if (sv) { var veSan = function () { var D = Math.max(3, Math.min(40, parseFloat($('#sd').value.replace(',', '.')) || 10)), R = Math.max(3, Math.min(40, parseFloat($('#sr').value.replace(',', '.')) || 8)), m = $('#sm').value.split('x').map(Number); if (D < R) { var t = D; D = R; R = t; }
    var k = Math.min(560 / D, 330 / R), w = D * k, h = R * k, x = (640 - w) / 2, y = (400 - h) / 2, a = m[0] * k, c = m[1] * k, vua = m[0] <= D && m[1] <= R, s = function (n) { return (Math.round(n * 10) / 10).toString().replace('.', ','); };
    $('#v-san').setAttribute('x', x); $('#v-san').setAttribute('y', y); $('#v-san').setAttribute('width', w); $('#v-san').setAttribute('height', h);
    var b = $('#v-bo'); b.setAttribute('x', x + (w - a) / 2); b.setAttribute('y', y + (h - c) / 2); b.setAttribute('width', a); b.setAttribute('height', c); b.setAttribute('fill', vua ? '#d71010' : '#8a8f99');
    $('#v-d').textContent = 'Sân dài ' + s(D) + ' m'; $('#v-d').setAttribute('y', y - 10); $('#v-r').textContent = 'Rộng ' + s(R) + ' m'; $('#v-r').setAttribute('x', x + 10); $('#v-r').setAttribute('y', y + h - 12); $('#v-t').textContent = s(m[0]) + ' x ' + s(m[1]) + ' m'; $('#v-t').setAttribute('y', y + (h + c) / 2 + (dt() ? 32 : 22));
    $('#kq-san').textContent = vua ? 'Đặt vừa, còn ' + s((D - m[0]) / 2) + ' m hai đầu và ' + s((R - m[1]) / 2) + ' m hai bên' : 'Sân này không đủ chỗ cho mẫu đang chọn'; }; ['sd', 'sr', 'sm'].forEach(function (i) { $('#' + i).oninput = veSan; $('#' + i).onchange = veSan; }); veSan(); }
  // ảnh sản phẩm
  $$('.nho button').forEach(function (b) { b.onclick = function () { $$('.nho button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); var i = $('.anh .to img'); i.src = b.dataset.src; i.alt = b.dataset.alt; }; });
  // form: chỉ kiểm ô nhập, bản vẽ không gửi đi đâu
  var f = $('.f'); if (f) f.onsubmit = function (e) { e.preventDefault(); var t = $('#f-dt'), l = $('.loi', f), ok = /^0\d{9}$/.test(t.value.replace(/[ .]/g, '')); l.textContent = ok ? '' : 'Số điện thoại cần đủ 10 số, bắt đầu bằng số 0.'; t.setAttribute('aria-invalid', !ok); if (!ok) return t.focus(); $('.xong', f).hidden = false; };
  /* Nút chính của trang đang hiện thì ẩn thanh đáy, tránh hai nút trùng việc và che chữ ở màn đầu. */
  var br = $('.bar'), ct = $('.cta'); if (br && ct && window.IntersectionObserver) new IntersectionObserver(function (x) { br.classList.toggle('an', x[0].isIntersecting); }).observe(ct);
})();
