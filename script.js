const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
$('#burger').onclick=()=>$('#links').classList.toggle('open');
$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.reveal').forEach(el=>io.observe(el));
// ---------- Working cart ----------
let cart={};
const money=n=>'$'+n.toFixed(2);
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); setTimeout(()=>t.classList.remove('on'),2200); }
function renderCart(){
  const items=Object.values(cart);
  $('#cartCount').textContent=items.reduce((a,i)=>a+i.qty,0);
  const box=$('#cartItems');
  if(!items.length){ box.innerHTML='<p style="color:var(--muted)">Your cart is empty. Add something delicious!</p>'; }
  else box.innerHTML=items.map(i=>`<div class="citem"><div><b>${i.name}</b><br><small style="color:var(--muted)">${money(i.price)} each</small></div><div class="qty"><button data-dec="${i.name}">−</button><b>${i.qty}</b><button data-inc="${i.name}">+</button></div><b>${money(i.price*i.qty)}</b></div>`).join('');
  $('#cartTotal').textContent=money(items.reduce((a,i)=>a+i.price*i.qty,0));
  box.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{cart[b.dataset.inc].qty++;renderCart()});
  box.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{const k=b.dataset.dec;cart[k].qty--;if(cart[k].qty<=0)delete cart[k];renderCart()});
}
$$('[data-add]').forEach(b=>b.onclick=()=>{ const name=b.dataset.add, price=+b.dataset.price; cart[name]=cart[name]||{name,price,qty:0}; cart[name].qty++; renderCart(); toast('Added to cart: '+name); });
function openCart(o){ $('#drawer').classList.toggle('open',o); $('#scrim').classList.toggle('on',o); }
$('#cartBtn').onclick=()=>openCart(true); $('#closeCart').onclick=()=>openCart(false); $('#scrim').onclick=()=>openCart(false);
$('#checkoutBtn').onclick=()=>{ if(!Object.keys(cart).length){ toast('Your cart is empty'); return; } cart={}; renderCart(); openCart(false); toast('🎉 Order placed! We will confirm shortly.'); };
renderCart();
// ---------- Booking form (front-end request with real validation + confirmation) ----------
$('#bookForm').addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target, name=f.name.value.trim(), date=f.date.value, time=f.time.value, guests=f.guests.value;
  if(!name||!date||!time){ toast('Please fill name, date and time'); return; }
  const today=new Date().toISOString().split('T')[0];
  if(date<today){ toast('Please choose a future date'); return; }
  const s=$('#bookSuccess');
  s.style.display='block';
  s.innerHTML=`✅ <b>Table request received!</b><br>Thank you, ${name}. Your table for ${guests} guest(s) on ${date} at ${time} has been noted. Our team will confirm your booking shortly.`;
  f.reset(); s.scrollIntoView({behavior:'smooth',block:'center'});
});
