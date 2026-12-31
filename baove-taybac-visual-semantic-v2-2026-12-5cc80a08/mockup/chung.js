/* Mọi chữ có sẵn trong HTML. JS chỉ gập, lọc, tính và kiểm form. Tắt JS vẫn đọc đủ. */
(function(){
var A=[].slice,$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return A.call((r||document).querySelectorAll(s))},hep=matchMedia('(max-width:760px)');
var m=$('.menu'),n=$('.hd nav');if(m)m.addEventListener('click',function(){m.setAttribute('aria-expanded',n.classList.toggle('mo'))});
/* Info tab: đóng sẵn, bấm mới sổ, mỗi lúc một ô */
$$('.it').forEach(function(t){var B=$$('.hang button',t);function dat(i){B.forEach(function(b,k){b.setAttribute('aria-expanded',k===i);document.getElementById(b.getAttribute('aria-controls')).hidden=k!==i})}
B.forEach(function(b,i){b.addEventListener('click',function(){dat(b.getAttribute('aria-expanded')==='true'?-1:i)})});dat(-1)});
/* Xem thêm */
$$('[data-rm]').forEach(function(d){var x=$('.rm-more',d),b=document.createElement('button');b.type='button';b.className='rm';function s(v){x.hidden=!v;b.textContent=v?'Thu gọn':d.dataset.rm;b.setAttribute('aria-expanded',v)}b.addEventListener('click',function(){s(x.hidden)});d.appendChild(b);s(false)});
/* Bộ chuyển dọc, ngang: luôn mở sẵn ô đầu. Riêng bộ chuyển ngang (quy trình) đóng hết trên điện thoại */
$$('.vs').forEach(function(v){var I=$$('.vs-i',v);function mo(k){I.forEach(function(x,j){$('button',x).setAttribute('aria-expanded',j===k);$('.vs-p',x).hidden=j!==k})}
I.forEach(function(x,j){var b=$('button',x);b.addEventListener('click',function(){mo(hep.matches&&b.getAttribute('aria-expanded')==='true'?-1:j)});b.addEventListener('keydown',function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();$('button',I[(j+d+I.length)%I.length]).focus()})});mo(hep.matches&&v.classList.contains('ht')?-1:0);hep.addEventListener('change',function(){mo(hep.matches&&v.classList.contains('ht')?-1:0)})});
/* Lọc thẻ dịch vụ */
$$('.chips').forEach(function(c){var L=$$('[data-nhom]',document.getElementById(c.dataset.cho));c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',c).forEach(function(x){x.setAttribute('aria-pressed',x===b)});L.forEach(function(l){l.hidden=b.dataset.v!=='all'&&l.dataset.nhom!==b.dataset.v})})});
/* Ước tính theo bảng giá trên trang, triệu đồng mỗi vị trí mỗi tháng */
var G={Standard:{8:[8,9],12:[11,12],16:[15,17],24:[21,23]},Premium:{8:[10,12],12:[14,16],16:[19,22],24:[26,30]},Pro:{8:[13,16],12:[17,21],16:[24,29],24:[34,42]}},M=$('.may'),uoc='';
if(M){var q=$('[name=sl]',M);function tinh(){var g=$('[name=goi]',M).value,c=$('[name=ca]',M).value,s=Math.max(1,Math.min(50,parseInt(q.value,10)||1)),r=G[g][c],lo=r[0]*s,hi=r[1]*s;$('#kq-tien').textContent=lo+' tới '+hi+' triệu đồng/tháng';$('#kq-gio').textContent=(c*30*s).toLocaleString('vi-VN')+' giờ trực mỗi tháng cho '+s+' vị trí'+'.';uoc='Gói '+g+', ca '+c+' giờ/ngày, '+s+' vị trí. Ước tính '+lo+' tới '+hi+' triệu đồng/tháng, chưa VAT.'}
M.addEventListener('input',tinh);M.addEventListener('change',tinh);$$('.dem button',M).forEach(function(b){b.addEventListener('click',function(){q.value=Math.max(1,Math.min(50,(parseInt(q.value,10)||1)+ +b.dataset.d));tinh()})});tinh();
$('#dua').addEventListener('click',function(){var t=$('#f-mo');t.value=uoc;$('#bao-gia').scrollIntoView();$('#f-sdt').focus({preventScroll:true})})}
/* Thẻ dịch vụ: chọn loại mục tiêu trong form */
$$('[data-dv]').forEach(function(a){a.addEventListener('click',function(){var s=$('#f-loai');if(s)s.value=a.dataset.dv})});
/* Form: chỉ bắt buộc số điện thoại. Bản vẽ không gửi đi đâu */
var F=$('.f');if(F){F.noValidate=true;F.addEventListener('submit',function(e){e.preventDefault();var i=$('#f-sdt'),so=i.value.replace(/[\s.\-]/g,''),l=!so?'Nhập số điện thoại để nhân viên gọi lại':!/^(\+84|0)\d{9}$/.test(so)?'Số điện thoại gồm 10 chữ số, ví dụ 0931 638 768':'';i.setAttribute('aria-invalid',!!l);$('#f-sdt-loi').textContent=l;$('.xong').hidden=!!l;if(l)i.focus()})}
/* Thanh đáy chỉ hiện khi nút ở màn đầu đã cuộn khỏi khung */
var h=$('.hero .cta'),b=$('.bar');if(h&&b&&'IntersectionObserver' in window){b.classList.add('nup');new IntersectionObserver(function(e){b.classList.toggle('nup',e[0].isIntersecting)}).observe(h)}
/* Tooltip: giữ trong khung, Esc để tắt */
function kep(){$$('.tt>span').forEach(function(s){s.style.setProperty('--dx','0px');var r=s.getBoundingClientRect(),W=document.documentElement.clientWidth;s.style.setProperty('--dx',(r.left<12?12-r.left:r.right>W-12?W-12-r.right:0)+'px')})}kep();addEventListener('load',kep);addEventListener('resize',kep);
document.addEventListener('keydown',function(e){if(e.key==='Escape')$$('.tt').forEach(function(t){t.classList.add('dong')})});$$('.tt').forEach(function(t){['mouseenter','focusin'].forEach(function(n){t.addEventListener(n,function(){t.classList.remove('dong')})})});
})();
