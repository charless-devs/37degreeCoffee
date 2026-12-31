/* Smoke test: loads products.js + cart.js with minimal DOM stubs
   and verifies catalog integrity + cart behaviour. Run: node test_smoke.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

let failures = 0;
function check(name, cond){
  console.log((cond ? 'PASS  ' : 'FAIL  ') + name);
  if (!cond) failures++;
}

/* ---- minimal browser stubs ---- */
const store = {};
const els = [];
function makeEl(){
  const el = {
    textContent: '', innerHTML: '', style: {}, dataset: {},
    classList: { add(){}, remove(){}, toggle(){}, contains(){ return false; } },
    addEventListener(){}, appendChild(){}, remove(){},
    querySelector(){ return makeEl(); }, querySelectorAll(){ return []; },
    closest(){ return null; }
  };
  els.push(el);
  return el;
}
const sandbox = {
  console,
  setTimeout, clearTimeout,
  localStorage: {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; }
  },
  document: {
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    createElement: () => makeEl(),
    addEventListener(){},
    body: { style: {}, appendChild(){}, removeChild(){} }
  },
  window: {}
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

function load(file, ctx){
  const code = fs.readFileSync(path.join(__dirname, file), 'utf8');
  vm.runInContext(code, ctx || sandbox, { filename: file });
}
/* top-level const bindings live in the context's lexical scope,
   not on the sandbox object — read them by evaluating expressions */
function ev(expr, ctx){ return vm.runInContext(expr, ctx || sandbox); }

let loadError = null;
try {
  load('js/products.js');
  load('js/cart.js');
} catch(e){ loadError = e; }

check('products.js + cart.js load without errors', loadError === null);
if (loadError) { console.log(loadError); process.exit(1); }

const PRODUCTS = ev('PRODUCTS');
const FEATURED_IDS = ev('FEATURED_IDS');
const SIZES = ev('SIZES');
const productById = ev('productById');
const priceText = ev('priceText');
const priceHTML = ev('priceHTML');
const mediaHTML = ev('mediaHTML');
const sizePrice = ev('sizePrice');
const money = ev('money');
const Cart = ev('Cart');

/* ---- catalog integrity ---- */
check('26 products in catalog', Array.isArray(PRODUCTS) && PRODUCTS.length === 26);
const coffee = PRODUCTS.filter(p => p.category === 'Coffee');
const nonCoffee = PRODUCTS.filter(p => p.category === 'Non-Coffee');
check('9 coffee + 17 non-coffee', coffee.length === 9 && nonCoffee.length === 17);

const expectedCoffee = ['Iced Latte','Caramel Macchiato','Mocha Latte','Spanish Latte','Iced Americano','Dirty Matcha','Berry Dirty','Dirty Ube','Rock Salt Latte'];
const expectedNon = ['Strawberries','Gummy Worms','Matcha Latte','Ube Latte','Blueberry Lychee','Matcha de Leche','Lychee Quench','Strawberry Lychee','Berry Matcha','Choco Berry','Blueberry Latte','Signature Chocolate','Mixed Berries','Choco Matcha','Dulce de Leche','Strawberry Quench','Milky Berries'];
check('all coffee product names present', expectedCoffee.every(n => coffee.some(p => p.name === n)));
check('all non-coffee product names present', expectedNon.every(n => nonCoffee.some(p => p.name === n)));

/* unique ids */
check('product ids unique', new Set(PRODUCTS.map(p => p.id)).size === PRODUCTS.length);

/* image paths exist on disk */
const badImgs = PRODUCTS.filter(p => p.image && !fs.existsSync(path.join(__dirname, p.image)));
check('every referenced image file exists on disk', badImgs.length === 0);
if (badImgs.length) console.log('   missing:', badImgs.map(p => p.image));

/* no product uses another product's image */
const imgs = PRODUCTS.filter(p => p.image).map(p => p.image);
check('no duplicate image assignments', new Set(imgs).size === imgs.length);

/* every product now has a real photo */
check('26 products have real photos', imgs.length === 26);
check('no product shows placeholder tile', PRODUCTS.filter(p => !p.image).length === 0);

/* featured best sellers all have photos */
check('all best sellers have photos', FEATURED_IDS.every(id => { const p = productById(id); return p && p.image; }));

/* placeholder markup fallback (stub product without a photo) */
check('no-image product renders placeholder tile', mediaHTML({ name: 'Photoless Demo', image: null }).includes('media-ph'));
check('photo product renders img tag', mediaHTML(PRODUCTS.find(p => p.image)).includes('<img'));

/* prices come from the SIZES table (12oz ₱37 · 16oz ₱47 · 22oz ₱57) */
check('three cup sizes defined', SIZES.length === 3);
check('12oz costs 37', sizePrice('12') === 37);
check('16oz costs 47', sizePrice('16') === 47);
check('22oz costs 57', sizePrice('22') === 57);
check('prices ascend with size', SIZES[0].price < SIZES[1].price && SIZES[1].price < SIZES[2].price);
check('legacy per-product price fields removed', PRODUCTS.every(p => p.price === undefined));
check('priceText shows the starting price', priceText(PRODUCTS[0]) === 'from ₱37');
check('priceHTML shows the starting price', priceHTML(PRODUCTS[0]).includes('₱37'));

/* ---- cart behaviour ---- */
check('cart starts empty', Cart.count() === 0);

Cart.add('c01');
Cart.add('c01');
Cart.add('n01');
check('add to cart + quantity merge', Cart.count() === 3);

const persisted = JSON.parse(store['cart37']);
check('cart persisted to localStorage', Array.isArray(persisted) && persisted.length === 2 && persisted[0].qty === 2);

/* size-aware lines: same drink, two sizes = two lines */
Cart.add('c01', 1, '16');
check('different sizes stay separate lines', Cart.count() === 4);
check('default line size is 12oz', persisted[0].size === '12');
check('subtotal adds up by size', Cart.subtotal() === 37 * 2 + 37 + 47);

Cart.setQty('c01', 1);
check('decrease quantity', Cart.count() === 3);

Cart.remove('n01');
check('remove from cart', Cart.count() === 2 && !store['cart37'].includes('n01'));

/* reload persistence: fresh context sharing the same storage */
const sandbox2 = Object.assign({}, sandbox, { document: sandbox.document });
sandbox2.window = sandbox2;
vm.createContext(sandbox2);
try {
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/products.js'), 'utf8'), sandbox2, { filename: 'products.js' });
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/cart.js'), 'utf8'), sandbox2, { filename: 'cart.js' });
} catch(e){ console.log('reload error:', e.message); failures++; }
const Cart2 = vm.runInContext('Cart', sandbox2);
check('cart restores after reload', Cart2.count() === 2);

/* totals */
check('subtotal reflects chosen sizes', Cart.subtotal() === 37 + 47);
check('money formats in pesos', money(37) === '₱37');

Cart.clear();
check('clear cart', Cart.count() === 0 && store['cart37'] === '[]');

console.log('');
console.log(failures === 0 ? 'ALL TESTS PASSED' : failures + ' TEST(S) FAILED');
process.exit(failures === 0 ? 0 : 1);
