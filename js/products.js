/* ============================================================
   37 DEGREE COFFEE — Product catalog
   ------------------------------------------------------------
   Every product is matched to its real photo in assets/images/.
   Products without a photo yet show an elegant 37° placeholder
   tile (no stock/AI imagery is ever used).

   PRICES: every drink is sold in three cup sizes — the size
   list and prices live in the SIZES constant below
   (12oz ₱37 · 16oz ₱47 · 22oz ₱57).
   Change a number there and it updates everywhere automatically
   (cards, cart, search, product modal, checkout).
   ============================================================ */

const PRODUCTS = [
  /* ---------------- COFFEE ---------------- */
  {
    id: 'c01', name: 'Iced Latte', category: 'Coffee', featured: true,
    tag: 'House Favorite', image: 'assets/images/Iced Latte.png',
    short: 'Double espresso folded slowly over cold milk and ice.',
    desc: 'Our classic iced latte — a double shot of house espresso poured slowly over cold fresh milk and crystal ice. Smooth, balanced and lightly sweet, with the 37° signature cocoa finish.',
    features: ['Double house espresso shot', 'Cold fresh milk over crystal ice', 'Signature 37° finish']
  },
  {
    id: 'c02', name: 'Caramel Macchiato', category: 'Coffee', featured: true,
    tag: 'Best Seller', image: 'assets/images/Caramel Macchiato.png',
    short: 'Vanilla, cold milk, espresso and a slow caramel drizzle.',
    desc: 'Cold milk and vanilla meet a bold espresso pour, finished with a slow drizzle of golden caramel. Layered, creamy and just sweet enough — our most ordered coffee.',
    features: ['House caramel drizzle', 'Bold espresso pour', 'Layered over cold milk and ice']
  },
  {
    id: 'c03', name: 'Mocha Latte', category: 'Coffee',
    image: 'assets/images/Mocha Latte.png',
    short: 'Rich chocolate, espresso and silky milk in one cup.',
    desc: 'Dark chocolate melted into fresh espresso and finished with silky milk. Deep, comforting and dessert-worthy without ever being cloying.',
    features: ['Rich dark chocolate base', 'Fresh espresso, pulled to order', 'Silky milk finish']
  },
  {
    id: 'c04', name: 'Spanish Latte', category: 'Coffee', featured: true,
    image: 'assets/images/Spanish Latte.png',
    short: 'Sweetened condensed milk, espresso and ice — dangerously smooth.',
    desc: 'Espresso meets sweetened condensed milk over ice for a rich, velvety sweetness that never overwhelms. A Filipino café classic, perfected at 37°.',
    features: ['Sweetened condensed milk base', 'Bold espresso over ice', 'Rich and velvety texture']
  },
  {
    id: 'c05', name: 'Iced Americano', category: 'Coffee',
    image: 'assets/images/Iced Americano.png',
    short: 'Bold espresso, cold water, nothing to hide behind.',
    desc: 'Double espresso lengthened with cold water and poured over ice. Clean, bold and refreshing — the purest expression of our house roast.',
    features: ['Double house espresso', 'Cold filtered water over ice', 'Clean, bold finish']
  },
  {
    id: 'c06', name: 'Dirty Matcha', category: 'Coffee',
    tag: 'Unique', image: 'assets/images/Dirty Matcha.png',
    short: 'Ceremonial matcha topped with a shot of espresso.',
    desc: 'Stone-ground matcha whisked with cold milk, then “dirtied” with a shot of house espresso. Grassy sweetness meets roasted depth in one striking cup.',
    features: ['Stone-ground matcha', 'Double espresso shot on top', 'Whisked with cold milk']
  },
  {
    id: 'c07', name: 'Berry Dirty', category: 'Coffee',
    image: 'assets/images/Berry Dirty.png',
    short: 'Mixed berries, milk and a bold espresso finish.',
    desc: 'Sweet-tart mixed berry purée layered under cold milk and crowned with a shot of espresso. Fruity, creamy and unexpectedly addictive.',
    features: ['Real mixed berry purée', 'Cold fresh milk', 'House espresso finish']
  },
  {
    id: 'c08', name: 'Dirty Ube', category: 'Coffee',
    image: 'assets/images/Dirty Ube.png',
    short: 'Purple yam cream meets a shot of dark espresso.',
    desc: 'Creamy ube (purple yam) shaken with milk and ice, then dirtied with bold espresso. Nutty, vanilla-like sweetness against roasted coffee depth.',
    features: ['House ube purée', 'Bold espresso shot', 'Shaken over ice']
  },
  {
    id: 'c09', name: 'Rock Salt Latte', category: 'Coffee',
    tag: 'Signature', image: 'assets/images/Rocksalt Latte.png',
    short: 'Silky latte with a whisper of rock salt cream.',
    desc: 'A smooth latte crowned with lightly salted cream — the savory edge sharpens the sweetness and keeps you coming back to the last sip.',
    features: ['Lightly salted cream top', 'Smooth milk latte base', 'Available hot or iced']
  },

  /* ---------------- NON-COFFEE ---------------- */
  {
    id: 'n01', name: 'Strawberries', category: 'Non-Coffee', featured: true,
    tag: 'Best Seller', image: 'assets/images/Strawberries (Non-Coffee).png',
    short: 'Fresh strawberry cream over ice, pure and pink.',
    desc: 'Real strawberries blended into cold cream and poured over ice. Bright, naturally sweet and refreshing — the pink cup everyone photographs first.',
    features: ['Real strawberry purée', 'Cold cream base', 'Shaken over ice']
  },
  {
    id: 'n02', name: 'Gummy Worms', category: 'Non-Coffee',
    tag: 'Fun Pick', image: 'assets/images/Gummy Worms (Non-Coffee).png',
    short: 'A playful candy drink the kids (and adults) ask for.',
    desc: 'A fun, colorful candy-inspired drink topped with gummy worms. Sweet, chewy and made for sharing — the most playful cup on the menu.',
    features: ['Candy-sweet house blend', 'Topped with gummy worms', 'A fun, shareable treat']
  },
  {
    id: 'n03', name: 'Matcha Latte', category: 'Non-Coffee', featured: true,
    image: 'assets/images/Matcha Latte (Non-Coffee).png',
    short: 'Stone-ground matcha whisked with cold milk.',
    desc: 'Premium stone-ground matcha whisked smooth with cold fresh milk. Grassy, creamy and gently energizing — a clean alternative to coffee.',
    features: ['Premium stone-ground matcha', 'Whisked with cold milk', 'Naturally sweet, no coffee']
  },
  {
    id: 'n04', name: 'Ube Latte', category: 'Non-Coffee',
    image: 'assets/images/UBE LATTE.png',
    short: 'Purple yam, milk and ice — nutty and naturally sweet.',
    desc: 'Creamy ube purée shaken with cold milk and ice for a naturally sweet, vanilla-nutty latte with its signature violet hue.',
    features: ['House ube purée', 'Cold fresh milk', 'Naturally sweet and nutty']
  },
  {
    id: 'n05', name: 'Blueberry Lychee', category: 'Non-Coffee',
    image: 'assets/images/noncoffee blueberry lyc.png',
    short: 'Juicy lychee and blueberry over iced tea.',
    desc: 'Fragrant lychee and ripe blueberry steeped into a light iced tea. Floral, fruity and endlessly sippable on a warm afternoon.',
    features: ['Real lychee and blueberry', 'Lightly brewed iced tea', 'Served over ice']
  },
  {
    id: 'n06', name: 'Matcha de Leche', category: 'Non-Coffee',
    image: 'assets/images/noncoffee matcha de lec.png',
    short: 'Matcha meets creamy milk in a richer, sweeter pour.',
    desc: 'Our matcha latte made richer — whisked with sweet milk for a creamier, more indulgent cup that still keeps the grassy matcha character.',
    features: ['Premium matcha', 'Sweet cream milk base', 'Richer, dessert-style latte']
  },
  {
    id: 'n07', name: 'Lychee Quench', category: 'Non-Coffee',
    image: 'assets/images/noncoffee lychee quench.png',
    short: 'Cold, floral lychee refresher with real fruit.',
    desc: 'Whole lychee fruit in a chilled, lightly sweetened refresher. Clean, floral and thirst-quenching — our go-to for hot afternoons.',
    features: ['Real lychee fruit', 'Lightly sweetened', 'Served ice cold']
  },
  {
    id: 'n08', name: 'Strawberry Lychee', category: 'Non-Coffee',
    image: 'assets/images/noncoffee strawberry ly.png',
    short: 'Sweet strawberry and floral lychee, shaken over ice.',
    desc: 'Ripe strawberry purée shaken with fragrant lychee and ice. A sweet-floral duo that tastes like summer in a cup.',
    features: ['Real strawberry purée', 'Fragrant lychee', 'Shaken over ice']
  },
  {
    id: 'n09', name: 'Berry Matcha', category: 'Non-Coffee',
    image: 'assets/images/noncoffee berry matcha.png',
    short: 'Layered berry purée under a whisked matcha top.',
    desc: 'Sweet-tart berry purée layered beneath cold milk and whisked matcha — a two-tone cup that is as striking as it is delicious.',
    features: ['Real berry purée', 'Premium matcha layer', 'Served over cold milk']
  },
  {
    id: 'n10', name: 'Choco Berry', category: 'Non-Coffee',
    image: 'assets/images/noncoffee choco berry.png',
    short: 'Dark chocolate and berries in one indulgent cup.',
    desc: 'Rich chocolate blended with bright berry notes for a drink that sits between a mocha and a milkshake — grown-up, balanced and deeply satisfying.',
    features: ['Rich chocolate base', 'Bright berry notes', 'Blended over ice']
  },
  {
    id: 'n11', name: 'Blueberry Latte', category: 'Non-Coffee',
    image: 'assets/images/noncoffee blueberry latte.png',
    short: 'Sweet blueberry purée folded into cold milk.',
    desc: 'Ripe blueberry purée swirled through cold fresh milk for a softly fruity, gently sweet latte with a lovely natural violet tint.',
    features: ['Real blueberry purée', 'Cold fresh milk', 'Naturally sweetened']
  },
  {
    id: 'n12', name: 'Signature Chocolate', category: 'Non-Coffee',
    tag: 'Signature', image: 'assets/images/noncoffee signature choco.png',
    short: 'Our house hot or iced chocolate — thick and dark.',
    desc: 'The 37° house chocolate: real cocoa melted slowly into milk until thick, glossy and bittersweet. Served hot over ice, never from powder.',
    features: ['Real cocoa, melted slow', 'Thick and glossy texture', 'Served hot or iced']
  },
  {
    id: 'n13', name: 'Mixed Berries', category: 'Non-Coffee',
    image: 'assets/images/noncoffee mixed berries .png',
    short: 'A cold medley of strawberry, blueberry and more.',
    desc: 'Strawberry, blueberry and friends pressed into one bright, tangy-sweet berry blend over ice. Antioxidants never tasted this good.',
    features: ['A blend of real berries', 'Lightly sweetened', 'Served over ice']
  },
  {
    id: 'n14', name: 'Choco Matcha', category: 'Non-Coffee',
    image: 'assets/images/noncoffee choco matcha.png',
    short: 'Earthy matcha layered over rich chocolate milk.',
    desc: 'Our richest chocolate milk crowned with whisked matcha — bitter, sweet and grassy in the best possible balance.',
    features: ['Rich chocolate base', 'Whisked matcha layer', 'Sweet-meets-bitter balance']
  },
  {
    id: 'n15', name: 'Dulce de Leche', category: 'Non-Coffee',
    image: 'assets/images/noncoffee dulce de lech.png',
    short: 'Caramelized milk candy, slow-cooked and creamy.',
    desc: 'Slow-cooked caramelized milk stirred into cold milk for a mellow, toffee-sweet drink with a nostalgic, creamy finish.',
    features: ['Slow-cooked dulce de leche', 'Creamy milk base', 'Mellow toffee sweetness']
  },
  {
    id: 'n16', name: 'Strawberry Quench', category: 'Non-Coffee',
    image: 'assets/images/noncoffee strawberry que.png',
    short: 'Light, icy strawberry cooler for hot days.',
    desc: 'Fresh strawberry over a light, icy base — less creamy, more refreshing. The cleanest way to cool down between classes.',
    features: ['Real strawberry purée', 'Light iced base', 'Refreshing and crisp']
  },
  {
    id: 'n17', name: 'Milky Berries', category: 'Non-Coffee',
    image: 'assets/images/noncoffee milkey berries.png',
    short: 'Berries stirred through cold milk, soft and gentle.',
    desc: 'Mild, milky and lightly sweet — real berries stirred through cold milk for a soft drink that kids love and grown-ups finish in one go.',
    features: ['Real berries in cold milk', 'Gently sweetened', 'Kid-friendly favorite']
  }
];

/* ---------- cup sizes — the single source of truth for pricing ---------- */
const SIZES = [
  { id: '12', label: '12oz', price: 37 },
  { id: '16', label: '16oz', price: 47 },
  { id: '22', label: '22oz', price: 57 }
];

const CATEGORIES = ['All', 'Coffee', 'Non-Coffee'];
const FEATURED_IDS = ['c02', 'c01', 'c04', 'n01']; // Best sellers (all have real photos)

/* ---------- helpers ---------- */
function money(n){ return '₱' + Number(n).toFixed(0); }

function sizeById(id){ return SIZES.find(s => s.id === id) || SIZES[0]; }
function sizePrice(id){ return sizeById(id).price; }

/* card / search price — the starting (12oz) price */
function priceText(p){ return 'from ' + money(SIZES[0].price); }
function priceHTML(p){
  return `<span class="price-from">from</span> ${money(SIZES[0].price)}`;
}

function productById(id){ return PRODUCTS.find(p => p.id === id); }
function refreshIcons(){ if (window.lucide){ try { lucide.createIcons(); } catch(e){} } }

/* media markup: real photo when available, 37° placeholder tile otherwise */
function mediaHTML(p, extraClass){
  const cls = extraClass ? ' ' + extraClass : '';
  if (p.image){
    return `<img src="${p.image}" alt="${p.name}" loading="lazy" class="${cls.trim()}">`;
  }
  return `
    <div class="media-ph${cls}">
      <b>37&deg;</b>
      <span>${p.name}</span>
      <i>Photo coming soon</i>
    </div>`;
}

function thumbHTML(p){
  if (p.image) return `<img src="${p.image}" alt="${p.name}">`;
  return `<span class="thumb-ph">37&deg;</span>`;
}

function productCardHTML(p){
  return `
  <article class="product-card reveal" data-id="${p.id}" data-cat="${p.category}"
           data-name="${p.name.toLowerCase()}" data-desc="${p.short.toLowerCase()}">
    <div class="card-media">
      ${mediaHTML(p)}
      ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ''}
    </div>
    <div class="card-body">
      <span class="card-cat">${p.category}</span>
      <h3 class="card-name">${p.name}</h3>
      <p class="card-desc">${p.short}</p>
      <div class="card-foot">
        <span class="card-price">${priceHTML(p)}</span>
        <button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>
          Add
        </button>
      </div>
    </div>
  </article>`;
}

/* ---------- catalog rendering (menu section + menu page) ---------- */
function initCatalog(){
  const grid = document.querySelector('[data-catalog]');
  if (!grid) return;

  const filterBar = document.querySelector('[data-filters]');
  const searchInput = document.querySelector('[data-catalog-search]');
  const limit = parseInt(grid.dataset.limit || '0', 10);

  let activeCat = 'All';
  let query = '';

  function render(){
    let list = PRODUCTS.filter(p => {
      const okCat = activeCat === 'All' || p.category === activeCat;
      const q = query.trim().toLowerCase();
      const okQ = !q || p.name.toLowerCase().includes(q) ||
                  p.short.toLowerCase().includes(q) ||
                  p.category.toLowerCase().includes(q);
      return okCat && okQ;
    });
    if (limit > 0 && !query && activeCat === 'All') list = list.slice(0, limit);

    grid.innerHTML = list.length
      ? list.map(productCardHTML).join('')
      : `<div class="empty-state">No drinks match &ldquo;${query}&rdquo; &mdash; try another search.</div>`;
    refreshIcons();
    if (window.initReveals) window.initReveals();
  }

  if (filterBar){
    filterBar.innerHTML = CATEGORIES.map((c, i) =>
      `<button class="filter-btn${i === 0 ? ' active' : ''}" data-filter="${c}">${c}</button>`).join('');
    filterBar.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.filter;
      render();
    });
  }
  if (searchInput){
    searchInput.addEventListener('input', () => { query = searchInput.value; render(); });
  }
  render();
}

/* ---------- best sellers ---------- */
function initFeatured(){
  const host = document.querySelector('[data-featured]');
  if (!host) return;
  host.innerHTML = FEATURED_IDS.map(id => productById(id)).filter(Boolean)
    .map(productCardHTML).join('');
  refreshIcons();
  if (window.initReveals) window.initReveals();
}

/* ---------- product detail modal ---------- */
let pdQty = 1, pdCurrent = null, pdSize = null;

function renderSizes(){
  const host = document.getElementById('productModal')?.querySelector('.pd-sizes');
  if (!host) return;
  host.innerHTML = SIZES.map(s => `
    <button class="size-btn${s.id === pdSize ? ' active' : ''}" data-size="${s.id}"
            type="button" aria-pressed="${s.id === pdSize}">
      <b>${s.label}</b><span>${money(s.price)}</span>
    </button>`).join('');
}

function openProduct(id){
  const p = productById(id);
  if (!p) return;
  pdCurrent = p; pdQty = 1; pdSize = SIZES[0].id;

  const modal = document.getElementById('productModal');
  if (!modal) return;

  const media = modal.querySelector('.pd-media');
  media.innerHTML = `<span class="pd-badge">${p.tag || p.category}</span>` + mediaHTML(p);

  modal.querySelector('.pd-cat').textContent = p.category;
  modal.querySelector('.pd-info h2').textContent = p.name;
  modal.querySelector('.pd-desc').textContent = p.desc;
  modal.querySelector('.pd-features').innerHTML = p.features.map(f =>
    `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>${f}</li>`).join('');
  modal.querySelector('.pd-price').innerHTML = money(sizePrice(pdSize));
  modal.querySelector('.pd-qty span').textContent = '1';
  renderSizes();

  modal.classList.add('open');
  document.getElementById('siteOverlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  refreshIcons();
}

function closeProduct(){
  const modal = document.getElementById('productModal');
  if (modal) modal.classList.remove('open');
  if (!document.querySelector('.cart-drawer.open, .checkout-modal.open, .search-overlay.open')){
    document.getElementById('siteOverlay')?.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function bindProductModal(){
  const modal = document.getElementById('productModal');
  if (!modal) return;
  modal.querySelector('.modal-close').addEventListener('click', closeProduct);
  modal.querySelector('.modal-bd').addEventListener('click', closeProduct);
  modal.querySelector('[data-pd-minus]').addEventListener('click', () => {
    pdQty = Math.max(1, pdQty - 1); modal.querySelector('.pd-qty span').textContent = pdQty;
  });
  modal.querySelector('[data-pd-plus]').addEventListener('click', () => {
    pdQty = Math.min(20, pdQty + 1); modal.querySelector('.pd-qty span').textContent = pdQty;
  });
  modal.querySelector('.pd-sizes')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-size]');
    if (!btn) return;
    pdSize = btn.dataset.size;
    renderSizes();
    modal.querySelector('.pd-price').innerHTML = money(sizePrice(pdSize));
  });
  modal.querySelector('[data-pd-add]').addEventListener('click', () => {
    if (pdCurrent){ Cart.add(pdCurrent.id, pdQty, pdSize); closeProduct(); }
  });
}

/* ---------- size & price legend (menu sections) ---------- */
function initSizeLegend(){
  document.querySelectorAll('[data-size-legend]').forEach(host => {
    host.innerHTML =
      `<span class="sl-label">Cup sizes</span>` +
      SIZES.map(s => `<span class="sl-item"><b>${s.label}</b><span>${money(s.price)}</span></span>`).join('') +
      `<span class="sl-note">same price on every drink</span>`;
  });
}

/* ---------- global click delegation for cards ---------- */
function bindCatalogClicks(){
  document.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn){
      e.preventDefault(); e.stopPropagation();
      Cart.add(addBtn.dataset.add, 1);
      return;
    }
    const card = e.target.closest('.product-card');
    if (card && card.dataset.id){ openProduct(card.dataset.id); return; }
    const row = e.target.closest('.bs-row');
    if (row && row.dataset.id){ openProduct(row.dataset.id); }
  });
}
