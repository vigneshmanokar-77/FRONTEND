/* ============================================================
   PUSHPA PHOOL — script.js
   Handles: product render, category filter, lightbox,
            buy button → order form fill, form submit, nav
   ============================================================ */

'use strict';

// ──────────────────────────────────────────────
// PRODUCT DATA
// ──────────────────────────────────────────────
const products = [
  // ── MALAS ──
  {
    id: 1, cat: 'malas',
    name: 'Jasmine Mala',
    desc: 'Classic mogra mala, fragrant & fresh — perfect for pooja and weddings.',
    price: 150,
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 2, cat: 'malas',
    name: 'Marigold Garland',
    desc: 'Bright orange marigold mala for festivals, pujas & home décor.',
    price: 120,
    img: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 3, cat: 'malas',
    name: 'Rose Petal Mala',
    desc: 'Delicate rose petals strung together for offering & decoration.',
    price: 200,
    img: 'https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 4, cat: 'malas',
    name: 'Lotus Mala',
    desc: 'Sacred lotus flowers woven into a traditional mala.',
    price: 300,
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format&fit=crop&q=80'
  },

  // ── BOUQUETS ──
  {
    id: 5, cat: 'bouquets',
    name: 'Pink Rose Bouquet',
    desc: '12 fresh pink roses wrapped in vintage kraft paper — a timeless gift.',
    price: 499,
    img: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 6, cat: 'bouquets',
    name: 'Sunflower Joy',
    desc: 'Bright sunflowers with baby\'s breath — cheerful & warm.',
    price: 399,
    img: 'https://images.unsplash.com/photo-1471943038054-fd7ca2b34a6e?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 7, cat: 'bouquets',
    name: 'Mixed Wildflower Bunch',
    desc: 'A playful mix of seasonal wildflowers in warm tones.',
    price: 349,
    img: 'https://images.unsplash.com/photo-1487530811015-780e769a4c6e?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 8, cat: 'bouquets',
    name: 'Lilac Dream Bouquet',
    desc: 'Soft purple lilacs & white gypsophila — elegant & fragrant.',
    price: 550,
    img: 'https://images.unsplash.com/photo-1490750967868-88df5691cc12?w=600&auto=format&fit=crop&q=80'
  },

  // ── MARRIAGE MALAS ──
  {
    id: 9, cat: 'marriage',
    name: 'Bridal Varmala – Rose',
    desc: 'Traditional varmala with red & white roses, crafted fresh on order.',
    price: 799,
    img: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 10, cat: 'marriage',
    name: 'Mogra Bridal Mala',
    desc: 'Luxurious jasmine varmala with gold thread detailing.',
    price: 850,
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 11, cat: 'marriage',
    name: 'Royal Marigold Varmala',
    desc: 'Grand marigold & roses varmala for a royal wedding look.',
    price: 1000,
    img: 'https://images.unsplash.com/photo-1518895312237-a9e23508077d?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 12, cat: 'marriage',
    name: 'Orchid Varmala',
    desc: 'Exotic purple orchids woven into a stunning modern varmala.',
    price: 950,
    img: 'https://images.unsplash.com/photo-1517192157967-4b3f1c73c614?w=600&auto=format&fit=crop&q=80'
  },

  // ── FLOWER DESIGNS ──
  {
    id: 13, cat: 'designs',
    name: 'Rangoli Flower Tray',
    desc: 'Decorative flower rangoli tray for pooja rooms & entrances.',
    price: 450,
    img: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 14, cat: 'designs',
    name: 'Floating Flower Bowl',
    desc: 'Rose petals & candles in a glass bowl — perfect table centrepiece.',
    price: 380,
    img: 'https://images.unsplash.com/photo-1465226633067-c4169a75f0c5?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 15, cat: 'designs',
    name: 'Wedding Car Décor',
    desc: 'Fresh flower arrangement for wedding car hoods — roses & lilies.',
    price: 700,
    img: 'https://images.unsplash.com/photo-1519241047957-be31d7379a5d?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 16, cat: 'designs',
    name: 'Flower Mandap Arch',
    desc: 'Custom floral arch for mandaps — available in all colour schemes.',
    price: 999,
    img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&auto=format&fit=crop&q=80'
  },
];

// Category display names
const catLabels = {
  malas:    'Mala',
  bouquets: 'Bouquet',
  marriage: 'Marriage Mala',
  designs:  'Flower Design',
};

// ──────────────────────────────────────────────
// RENDER PRODUCTS
// ──────────────────────────────────────────────
function renderProducts(cat) {
  const grid = document.getElementById('productGrid');
  const filtered = cat === 'all' ? products : products.filter(p => p.cat === cat);

  grid.innerHTML = '';

  filtered.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = (i * 0.06) + 's';
    card.innerHTML = `
      <div class="card-img-wrap" onclick="openLightbox(${p.id})">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <span class="card-cat-badge">${catLabels[p.cat]}</span>
        <span class="card-zoom-hint">🔍</span>
      </div>
      <div class="card-body">
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-footer">
          <span class="card-price">₹${p.price}</span>
          <button class="card-buy" onclick="buyProduct(${p.id}, event)">Buy 🛒</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ──────────────────────────────────────────────
// CATEGORY TABS
// ──────────────────────────────────────────────
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderProducts(tab.dataset.cat);
  });
});

// ──────────────────────────────────────────────
// LIGHTBOX
// ──────────────────────────────────────────────
function openLightbox(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  document.getElementById('lightboxImg').src  = p.img;
  document.getElementById('lightboxImg').alt  = p.name;
  document.getElementById('lightboxName').textContent  = p.name;
  document.getElementById('lightboxPrice').textContent = '₹' + p.price;

  const buyBtn = document.getElementById('lightboxBuy');
  buyBtn.onclick = () => { closeLightbox(); buyProduct(id); };

  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
  // If called from overlay click, only close if clicking outside content
  if (e && e.target !== document.getElementById('lightbox')) return;
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ──────────────────────────────────────────────
// BUY BUTTON → auto-fill order form & scroll
// ──────────────────────────────────────────────
function buyProduct(id, e) {
  if (e) e.stopPropagation(); // prevent lightbox opening when clicking card buy btn

  const p = products.find(x => x.id === id);
  if (!p) return;

  document.getElementById('flowerName').value  = p.name;
  document.getElementById('flowerPrice').value = '₹' + p.price;

  // Scroll to order section
  document.getElementById('order').scrollIntoView({ behavior: 'smooth' });

  // Briefly highlight the name field
  setTimeout(() => {
    const nameField = document.getElementById('customerName');
    nameField.focus();
    nameField.style.borderColor = 'var(--rose)';
    setTimeout(() => nameField.style.borderColor = '', 1800);
  }, 600);
}

// ──────────────────────────────────────────────
// ORDER FORM SUBMIT
// ──────────────────────────────────────────────
function submitOrder() {
  const name     = document.getElementById('customerName').value.trim();
  const flower   = document.getElementById('flowerName').value.trim();
  const price    = document.getElementById('flowerPrice').value.trim();
  const phone    = document.getElementById('phone').value.trim();
  const address  = document.getElementById('address').value.trim();

  if (!name)    return shakeField('customerName', 'Please enter your name.');
  if (!flower)  return shakeField('flowerName',   'Please select a flower first.');
  if (!phone)   return shakeField('phone',        'Please enter your phone number.');
  if (!address) return shakeField('address',      'Please enter your delivery address.');

  // Show success toast
  showToast(`🌸 Order for ${flower} placed! We'll call ${name} soon.`);

  // Clear form (keep readonly fields)
  document.getElementById('customerName').value = '';
  document.getElementById('phone').value        = '';
  document.getElementById('address').value      = '';
  document.getElementById('flowerName').value   = '';
  document.getElementById('flowerPrice').value  = '';
}

function shakeField(id, msg) {
  const el = document.getElementById(id);
  el.style.borderColor = '#e74c3c';
  el.style.animation   = 'none';
  el.focus();
  // tiny shake via transform
  el.style.transform = 'translateX(0)';
  let start = null;
  const shake = (ts) => {
    if (!start) start = ts;
    const t = ts - start;
    el.style.transform = `translateX(${Math.sin(t * 0.08) * 6 * Math.max(0, 1 - t/300)}px)`;
    if (t < 400) requestAnimationFrame(shake);
    else el.style.transform = '';
  };
  requestAnimationFrame(shake);
  setTimeout(() => el.style.borderColor = '', 1600);
}

// ──────────────────────────────────────────────
// TOAST
// ──────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4000);
}

// ──────────────────────────────────────────────
// NAVBAR: scroll shrink + mobile toggle
// ──────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ──────────────────────────────────────────────
// ACTIVE NAV HIGHLIGHT on scroll
// ──────────────────────────────────────────────
const sections = ['home','collection','about','order'];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active-link'));
      const link = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (link) link.classList.add('active-link');
    }
  });
}, { threshold: 0.35 });

sections.forEach(id => {
  const el = document.getElementById(id);
  if (el) observer.observe(el);
});

// ──────────────────────────────────────────────
// INIT
// ──────────────────────────────────────────────
renderProducts('all');
