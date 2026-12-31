(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
/* Menu và tìm kiếm */
var m=$('.menu'),n=$('.hd nav');if(m)m.addEventListener('click',function(){m.setAttribute('aria-expanded',n.classList.toggle('mo'))});
var tb=$('.tk'),tp=$('.tim');if(tb){tp.hidden=true;tb.addEventListener('click',function(){tp.hidden=!tp.hidden;tb.setAttribute('aria-expanded',!tp.hidden);if(!tp.hidden)$('input',tp).focus()})}
/* Info-tab: chữ có sẵn trong HTML, JS chỉ gập lại. Mặc định đóng, bấm mới sổ, mỗi lúc mở một tab */
$$('.it').forEach(function(t){var bs=$$('.hang button',t);function dat(i){bs.forEach(function(b,k){var mo=k===i;b.setAttribute('aria-expanded',mo);document.getElementById(b.getAttribute('aria-controls')).hidden=!mo})}
bs.forEach(function(b,i){b.addEventListener('click',function(){dat(b.getAttribute('aria-expanded')==='true'?-1:i)})});dat(-1);$('.hang',t).hidden=false});
/* Read more: đoạn đầu luôn hiện trọn, nút mở phần còn lại */
$$('[data-rm]').forEach(function(d){var x=$('.rm-more',d),b=document.createElement('button');b.type='button';b.className='rm';function s(v){x.hidden=!v;b.textContent=v?'Show less':(d.dataset.rm||'Read more');b.setAttribute('aria-expanded',v)}b.addEventListener('click',function(){s(x.hidden)});d.appendChild(b);s(false)});
/* Rút gọn danh sách trên mobile: mục dư có class .du, CSS chỉ ẩn dưới 760px, HTML vẫn đủ chữ */
function gan(L){var n=+L.dataset.gon,k=0;[].forEach.call(L.children,function(x){if(!x.hidden){x.classList.toggle('du',k>=n);k++}});L._nut.hidden=k<=n}
$$('[data-gon]').forEach(function(L){var b=document.createElement('button');b.type='button';b.className='rm gon-nut';b.textContent=L.dataset.mo;b.setAttribute('aria-expanded',false);L._nut=b;L.classList.add('gon-ds');L.after(b);b.addEventListener('click',function(){var m=L.classList.toggle('het');b.textContent=m?'Show less':L.dataset.mo;b.setAttribute('aria-expanded',m)});gan(L)});
/* Footer: HTML mở sẵn, mobile gập lại */
if(matchMedia('(max-width:760px)').matches)$$('.ft details,details.lo').forEach(function(d){d.open=false});
/* Bảng giá sống của trang, USD trên 100 g, đọc ngày 30/12/2026 */
var GIA={"Tape-in":[[31,41],[50,84],[93,108]],"Clip-in":[[25,41],[46.8,84],[91,108]],"Keratin":[[30,40],[48.8,82],[91.5,105]],"Weft":[[27.4,42.8],[46.8,110],[91,132]]};
var u=function(v){return '$'+(v%1?v.toFixed(2):v)},tien=function(v){return '$'+Math.round(v).toLocaleString('en-US')};
/* Lọc và sắp xếp */
var L=$('#luoi-sp');if(L){var ls=$$('li.mon',L),f=$('.loc'),dem=$('.dem b'),rong=$('.rong');
function loc(){var v={};$$('select',f).forEach(function(s){v[s.name]=s.value});var c=0,len=v.len===''?null:+v.len;
ls.forEach(function(l){var ok=(!v.method||l.dataset.method===v.method)&&(!v.tex||l.dataset.tex===v.tex)&&(!v.drawn||l.dataset.drawn.indexOf(v.drawn)>-1);l.hidden=!ok;if(ok)c++;var g=GIA[l.dataset.gia],r=len===null?[g[0][0],g[2][1]]:g[len];l._g=r[0];$('.gia',l).innerHTML=len===null?'From '+u(r[0])+' <small>per 100 g</small>':u(r[0])+' to '+u(r[1])+' <small>per 100 g</small>'});
ls.slice().sort(function(a,b){return v.sort==='name'?$('h3',a).textContent.localeCompare($('h3',b).textContent):v.sort==='price'?a._g-b._g:ls.indexOf(a)-ls.indexOf(b)}).forEach(function(x){L.appendChild(x)});dem.textContent=c;rong.hidden=c>0;gan(L)}
f.addEventListener('change',loc);$('#xoa-loc').addEventListener('click',function(){$$('select',f).forEach(function(s){s.selectedIndex=0});loc()});loc();
var chon=[];L.addEventListener('click',function(e){var b=e.target.closest('.them');if(!b)return;var t=b.dataset.ten,i=chon.indexOf(t);i<0?chon.push(t):chon.splice(i,1);b.classList.toggle('da',i<0);b.setAttribute('aria-pressed',i<0);b.textContent=i<0?'Added to quote':'Add to quote';ghi()});}
/* Tính đơn */
var K=[.2,.5,1,2,3,5,10,20,30,50],M=$('.may'),uoc='';
if(M){var sl=$('input[type=range]',M),o=$('output',M);sl.max=K.length-1;
function tinh(){var kg=K[+sl.value],me=$('[name=e-method]',M).value,le=+$('[name=e-len]',M).value,g=GIA[me][le],t=kg<2?['Starter','standard price',2,'Growth, up to 5% off']:kg<5?['Growth','up to 5% off',5,'Distributor, up to 10% off']:kg<20?['Distributor','up to 10% off',20,'OEM and bulk, quoted factory rate']:['OEM and bulk','quoted factory rate'];
o.textContent=kg<1?kg*1000+' g':kg+' kg';sl.setAttribute('aria-valuetext',o.textContent);$('.tru',M).disabled=+sl.value===0;$('.cong',M).disabled=+sl.value===K.length-1;
$('#kq-tien').textContent=tien(g[0]*kg*10)+' to '+tien(g[1]*kg*10);$('#kq-gia').textContent=u(g[0])+' to '+u(g[1])+' per 100 g, before tier discount';var gi=kg<2?0:kg<5?.05:kg<20?.1:0;$('#kq-bac').textContent=t[0]+' tier, '+t[1]+(gi?': about '+tien(g[0]*kg*10*(1-gi))+' to '+tien(g[1]*kg*10*(1-gi)):'')+'.';$('#kq-con').textContent=t[2]?'Add '+(+(t[2]-kg).toFixed(1))+' kg to reach '+t[3]+'.':'Send your specs for a written quote.';
uoc=o.textContent+' of '+me.toLowerCase()+' extensions, '+$('[name=e-len]',M).selectedOptions[0].textContent;}
M.addEventListener('input',tinh);$('.tru',M).addEventListener('click',function(){sl.value=+sl.value-1;tinh()});$('.cong',M).addEventListener('click',function(){sl.value=+sl.value+1;tinh()});tinh();
$('#dua-form').addEventListener('click',function(){co=true;ghi();$('#quote').scrollIntoView();$('#f-spec').focus({preventScroll:true})});}
var co=false;function ghi(){var a=$('#f-spec');if(!a)return;var d=[];if(co&&uoc)d.push('Estimate: '+uoc);if(typeof chon!=='undefined'&&chon&&chon.length)d.push('Products: '+chon.join(', '));a.value=d.join('\n');var s=$('.bar .so-chon');if(s)s.textContent=(chon&&chon.length)?' ('+chon.length+')':''}
/* Form: kiểm thật, bản vẽ không gửi đi */
var F=$('.f');if(F){F.noValidate=true;F.addEventListener('submit',function(e){e.preventDefault();var dau=null;$$('[required]',F).forEach(function(i){var loi=i.validity.valueMissing?i.dataset.thieu:i.validity.typeMismatch?'Enter an email like name@company.com':'';i.setAttribute('aria-invalid',!!loi);var s=document.getElementById(i.id+'-loi');s.textContent=loi;if(loi&&!dau)dau=i});if(dau){dau.focus();$('.xong').hidden=true}else $('.xong').hidden=false})}
/* Cookie: bản vẽ chỉ hiện khi có ?cookie=1; site thật hiện ở lượt vào đầu */
var ck=$('.ck');if(ck&&/[?&]cookie=1/.test(location.search)){var br=$('.bar');ck.hidden=false;if(br)br.style.visibility='hidden';$$('button',ck).forEach(function(b){b.addEventListener('click',function(){ck.hidden=true;if(br)br.style.visibility=''})})}
/* Nút phụ điền sẵn loại yêu cầu vào form */
$$('[data-dien]').forEach(function(a){a.addEventListener('click',function(){var t=$('#f-spec');if(t&&!t.value)t.value=a.dataset.dien})});
/* Thanh đáy chỉ hiện khi nút ở hero đã cuộn khỏi khung */
var hc=$('.hero .cta'),tb2=$('.bar');if(hc&&tb2&&'IntersectionObserver' in window)new IntersectionObserver(function(e){tb2.classList.toggle('nup',e[0].isIntersecting)}).observe(hc);
/* Bóng mờ báo hàng tab còn vuốt được */
$$('.it .hang').forEach(function(h){function m(){h.classList.toggle('con',h.scrollLeft+h.clientWidth<h.scrollWidth-4)}h.addEventListener('scroll',m,{passive:true});addEventListener('resize',m);m()});
})();
/* v3: bộ chuyển dọc và ngang. Tắt JS thì mọi phần đều hiện */
(function(){var A=[].slice,hep=matchMedia('(max-width:760px)'),chuot=matchMedia('(hover:hover) and (pointer:fine)');
A.call(document.querySelectorAll('.vs,.ht')).forEach(function(v){var I=A.call(v.querySelectorAll('.vs-i')),cho;function mo(k){I.forEach(function(x,j){x.querySelector('button').setAttribute('aria-expanded',j===k);x.querySelector('.vs-p').hidden=j!==k})}
I.forEach(function(x,j){var b=x.querySelector('h3 button');b.addEventListener('click',function(){mo(hep.matches&&b.getAttribute('aria-expanded')==='true'?-1:j)});if(chuot.matches){b.addEventListener('mouseenter',function(){if(!hep.matches)cho=setTimeout(function(){mo(j)},160)});b.addEventListener('mouseleave',function(){clearTimeout(cho)})}
b.addEventListener('keydown',function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();I[(j+d+I.length)%I.length].querySelector('button').focus()})});mo(0)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')A.call(document.querySelectorAll('.tt')).forEach(function(t){t.classList.add('dong')})});
A.call(document.querySelectorAll('.tt')).forEach(function(t){['mouseenter','focusin'].forEach(function(n){t.addEventListener(n,function(){t.classList.remove('dong')})})})})();
/* Tooltip không vượt mép màn hình */
(()=>{const kep=()=>document.querySelectorAll('.tt>span').forEach(s=>{s.style.setProperty('--dx','0px');const r=s.getBoundingClientRect(),W=document.documentElement.clientWidth;const d=r.left<12?12-r.left:r.right>W-12?W-12-r.right:0;s.style.setProperty('--dx',d+'px')});kep();addEventListener('load',kep);addEventListener('resize',kep);document.fonts&&document.fonts.ready.then(kep)})();
