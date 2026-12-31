# -*- coding: utf-8 -*-
"""One-off generator for the 37 Degree Coffee subpages (shared nav/footer/overlays).

Run with:  python build_pages.py
Regenerates about.html, prices.html, gallery.html, context.html, contact.html
using the same minimalist design system as index.html.
"""
import io
import os

ROOT = os.path.dirname(os.path.abspath(__file__))

TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="__DESC__">
<title>__TITLE__</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<meta name="theme-color" content="#352016">
<link rel="stylesheet" href="style/main.css">
</head>
<body>

<!-- ===== NAVIGATION ===== -->
<header class="nav" id="nav">
  <div class="nav-inner">
    <a class="brand" href="index.html">
      <span class="brand-mark">37&deg;</span>
      <span class="brand-text">
        <strong>37 Degree Coffee</strong>
        <small>Specialty Coffee &middot; Est. 2026</small>
      </span>
    </a>

    <nav>
      <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="prices.html">Menu</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>

    <div class="nav-actions">
      <button class="icon-btn" id="searchOpen" aria-label="Search">
        <i data-lucide="search"></i>
      </button>
      <button class="icon-btn" id="cartOpen" aria-label="Shopping cart">
        <i data-lucide="shopping-bag"></i>
        <span class="cart-count">0</span>
      </button>
      <button class="nav-burger" id="navBurger" aria-label="Menu" aria-expanded="false">
        <i data-lucide="menu"></i>
      </button>
    </div>
  </div>
</header>

<div class="mobile-menu" id="mobileMenu">
  <a href="index.html">Home</a>
  <a href="about.html">About</a>
  <a href="prices.html">Menu</a>
  <a href="gallery.html">Gallery</a>
  <a href="contact.html">Contact</a>
</div>

<main>
__BODY__
</main>

<!-- ===== FOOTER ===== -->
<footer class="footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <a class="brand" href="index.html">
        <span class="brand-mark">37&deg;</span>
        <span class="brand-text">
          <strong>37 Degree Coffee</strong>
          <small>Specialty Coffee &middot; Est. 2026</small>
        </span>
      </a>
      <p>Your daily coffee, made better. Specialty coffee and refreshing drinks, thoughtfully prepared for every moment.</p>
      <div class="socials">
        <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></a>
        <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg></a>
        <a href="#" aria-label="Youtube"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22.5 6.4a3 3 0 00-2.1-2.1C18.5 3.8 12 3.8 12 3.8s-6.5 0-8.4.5A3 3 0 001.5 6.4 31 31 0 001 12a31 31 0 00.5 5.6 3 3 0 002.1 2.1c1.9.5 8.4.5 8.4.5s6.5 0 8.4-.5a3 3 0 002.1-2.1A31 31 0 0023 12a31 31 0 00-.5-5.6z"/><path d="M10 15l5-3-5-3z" fill="currentColor" stroke="none"/></svg></a>
      </div>
    </div>

    <div>
      <h5>Explore</h5>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="prices.html">Menu</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="context.html">Reviews</a></li>
      </ul>
    </div>

    <div>
      <h5>Visit</h5>
      <ul>
        <li><a href="contact.html">37 Amber Lane</a></li>
        <li><a href="contact.html">Open daily 7&ndash;19</a></li>
        <li><a href="contact.html">+1 (370) 373-7370</a></li>
        <li><a href="contact.html">hello@37degreecoffee.com</a></li>
        <li><a href="prices.html">Order Online</a></li>
      </ul>
    </div>

    <div class="footer-news">
      <h5>The 37&deg; Newsletter</h5>
      <p class="footer-note" style="margin-top:0;margin-bottom:14px">New drinks, quiet offers and menu news &mdash; once a month, never more.</p>
      <form class="newsletter">
        <input type="email" placeholder="Your email address" required>
        <button type="submit" aria-label="Subscribe">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
      </form>
      <p class="footer-note">By subscribing you agree to receive one letter a month. Unsubscribe anytime.</p>
    </div>
  </div>

  <div class="footer-bottom">
    <span>&copy; 2026 <b>37 Degree Coffee</b> &mdash; all rights reserved.</span>
    <div class="fb-links">
      <a href="#">Privacy</a>
      <a href="#">Terms</a>
      <a href="#">Craft &amp; Care</a>
    </div>
    <span>Made with care &middot; 37&deg;</span>
  </div>
</footer>

<!-- ===== OVERLAYS ===== -->
<div class="overlay" id="siteOverlay"></div>

<!-- Cart drawer -->
<aside class="cart-drawer" id="cartDrawer" aria-label="Shopping cart">
  <div class="cart-head">
    <h3>Your Cart</h3>
    <button class="close-btn" id="cartClose" aria-label="Close cart">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
  </div>
  <div class="cart-items" id="cartItems"></div>
  <div class="cart-foot">
    <div class="cart-line"><span>Subtotal</span><span data-cart-subtotal>₱0</span></div>
    <div class="cart-line"><span>Shipping</span><span data-cart-shipping>Free</span></div>
    <div class="cart-total"><span>Total</span><b data-cart-total>₱0</b></div>
    <button class="btn btn-primary btn-block" id="checkoutOpen">Proceed to Checkout</button>
    <p class="cart-note">Free delivery on orders over ₱60 &middot; Pay with GCash or Maya.</p>
  </div>
</aside>

<!-- Product detail modal -->
<div class="modal" id="productModal" role="dialog" aria-modal="true" aria-label="Product details">
  <div class="modal-bd"></div>
  <div class="modal-card">
    <button class="modal-close" aria-label="Close">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    <div class="pd-grid">
      <div class="pd-media"></div>
      <div class="pd-info">
        <span class="pd-cat">Coffee</span>
        <h2>Product</h2>
        <div class="pd-rate">
          <svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>
          <small>Made to order</small>
        </div>
        <p class="pd-desc">Description</p>
        <ul class="pd-features"></ul>
        <div class="pd-size-row">
          <span class="pd-size-label">Choose size</span>
          <div class="pd-sizes"></div>
        </div>
        <div class="pd-buy">
          <span class="pd-price">₱37</span>
          <div class="pd-qty">
            <button data-pd-minus aria-label="Decrease quantity">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/></svg>
            </button>
            <span>1</span>
            <button data-pd-plus aria-label="Increase quantity">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          </div>
        </div>
        <button class="btn btn-primary btn-block" data-pd-add>Add to Cart</button>
      </div>
    </div>
  </div>
</div>

<!-- Checkout modal (frontend demo) -->
<div class="modal" id="checkoutModal" role="dialog" aria-modal="true" aria-label="Checkout">
  <div class="modal-bd"></div>
  <div class="modal-card checkout-card">
    <button class="modal-close" id="checkoutClose" aria-label="Close checkout">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>

    <div data-co-view="form">
      <h2>Checkout</h2>
      <p class="co-sub">A few details and your order is on its way.</p>
      <div class="co-steps"><i class="on"></i><i class="on"></i><i></i></div>
      <div class="co-summary" id="coSummary"></div>

      <form id="checkoutForm">
        <div class="co-grid">
          <div class="co-field"><label>Full name</label><input type="text" required placeholder="Amelia Marsh"></div>
          <div class="co-field"><label>Email</label><input type="email" required placeholder="you@email.com"></div>
          <div class="co-field full"><label>Phone number</label><input type="tel" required inputmode="tel" autocomplete="tel" placeholder="+1 (370) 373-7370"></div>
          <div class="co-field full"><label>Address</label><input type="text" required placeholder="37 Amber Lane, Old Quarter"></div>
          <div class="co-field"><label>City</label><input type="text" required placeholder="Amber City"></div>
          <div class="co-field"><label>Postcode</label><input type="text" required placeholder="37037"></div>
          <div class="co-field full"><label>Payment method</label>
            <select required>
              <option value="">Select&hellip;</option>
              <option>GCash</option>
              <option>Maya</option>
              <option>Cash on delivery</option>
            </select>
            <div class="pay-strip">
              <span class="pay-chip pay-chip--gcash">GCash</span>
              <span class="pay-chip pay-chip--maya">Maya</span>
              <span class="pay-note">Scan &amp; pay at checkout</span>
            </div>
          </div>
        </div>

        <div class="co-actions">
          <button class="btn btn-primary btn-block" type="submit">Place Order</button>
        </div>
        <div class="pay-icons">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/></svg>
          <span>Secure checkout &middot; demo only</span>
        </div>
      </form>
    </div>

    <div data-co-view="done" style="display:none">
      <div class="order-done">
        <div class="od-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <h2>Order <em>confirmed</em></h2>
        <p>Thank you &mdash; your order has been received. A confirmation is on its way to your inbox.</p>
        <span class="order-no" data-order-no>37&deg;-000000</span>
        <div class="co-actions" style="justify-content:center">
          <button class="btn btn-primary" id="orderDoneClose">Keep Browsing</button>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Search overlay -->
<div class="search-overlay" id="searchOverlay">
  <div class="so-top">
    <b>Search 37 Degree Coffee</b>
    <button class="close-btn" id="searchClose" aria-label="Close search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
  </div>
  <div class="so-field">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
    <input type="search" id="searchInput" placeholder="Try &ldquo;latte&rdquo;, &ldquo;matcha&rdquo;, &ldquo;berry&rdquo;&hellip;">
  </div>
  <div class="so-results" id="searchResults"></div>
  <div class="so-hint">Press Ctrl + K to search anywhere &middot; Esc to close</div>
</div>

<!-- Lightbox -->
<div class="lightbox" id="lightbox">
  <button class="lb-close" id="lbClose" aria-label="Close">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
  </button>
  <button class="lb-nav lb-prev" id="lbPrev" aria-label="Previous">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 18l-6-6 6-6"/></svg>
  </button>
  <img id="lbImg" src="" alt="">
  <button class="lb-nav lb-next" id="lbNext" aria-label="Next">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18l6-6-6-6"/></svg>
  </button>
  <div class="lb-caption" id="lbCaption"></div>
</div>

<!-- Scripts -->
<script src="https://unpkg.com/lucide@0.544.0/dist/umd/lucide.js"></script>
<script src="js/products.js"></script>
<script src="js/cart.js"></script>
<script src="js/sound.js"></script>
<script src="js/main.js"></script>
<script>
  /* review stars (markup kept light) */
  document.querySelectorAll('.review-stars').forEach(function(el){
    el.innerHTML = Array(5).fill('<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>').join('');
  });
</script>
</body>
</html>
"""


def page(title, desc, body):
    return (TEMPLATE.replace("__TITLE__", title)
                    .replace("__DESC__", desc)
                    .replace("__BODY__", body))


# ------------------------------------------------------------------ ABOUT
ABOUT = """
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><a href="index.html">Home</a><i>/</i><span>About</span></div>
      <div class="sec-eyebrow">About Us</div>
      <h1 class="page-title">Your daily coffee, <em>made better</em></h1>
      <p class="page-lead">37 Degree Coffee is a specialty coffee house built on one simple
      promise: every drink is prepared to order, with premium ingredients and a recipe
      we refuse to rush.</p>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div class="story-grid">
        <div class="story-media reveal">
          <div class="story-frame">
            <img src="assets/images/Mocha Latte.png" alt="37 Degree Coffee Mocha Latte">
          </div>
          <div class="story-stamp"><b>37&deg;</b><i>Our Standard</i></div>
        </div>
        <div class="story-copy reveal">
          <div class="sec-eyebrow">Our Story</div>
          <h2 class="sec-title">Simple things, done <em>properly</em></h2>
          <p>We started 37 Degree Coffee because we believed a daily drink should never be
          an afterthought. Whether it is a double espresso, an iced latte or a strawberry
          refresher, it deserves the same care.</p>
          <p>That is why nothing on our menu is pre-mixed. Every cup is built when you order
          it — measured, shaken, poured and finished by hand. We use real milk, real fruit
          and real chocolate, and we keep our recipes consistent so your favorite tastes
          exactly the way you remember it.</p>
          <p>From the first sip to the last, we want every visit to feel considered,
          clean and effortless.</p>
          <div class="story-stats">
            <div><strong data-count="26">26</strong><span>Menu Items</span></div>
            <div><strong data-count="37" data-suffix="&deg;">37&deg;</strong><span>The Perfect Pour</span></div>
            <div><strong data-count="100" data-suffix="%">100%</strong><span>Made to Order</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--cream">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-eyebrow">What We Stand For</div>
        <h2 class="sec-title">Four rules, <em>never broken</em></h2>
      </div>
      <div class="values-grid">
        <div class="value-card reveal">
          <span class="vc-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2l2.4 7.4H22l-6 4.5 2.3 7.1-6.3-4.6L5.7 21l2.3-7.1-6-4.5h7.6z"/></svg>
          </span>
          <h3>Premium Ingredients</h3>
          <p>Real milk, real fruit, quality coffee — we never cut corners on what goes into your cup.</p>
        </div>
        <div class="value-card reveal">
          <span class="vc-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
          </span>
          <h3>Made to Order</h3>
          <p>Nothing sits waiting. Your drink is prepared the moment you order it — fresh and exact.</p>
        </div>
        <div class="value-card reveal">
          <span class="vc-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 6L9 17l-5-5"/></svg>
          </span>
          <h3>Consistent Quality</h3>
          <p>Measured recipes and trained hands, so the cup you love tastes the same every visit.</p>
        </div>
        <div class="value-card reveal">
          <span class="vc-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0112 6a5.5 5.5 0 019.5 6c-2.5 4.4-9.5 9-9.5 9z"/></svg>
          </span>
          <h3>Served with Care</h3>
          <p>Clean spaces, friendly faces and no rush — a coffee house built around your day.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-eyebrow">How We Work</div>
        <h2 class="sec-title">From order to <em>first sip</em></h2>
      </div>
      <div class="timeline">
        <div class="tl-item reveal">
          <div class="tl-year">01</div>
          <h3>You order</h3>
          <p>In store or online — choose your drink, customize it and skip the line with order ahead.</p>
        </div>
        <div class="tl-item reveal">
          <div class="tl-year">02</div>
          <h3>We prepare</h3>
          <p>Nothing is pre-made. Every drink is measured, shaken or pulled to order at the bar.</p>
        </div>
        <div class="tl-item reveal">
          <div class="tl-year">03</div>
          <h3>We finish</h3>
          <p>Toppings, drizzles and seals are applied by hand so the cup looks as good as it tastes.</p>
        </div>
        <div class="tl-item reveal">
          <div class="tl-year">04</div>
          <h3>You enjoy</h3>
          <p>Pick up, sit down or take it to go — your daily coffee, made better.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--white" style="padding-top:0">
    <div class="container">
      <div class="cta-band">
        <h2>Taste the <em>37&deg; difference</em></h2>
        <p>Explore the full menu and find your new favorite — coffee or not.</p>
        <div class="hero-actions">
          <a class="btn btn-light" href="prices.html">Explore the Menu</a>
          <a class="btn btn-ghost-light" href="contact.html">Visit Us</a>
        </div>
      </div>
    </div>
  </section>
"""

# ------------------------------------------------------------------ PRICES / MENU
PRICES = """
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><a href="index.html">Home</a><i>/</i><span>Menu</span></div>
      <div class="sec-eyebrow">Our Menu</div>
      <h1 class="page-title">Coffee &amp; refreshing drinks, <em>made better</em></h1>
      <p class="page-lead">Everything we serve, in one place. Add any drink to your cart
      with one tap — orders are always prepared fresh.</p>
    </div>
  </section>

  <section class="section section--cream">
    <div class="container">
      <div class="catalog-tools">
        <div class="filters" data-filters></div>
        <label class="search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input type="search" placeholder="Search drinks&hellip;" data-catalog-search>
        </label>
      </div>

      <div class="menu-bar reveal">
        <div class="size-legend" data-size-legend></div>
        <div class="pay-strip pay-strip--light">
          <span class="pay-label">We accept</span>
          <span class="pay-chip pay-chip--gcash">GCash</span>
          <span class="pay-chip pay-chip--maya">Maya</span>
        </div>
      </div>

      <div class="product-grid" data-catalog>
        <div class="empty-state">Loading the menu&hellip;</div>
      </div>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div class="cta-band">
        <h2>Not sure what to <em>order</em>?</h2>
        <p>Start with our best sellers — the Caramel Macchiato, Iced Latte, Spanish Latte and Strawberries.</p>
        <div class="hero-actions">
          <a class="btn btn-light" href="index.html#bestsellers">See Best Sellers</a>
          <a class="btn btn-ghost-light" href="contact.html">Ask Us</a>
        </div>
      </div>
    </div>
  </section>
"""

# ------------------------------------------------------------------ GALLERY
GALLERY = """
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><a href="index.html">Home</a><i>/</i><span>Gallery</span></div>
      <div class="sec-eyebrow">Gallery</div>
      <h1 class="page-title">The drinks that <em>leave our bar</em></h1>
      <p class="page-lead">Every cup we serve, photographed as it is — click any frame
      to view it full size.</p>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div class="gallery-grid">
        <figure class="g-item reveal" data-cap="Caramel Macchiato &mdash; our best seller">
          <img src="assets/images/Caramel Macchiato.png" alt="Caramel Macchiato" loading="lazy">
          <figcaption class="g-cap"><span>Coffee</span><b>Caramel Macchiato</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Iced Latte &mdash; smooth and balanced">
          <img src="assets/images/Iced Latte.png" alt="Iced Latte" loading="lazy">
          <figcaption class="g-cap"><span>Coffee</span><b>Iced Latte</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Spanish Latte &mdash; sweet and velvety">
          <img src="assets/images/Spanish Latte.png" alt="Spanish Latte" loading="lazy">
          <figcaption class="g-cap"><span>Coffee</span><b>Spanish Latte</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Iced Americano &mdash; clean and bold">
          <img src="assets/images/Iced Americano.png" alt="Iced Americano" loading="lazy">
          <figcaption class="g-cap"><span>Coffee</span><b>Iced Americano</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Mocha Latte &mdash; rich chocolate">
          <img src="assets/images/Mocha Latte.png" alt="Mocha Latte" loading="lazy">
          <figcaption class="g-cap"><span>Coffee</span><b>Mocha Latte</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Rock Salt Latte &mdash; savory finish">
          <img src="assets/images/Rocksalt Latte.png" alt="Rock Salt Latte" loading="lazy">
          <figcaption class="g-cap"><span>Coffee</span><b>Rock Salt Latte</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Dirty Matcha &mdash; matcha meets espresso">
          <img src="assets/images/Dirty Matcha.png" alt="Dirty Matcha" loading="lazy">
          <figcaption class="g-cap"><span>Coffee</span><b>Dirty Matcha</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Berry Dirty &mdash; fruit and espresso">
          <img src="assets/images/Berry Dirty.png" alt="Berry Dirty" loading="lazy">
          <figcaption class="g-cap"><span>Coffee</span><b>Berry Dirty</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Dirty Ube &mdash; purple yam and espresso">
          <img src="assets/images/Dirty Ube.png" alt="Dirty Ube" loading="lazy">
          <figcaption class="g-cap"><span>Coffee</span><b>Dirty Ube</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Strawberries &mdash; fresh and pink">
          <img src="assets/images/Strawberries (Non-Coffee).png" alt="Strawberries" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Strawberries</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Matcha Latte &mdash; whisked to order">
          <img src="assets/images/Matcha Latte (Non-Coffee).png" alt="Matcha Latte" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Matcha Latte</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Gummy Worms &mdash; the fun pick">
          <img src="assets/images/Gummy Worms (Non-Coffee).png" alt="Gummy Worms" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Gummy Worms</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Ube Latte &mdash; nutty and naturally sweet">
          <img src="assets/images/UBE LATTE.png" alt="Ube Latte" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Ube Latte</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Signature Chocolate &mdash; thick, dark and glossy">
          <img src="assets/images/noncoffee signature choco.png" alt="Signature Chocolate" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Signature Chocolate</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Blueberry Lychee &mdash; juicy and floral">
          <img src="assets/images/noncoffee blueberry lyc.png" alt="Blueberry Lychee" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Blueberry Lychee</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Matcha de Leche &mdash; richer and creamier">
          <img src="assets/images/noncoffee matcha de lec.png" alt="Matcha de Leche" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Matcha de Leche</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Lychee Quench &mdash; cold and floral">
          <img src="assets/images/noncoffee lychee quench.png" alt="Lychee Quench" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Lychee Quench</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Strawberry Lychee &mdash; sweet meets floral">
          <img src="assets/images/noncoffee strawberry ly.png" alt="Strawberry Lychee" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Strawberry Lychee</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Berry Matcha &mdash; two-tone and striking">
          <img src="assets/images/noncoffee berry matcha.png" alt="Berry Matcha" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Berry Matcha</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Choco Berry &mdash; chocolate meets berries">
          <img src="assets/images/noncoffee choco berry.png" alt="Choco Berry" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Choco Berry</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Blueberry Latte &mdash; softly fruity milk">
          <img src="assets/images/noncoffee blueberry latte.png" alt="Blueberry Latte" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Blueberry Latte</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Mixed Berries &mdash; bright and tangy">
          <img src="assets/images/noncoffee mixed berries .png" alt="Mixed Berries" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Mixed Berries</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Choco Matcha &mdash; grassy over chocolate">
          <img src="assets/images/noncoffee choco matcha.png" alt="Choco Matcha" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Choco Matcha</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Dulce de Leche &mdash; toffee-sweet and creamy">
          <img src="assets/images/noncoffee dulce de lech.png" alt="Dulce de Leche" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Dulce de Leche</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Strawberry Quench &mdash; light and icy">
          <img src="assets/images/noncoffee strawberry que.png" alt="Strawberry Quench" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Strawberry Quench</b></figcaption>
        </figure>
        <figure class="g-item reveal" data-cap="Milky Berries &mdash; soft and gentle">
          <img src="assets/images/noncoffee milkey berries.png" alt="Milky Berries" loading="lazy">
          <figcaption class="g-cap"><span>Non-Coffee</span><b>Milky Berries</b></figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="section section--cream">
    <div class="container">
      <div class="story-grid">
        <div class="story-copy reveal">
          <div class="sec-eyebrow">Behind the Frames</div>
          <h2 class="sec-title">What you see is <em>what we pour</em></h2>
          <p>Every photograph on this page is one of our actual drinks — same cups, same
          recipes, same 37&deg; branding you get at the counter.</p>
          <p>No stylists, no stand-ins. Just the drinks we make every day, captured the
          moment they are ready.</p>
          <div class="hero-actions" style="margin-top:26px">
            <a class="btn btn-primary" href="prices.html">Order Yours</a>
          </div>
        </div>
        <div class="story-media reveal">
          <div class="story-frame">
            <img src="assets/images/Strawberries (Non-Coffee).png" alt="37 Degree Coffee Strawberries">
          </div>
          <div class="story-stamp"><b>37&deg;</b><i>Shot in-house</i></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div class="cta-band">
        <h2>See it, then <em>taste it</em></h2>
        <p>The gallery is pretty — the cup is better. Order online or pull up a chair.</p>
        <div class="hero-actions">
          <a class="btn btn-light" href="prices.html">Order Now</a>
          <a class="btn btn-ghost-light" href="contact.html">Visit Us</a>
        </div>
      </div>
    </div>
  </section>
"""

# ------------------------------------------------------------------ CONTEXT / REVIEWS
CONTEXT = """
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><a href="index.html">Home</a><i>/</i><span>Reviews</span></div>
      <div class="sec-eyebrow">Customer Reviews</div>
      <h1 class="page-title">Words from our <em>regulars</em></h1>
      <p class="page-lead">Notes from the people who order us every day — plus answers to
      the questions we hear most at the counter.</p>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div class="reviews-wrap">
        <div class="reviews-track" id="reviewsTrack">
          <article class="review-card reveal">
            <div class="review-stars"></div>
            <p>&ldquo;The Iced Latte is consistently perfect &mdash; strong, smooth and never watered down. It has become my every-morning ritual.&rdquo;</p>
            <div class="review-who"><span class="review-avatar">AM</span><div><b>Amelia Marsh</b><span>Daily regular</span></div></div>
          </article>
          <article class="review-card reveal">
            <div class="review-stars"></div>
            <p>&ldquo;I came for the coffee and stayed for the Caramel Macchiato. Balanced, not too sweet, and beautiful every single time.&rdquo;</p>
            <div class="review-who"><span class="review-avatar">DK</span><div><b>Daniel Kim</b><span>Sunday ritual</span></div></div>
          </article>
          <article class="review-card reveal">
            <div class="review-stars"></div>
            <p>&ldquo;As a former barista I&rsquo;m ruthless about quality. Their espresso is dialed in every visit &mdash; thick crema, clean finish.&rdquo;</p>
            <div class="review-who"><span class="review-avatar">JT</span><div><b>Jonas Thorne</b><span>Coffee professional</span></div></div>
          </article>
          <article class="review-card reveal">
            <div class="review-stars"></div>
            <p>&ldquo;The Strawberry and Matcha drinks are my kids&rsquo; favorite after school. Real fruit, real taste &mdash; nothing artificial.&rdquo;</p>
            <div class="review-who"><span class="review-avatar">SR</span><div><b>Sofia Reyes</b><span>Family regular</span></div></div>
          </article>
          <article class="review-card reveal">
            <div class="review-stars"></div>
            <p>&ldquo;Ordering online and skipping the line has changed my mornings. My Spanish Latte is ready the second I walk in.&rdquo;</p>
            <div class="review-who"><span class="review-avatar">LP</span><div><b>Lena Petrova</b><span>Order-ahead regular</span></div></div>
          </article>
        </div>
        <div class="reviews-arrows">
          <button class="rv-arrow" id="rvPrev" aria-label="Previous review">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <button class="rv-arrow" id="rvNext" aria-label="Next review">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--cream">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-eyebrow">FAQ</div>
        <h2 class="sec-title">Questions, <em>answered</em></h2>
      </div>
      <div class="faq">
        <div class="faq-item">
          <button class="faq-q">Are your drinks made to order?<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></i></button>
          <div class="faq-a"><p>Always. Nothing on our menu is pre-mixed or held waiting — every drink is prepared the moment you order it, whether you buy in store or order ahead online.</p></div>
        </div>
        <div class="faq-item">
          <button class="faq-q">Do you have non-coffee options?<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></i></button>
          <div class="faq-a"><p>Yes — more than half of our menu is non-coffee, including Matcha Latte, Ube Latte, Signature Chocolate, Strawberry Quench and many fruit-based refreshers.</p></div>
        </div>
        <div class="faq-item">
          <button class="faq-q">Can I order online and skip the line?<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></i></button>
          <div class="faq-a"><p>Add your drinks to the cart and proceed to checkout — your order is prepared fresh and ready for pickup when you arrive.</p></div>
        </div>
        <div class="faq-item">
          <button class="faq-q">Where are you located?<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></i></button>
          <div class="faq-a"><p>You&rsquo;ll find us at 37 Amber Lane, Old Quarter — open daily from 7:00 to 19:00. Call +1 (370) 373-7370 for reservations and inquiries.</p></div>
        </div>
        <div class="faq-item">
          <button class="faq-q">Do you offer delivery?<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></i></button>
          <div class="faq-a"><p>Yes — delivery is free on orders over ₱60, and pickup is always available through the checkout on this site. We accept GCash and Maya.</p></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div class="cta-band">
        <h2>Join our <em>regulars</em></h2>
        <p>Order your first cup today and see what the reviews are about.</p>
        <div class="hero-actions">
          <a class="btn btn-light" href="prices.html">Explore the Menu</a>
          <a class="btn btn-ghost-light" href="contact.html">Contact Us</a>
        </div>
      </div>
    </div>
  </section>
"""

# ------------------------------------------------------------------ CONTACT
CONTACT = """
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><a href="index.html">Home</a><i>/</i><span>Contact</span></div>
      <div class="sec-eyebrow">Contact</div>
      <h1 class="page-title">Come say <em>hello</em></h1>
      <p class="page-lead">Reservations, feedback or a note about the coffee — we read
      everything and reply within one ritual (24 hours).</p>
    </div>
  </section>

  <section class="section section--cream">
    <div class="container">
      <div class="contact-cards" style="margin-bottom:48px">
        <div class="info-card reveal">
          <span class="ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </span>
          <div>
            <h4>Visit Us</h4>
            <p>37 Amber Lane, Old Quarter<br>Open daily &middot; 7:00 &mdash; 19:00</p>
          </div>
        </div>
        <div class="info-card reveal">
          <span class="ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.4 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.5c.9.4 1.8.6 2.8.7a2 2 0 011.7 2z"/></svg>
          </span>
          <div>
            <h4>Call the Bar</h4>
            <p>+1 (370) 373-7370<br>Wholesale: +1 (370) 373-7371</p>
          </div>
        </div>
        <div class="info-card reveal">
          <span class="ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/></svg>
          </span>
          <div>
            <h4>Email Us</h4>
            <p>hello@37degreecoffee.com<br>beans@37degreecoffee.com</p>
          </div>
        </div>
      </div>

      <div class="contact-grid">
        <form class="contact-form reveal" id="contactForm">
          <div class="form-row">
            <div class="field">
              <input type="text" id="cfName" placeholder=" " required>
              <label for="cfName">Your name</label>
            </div>
            <div class="field">
              <input type="email" id="cfEmail" placeholder=" " required>
              <label for="cfEmail">Email address</label>
            </div>
          </div>
          <div class="field">
            <input type="text" id="cfSubject" placeholder=" " required>
            <label for="cfSubject">Subject</label>
          </div>
          <div class="field">
            <textarea id="cfMsg" placeholder=" " required></textarea>
            <label for="cfMsg">Your message</label>
          </div>
          <button class="btn btn-primary" type="submit">Send Message</button>
        </form>

        <div class="reveal">
          <div class="sec-eyebrow">Opening Hours</div>
          <h2 class="sec-title" style="font-size:30px">When the bar <em>is on</em></h2>
          <div class="hours-table" style="margin-top:26px">
            <div class="h-row"><span>Monday &ndash; Thursday</span><span>7:00 &mdash; 19:00</span></div>
            <div class="h-row"><span>Friday</span><span>7:00 &mdash; 22:00</span></div>
            <div class="h-row"><span>Saturday</span><span>8:00 &mdash; 22:00</span></div>
            <div class="h-row"><span>Sunday</span><span>8:00 &mdash; 17:00</span></div>
            <div class="h-row"><span>Public holidays</span><span>9:00 &mdash; 17:00</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div class="cta-band">
        <h2>Reserve your <em>daily cup</em></h2>
        <p>Tables for one to eight, windowside seats held for regulars, dogs always welcome.</p>
        <div class="hero-actions">
          <a class="btn btn-light" href="tel:+13703737370">Call the Bar</a>
          <a class="btn btn-ghost-light" href="prices.html">Order Ahead</a>
        </div>
      </div>
    </div>
  </section>
"""


PAGES = [
    ("about.html", "About — 37 Degree Coffee",
     "The story of 37 Degree Coffee — premium ingredients, made-to-order drinks and a simple promise: your daily coffee, made better.", ABOUT),
    ("prices.html", "Menu — 37 Degree Coffee",
     "The full 37 Degree Coffee menu — coffee and non-coffee drinks, prepared to order. Add your favorites to the cart.", PRICES),
    ("gallery.html", "Gallery — 37 Degree Coffee",
     "Every drink we serve, photographed as it is — the 37 Degree Coffee gallery.", GALLERY),
    ("context.html", "Reviews — 37 Degree Coffee",
     "Customer reviews and frequently asked questions from 37 Degree Coffee.", CONTEXT),
    ("contact.html", "Contact — 37 Degree Coffee",
     "Visit 37 Amber Lane or get in touch with 37 Degree Coffee — reservations, feedback and hello.", CONTACT),
]

if __name__ == "__main__":
    for fname, title, desc, body in PAGES:
        html = page(title, desc, body)
        path = os.path.join(ROOT, fname)
        with io.open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(html)
        print("wrote", fname, len(html), "bytes")
