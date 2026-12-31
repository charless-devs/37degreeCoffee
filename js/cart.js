/* ============================================================
   37 DEGREE COFFEE — Cart, checkout & localStorage
   ============================================================ */

const Cart = (() => {
  const KEY = 'cart37';
  let items = [];

  function load(){
    try {
      const raw = localStorage.getItem(KEY);
      items = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(items)) items = [];
      /* drop entries whose product no longer exists */
      items = items.filter(i => i && productById(i.id));
      /* migrate legacy lines (saved before sizes existed) */
      items.forEach(i => { if (!i.size || !SIZES.some(s => s.id === i.size)) i.size = SIZES[0].id; });
    } catch(e){ items = []; }
  }
  function save(){
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch(e){}
    render();
  }

  function count(){ return items.reduce((s, i) => s + i.qty, 0); }

  /* a cart line is a product + a cup size (c02|16) */
  function lineKey(i){ return i.id + '|' + i.size; }
  function findLine(key){
    if (typeof key === 'string' && key.indexOf('|') > -1) return items.find(i => lineKey(i) === key);
    return items.find(i => i.id === key);
  }

  function subtotal(){
    return items.reduce((s, i) => s + sizePrice(i.size) * i.qty, 0);
  }
  function shipping(){ const sub = subtotal(); return (sub > 60 || sub === 0) ? 0 : 6; }

  function totalText(){ return money(subtotal() + shipping()); }
  function subtotalText(){ return money(subtotal()); }

  function add(id, qty = 1, size){
    const p = productById(id);
    if (!p) return;
    const sz = (size && SIZES.some(s => s.id === size)) ? size : SIZES[0].id;
    const line = items.find(i => i.id === id && i.size === sz);
    if (line) line.qty = Math.min(20, line.qty + qty);
    else items.push({ id, qty, size: sz });
    save();
    bumpBadge();
    toast(`<b>${p.name}</b> &middot; ${sizeById(sz).label} added to your bag`);
  }

  function setQty(key, qty){
    const line = findLine(key);
    if (!line) return;
    line.qty = qty;
    if (line.qty <= 0) return remove(lineKey(line));
    save();
  }

  function remove(key){
    const line = findLine(key);
    const p = line ? productById(line.id) : null;
    const szLabel = line ? sizeById(line.size).label : '';
    items = items.filter(i => line !== i);
    save();
    if (p) toast(`<b>${p.name}</b>${szLabel ? ' &middot; ' + szLabel : ''} removed`);
  }

  function clear(){ items = []; save(); }

  function bumpBadge(){
    document.querySelectorAll('.cart-count').forEach(el => {
      el.classList.add('bump');
      setTimeout(() => el.classList.remove('bump'), 380);
    });
  }

  /* ---------- rendering ---------- */
  function render(){
    const n = count();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = n;
      el.style.display = n > 0 ? '' : 'none';
    });

    const host = document.getElementById('cartItems');
    if (!host) return;

    if (!items.length){
      host.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/>
          </svg>
          <h4>Your bag is empty</h4>
          <p>Every great ritual starts with a single pour.</p>
          <button class="btn btn-primary btn-sm" data-close-cart><span>Explore the menu</span></button>
        </div>`;
    } else {
      host.innerHTML = items.map(i => {
        const p = productById(i.id);
        if (!p) return '';
        const sz = sizeById(i.size);
        const key = lineKey(i);
        return `
        <div class="cart-item">
          <div class="thumb">${thumbHTML(p)}</div>
          <div class="ci-info">
            <h4>${p.name}</h4>
            <div class="ci-cat">${p.category}<i class="ci-size">${sz.label}</i></div>
            <div class="ci-price">${money(sz.price)} each</div>
            <div class="qty-ctrl">
              <button data-dec="${key}" aria-label="Decrease quantity">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14"/></svg>
              </button>
              <span>${i.qty}</span>
              <button data-inc="${key}" aria-label="Increase quantity">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>
              </button>
            </div>
          </div>
          <button class="ci-remove" data-del="${key}" aria-label="Remove ${p.name}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6"/></svg>
          </button>
        </div>`;
      }).join('');
    }

    const ship = shipping();
    document.querySelectorAll('[data-cart-subtotal]').forEach(el => el.textContent = subtotalText());
    document.querySelectorAll('[data-cart-shipping]').forEach(el => {
      el.textContent = (!items.length || ship === 0) ? 'Free' : money(ship);
    });
    document.querySelectorAll('[data-cart-total]').forEach(el => el.textContent = totalText());
    refreshIcons();
  }

  /* ---------- drawer ---------- */
  function open(){
    document.getElementById('cartDrawer')?.classList.add('open');
    document.getElementById('siteOverlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
    render();
  }
  function close(){
    document.getElementById('cartDrawer')?.classList.remove('open');
    if (!document.querySelector('.modal.open, .search-overlay.open')){
      document.getElementById('siteOverlay')?.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  /* ---------- checkout ---------- */
  function openCheckout(){
    if (!items.length){ toast('Your bag is empty — add something first'); return; }
    close();
    const modal = document.getElementById('checkoutModal');
    if (!modal) return;
    modal.querySelector('[data-co-view="form"]').style.display = '';
    modal.querySelector('[data-co-view="done"]').style.display = 'none';
    buildSummary();
    modal.classList.add('open');
    document.getElementById('siteOverlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function buildSummary(){
    const host = document.getElementById('coSummary');
    if (!host) return;
    const ship = shipping();
    const cups = items.map(i => {
      const p = productById(i.id);
      if (!p) return '';
      const sz = sizeById(i.size);
      const line = money(sz.price * i.qty);
      return `<div class="co-row"><b>${p.name} <i>${sz.label}</i> &times; ${i.qty}</b><span>${line}</span></div>`;
    }).join('');

    host.innerHTML = `
      <div class="co-cups">
        <span class="co-cups-h">Your cups <b>${count()}</b></span>
        ${cups}
      </div>
      <div class="co-row"><b>Subtotal</b><span>${subtotalText()}</span></div>
      <div class="co-row"><b>Shipping</b><span>${(ship === 0) ? 'Free' : money(ship)}</span></div>
      <div class="co-row total"><span>Total</span><b>${totalText()}</b></div>`;
  }

  function placeOrder(e){
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()){ form.reportValidity(); return; }
    const no = '37°-' + Math.floor(100000 + Math.random() * 900000);
    const modal = document.getElementById('checkoutModal');
    modal.querySelector('[data-order-no]').textContent = no;
    modal.querySelector('[data-co-view="form"]').style.display = 'none';
    modal.querySelector('[data-co-view="done"]').style.display = '';
    clear();
    form.reset();
    refreshIcons();
  }

  function closeCheckout(){
    document.getElementById('checkoutModal')?.classList.remove('open');
    if (!document.querySelector('.cart-drawer.open, .search-overlay.open')){
      document.getElementById('siteOverlay')?.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  /* ---------- wiring ---------- */
  function bind(){
    document.getElementById('cartOpen')?.addEventListener('click', open);
    document.getElementById('cartClose')?.addEventListener('click', close);

    const host = document.getElementById('cartItems');
    if (host){
      host.addEventListener('click', e => {
        const inc = e.target.closest('[data-inc]');
        const dec = e.target.closest('[data-dec]');
        const del = e.target.closest('[data-del]');
        const closeBtn = e.target.closest('[data-close-cart]');
        if (inc){ const l = findLine(inc.dataset.inc); if (l) setQty(lineKey(l), Math.min(20, l.qty + 1)); }
        if (dec){ const l = findLine(dec.dataset.dec); if (l) setQty(lineKey(l), l.qty - 1); }
        if (del){ remove(del.dataset.del); }
        if (closeBtn){ close(); }
      });
    }

    document.getElementById('checkoutOpen')?.addEventListener('click', openCheckout);
    document.getElementById('checkoutClose')?.addEventListener('click', closeCheckout);
    document.getElementById('checkoutForm')?.addEventListener('submit', placeOrder);
    document.getElementById('orderDoneClose')?.addEventListener('click', closeCheckout);

    document.getElementById('siteOverlay')?.addEventListener('click', () => {
      close();
      closeCheckout();
      document.getElementById('productModal')?.classList.remove('open');
      document.querySelector('.search-overlay')?.classList.remove('open');
      document.body.style.overflow = '';
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape'){
        close(); closeCheckout();
        document.getElementById('productModal')?.classList.remove('open');
        document.querySelector('.search-overlay')?.classList.remove('open');
        document.querySelector('.lightbox')?.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  load();
  return { add, remove, setQty, clear, open, close, render, bind, count, subtotal };
})();

/* ---------- toast ---------- */
function toast(html){
  let stack = document.querySelector('.toast-stack');
  if (!stack){
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    document.body.appendChild(stack);
  }
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 6L9 17l-5-5"/></svg><span>${html}</span>`;
  stack.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 460); }, 2800);
}
