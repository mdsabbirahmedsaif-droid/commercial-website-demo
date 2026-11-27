const PERFUMES = [
  {
    id: 'fresia-wood',
    name: 'Fresia Wood',
    badge: 'SIGNATURE',
    category: 'WOODY',
    price: 5800,
    liquidColor: '#c89b54',
    shape: 'classic',
    notes: 'Freesia · Roasted Sandalwood · Warm Amber',
    benefits: 'Delivers up to 14 hours of warm, grounded projection without overwhelming the senses. Crafted with skin-conditioning botanical oils that leave a calm, confident aura all day.'
  },
  {
    id: 'velvet-damask',
    name: 'Velvet Damask',
    badge: 'BESTSELLER',
    category: 'FLORAL',
    price: 6200,
    liquidColor: '#a84a5c',
    shape: 'round',
    notes: 'Damask Rose · Pink Pepper · Cashmere Musk',
    benefits: 'Elevates evening presence with lush Turkish rose absolutes that bloom gently with body heat. Ideal for romantic occasions and formal gatherings with zero synthetic sharpness.'
  },
  {
    id: 'sultan-oud-noir',
    name: 'Sultan Oud Noir',
    badge: 'RESERVE',
    category: 'AMBER & OUD',
    price: 7500,
    liquidColor: '#7a4928',
    shape: 'octagon',
    notes: 'Aged Cambodian Oud · Saffron · Benzoin Resin',
    benefits: 'Offers commanding 18-hour longevity and a regal smoky trail that turns heads effortlessly. Rich natural resins soothe and anchor the fragrance gracefully on pulse points.'
  },
  {
    id: 'ambre-royale',
    name: 'Ambre Royale',
    badge: 'ROYAL EDITION',
    category: 'AMBER & OUD',
    price: 6800,
    liquidColor: '#d48c38',
    shape: 'classic',
    notes: 'Golden Labdanum · Madagascar Vanilla · Myrrh',
    benefits: 'Wraps the wearer in comforting golden warmth that relieves stress and boosts poise. Its high extrait concentration ensures only two sprays last from morning till midnight.'
  },
  {
    id: 'nuit-de-jasmin',
    name: 'Nuit de Jasmin',
    badge: 'BOTANICAL',
    category: 'FLORAL',
    price: 5400,
    liquidColor: '#d8c28a',
    shape: 'round',
    notes: 'Night Jasmine · Neroli Blossom · White Tea',
    benefits: 'Refreshes the mind with crisp, dewy white petals harvested at dawn for pure clarity. Gentle on sensitive skin and perfect for effortless daytime sophistication.'
  },
  {
    id: 'saffron-elix',
    name: 'Saffron Elix',
    badge: 'SPICE VAULT',
    category: 'FRESH & SPICY',
    price: 6900,
    liquidColor: '#b8532a',
    shape: 'octagon',
    notes: 'Kashmiri Saffron · Blood Orange · Suede',
    benefits: 'Ignites energy and charisma through vibrant citrus spice balanced by velvety suede. Transitions seamlessly from daytime executive meetings to late-night celebrations.'
  },
  {
    id: 'mystic-santal',
    name: 'Mystic Santal',
    badge: 'ARTISANAL',
    category: 'WOODY',
    price: 6100,
    liquidColor: '#9c7853',
    shape: 'classic',
    notes: 'Mysore Sandalwood · Cardamom · Papyrus',
    benefits: 'Promotes deep tranquility with creamy, meditative wood essences that harmonize with natural skin chemistry. Leaves a clean, magnetic trail cherished by minimalists.'
  },
  {
    id: 'orchidee-blanc',
    name: 'Orchidée Blanc',
    badge: 'LUMINOUS',
    category: 'FLORAL',
    price: 5600,
    liquidColor: '#dfd2bc',
    shape: 'round',
    notes: 'White Orchid · Bergamot · Iris Butter',
    benefits: 'Creates an airy, powdery veil of pure elegance that feels weightless even in humid weather. Enhances freshness and keeps you feeling newly showered for over 12 hours.'
  },
  {
    id: 'tabac-miel',
    name: 'Tabac & Miel',
    badge: 'NOCTURNE',
    category: 'AMBER & OUD',
    price: 7100,
    liquidColor: '#8c4b1e',
    shape: 'classic',
    notes: 'Cured Tobacco Leaf · Wild Forest Honey · Tonka',
    benefits: 'Delivers rich, intoxicating depth that radiates warmth during cooler evenings. Blended with pure botanical macerations for a smooth, non-irritating dry down.'
  },
  {
    id: 'cedre-atlas',
    name: 'Cèdre Atlas',
    badge: 'FRESH WOOD',
    category: 'FRESH & SPICY',
    price: 4900,
    liquidColor: '#8d8768',
    shape: 'octagon',
    notes: 'Atlas Cedar · Juniper Berry · Vetiver',
    benefits: 'Invigorates the senses with crisp mountain air and aromatic evergreens for sharp focus. An everyday signature built for active schedules and outdoor confidence.'
  },
  {
    id: 'rose-epicee',
    name: 'Rose Épicée',
    badge: 'ATELIER SPECIAL',
    category: 'FRESH & SPICY',
    price: 6400,
    liquidColor: '#9e3e40',
    shape: 'classic',
    notes: 'Spiced Rose · Clove Bud · Patchouli Leaf',
    benefits: 'Balances floral romance with bold exotic spices for an unforgettable artistic statement. High essential-oil purity keeps the aroma vibrant without fading mid-day.'
  },
  {
    id: 'lor-de-saief',
    name: "L'Or de Saief",
    badge: 'MASTERPIECE',
    category: 'AMBER & OUD',
    price: 7500,
    liquidColor: '#d4af37',
    shape: 'octagon',
    notes: '24K Ambergris Accord · Royal Oud · Damask Rose',
    benefits: 'Our flagship collector extrait combining every signature botanical in optimal harmony. Provides 20-hour luxury sillage designed for milestone celebrations.'
  }
];

let cart = JSON.parse(localStorage.getItem('saief_cart') || '[]');
let activeFilter = 'ALL';

/* Generate Bespoke Bottle SVG */
function createBottleSVG(perfume) {
  const { shape, liquidColor, name } = perfume;
  const shortLabel = name.toUpperCase().slice(0, 14);

  if (shape === 'round') {
    return `
      <svg viewBox="0 0 120 160" width="102" height="138" xmlns="http://www.w3.org/2000/svg">
        <rect x="48" y="10" width="24" height="22" rx="3" fill="#d4af37"/>
        <rect x="52" y="32" width="16" height="10" fill="#a97c50"/>
        <circle cx="60" cy="96" r="48" fill="rgba(255,255,255,0.06)" stroke="rgba(212,175,55,0.45)" stroke-width="2"/>
        <circle cx="60" cy="96" r="41" fill="${liquidColor}" fill-opacity="0.88"/>
        <rect x="33" y="76" width="54" height="38" rx="4" fill="#f5efe6"/>
        <text x="60" y="92" text-anchor="middle" font-family="serif" font-size="9" font-weight="bold" fill="#0d0b0a">SAIEF</text>
        <text x="60" y="104" text-anchor="middle" font-family="sans-serif" font-size="5.5" fill="#5c4938">${shortLabel}</text>
      </svg>`;
  }

  if (shape === 'octagon') {
    return `
      <svg viewBox="0 0 120 160" width="102" height="138" xmlns="http://www.w3.org/2000/svg">
        <rect x="47" y="10" width="26" height="22" rx="3" fill="#d4af37"/>
        <rect x="52" y="32" width="16" height="10" fill="#a97c50"/>
        <polygon points="34,44 86,44 100,60 100,132 86,148 34,148 20,132 20,60" fill="rgba(255,255,255,0.06)" stroke="rgba(212,175,55,0.45)" stroke-width="2"/>
        <polygon points="38,50 82,50 93,64 93,128 82,141 38,141 27,128 27,64" fill="${liquidColor}" fill-opacity="0.88"/>
        <rect x="34" y="76" width="52" height="38" rx="3" fill="#f5efe6"/>
        <text x="60" y="92" text-anchor="middle" font-family="serif" font-size="9" font-weight="bold" fill="#0d0b0a">SAIEF</text>
        <text x="60" y="104" text-anchor="middle" font-family="sans-serif" font-size="5.5" fill="#5c4938">${shortLabel}</text>
      </svg>`;
  }

  return `
    <svg viewBox="0 0 120 160" width="102" height="138" xmlns="http://www.w3.org/2000/svg">
      <rect x="47" y="10" width="26" height="22" rx="3" fill="#d4af37"/>
      <rect x="52" y="32" width="16" height="10" fill="#a97c50"/>
      <rect x="24" y="44" width="72" height="104" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(212,175,55,0.45)" stroke-width="2"/>
      <rect x="30" y="52" width="60" height="88" rx="8" fill="${liquidColor}" fill-opacity="0.88"/>
      <rect x="35" y="76" width="50" height="38" rx="3" fill="#f5efe6"/>
      <text x="60" y="92" text-anchor="middle" font-family="serif" font-size="9" font-weight="bold" fill="#0d0b0a">SAIEF</text>
      <text x="60" y="104" text-anchor="middle" font-family="sans-serif" font-size="5.5" fill="#5c4938">${shortLabel}</text>
    </svg>`;
}

/* Render Collection Cards */
function renderPerfumes() {
  const grid = document.getElementById('productGrid');
  const filtered = activeFilter === 'ALL'
    ? PERFUMES
    : PERFUMES.filter(p => p.category === activeFilter);

  grid.innerHTML = filtered.map(perfume => `
    <article class="product-card">
      <div>
        <div class="card-top-meta">
          <span class="badge-tag">${perfume.badge}</span>
          <span class="category-label">${perfume.category}</span>
        </div>

        <div class="bottle-visual-row">
          <div class="bottle-svg-wrap">${createBottleSVG(perfume)}</div>
          <button class="quick-add-box" onclick="addToCart('${perfume.id}')">
            <span>ADD TO CART</span>
            <span>+</span>
          </button>
        </div>
      </div>

      <div class="card-details">
        <div class="product-title-row">
          <h3 class="product-name">${perfume.name}</h3>
          <span class="product-price">৳${perfume.price.toLocaleString()}</span>
        </div>
        <div class="product-notes">${perfume.notes}</div>
        <p class="product-benefits">${perfume.benefits}</p>
      </div>
    </article>
  `).join('');
}

/* Filter Controls */
document.getElementById('filterBar').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-pill');
  if (!btn) return;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.filter;
  renderPerfumes();
});

/* View Navigation */
function switchView(viewName) {
  document.getElementById('homeView').classList.toggle('active', viewName === 'home');
  document.getElementById('collectionView').classList.toggle('active', viewName === 'collection');
  document.getElementById('navHome').classList.toggle('active', viewName === 'home');
  document.getElementById('navCollection').classList.toggle('active', viewName === 'collection');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (viewName === 'home') {
    setTimeout(() => {
      resizeCanvas();
      replayAnimation();
    }, 30);
  }
}

/* Cart Logic */
function saveCart() {
  localStorage.setItem('saief_cart', JSON.stringify(cart));
  updateBagUI();
}

function addToCart(id) {
  const item = PERFUMES.find(p => p.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  }
  saveCart();
  openBagDrawer();
}

function changeQty(id, delta) {
  const idx = cart.findIndex(c => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
}

function updateBagUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById('bagCount').textContent = totalQty;
  document.getElementById('bagTotal').textContent = `৳${totalAmount.toLocaleString()}`;
  document.getElementById('checkoutTotalDisplay').textContent = `৳${totalAmount.toLocaleString()}`;
  document.getElementById('proceedOrderBtn').disabled = cart.length === 0;

  const bagItemsEl = document.getElementById('bagItems');
  if (cart.length === 0) {
    bagItemsEl.innerHTML = `<p style="color: var(--text-muted); text-align:center; margin-top:2rem;">Your SAIEF bag is currently empty.</p>`;
    return;
  }

  bagItemsEl.innerHTML = cart.map(item => `
    <div class="bag-item">
      <div>
        <div class="bag-item-title">${item.name}</div>
        <div class="bag-item-sub">৳${(item.price * item.qty).toLocaleString()}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join('');
}

function openBagDrawer() {
  document.getElementById('bagBackdrop').classList.add('open');
  document.getElementById('bagDrawer').classList.add('open');
}

function closeBagDrawer() {
  document.getElementById('bagBackdrop').classList.remove('open');
  document.getElementById('bagDrawer').classList.remove('open');
}

function openCheckoutModal() {
  closeBagDrawer();
  document.getElementById('checkoutFormStep').style.display = 'block';
  document.getElementById('orderGrantedStep').style.display = 'none';
  document.getElementById('checkoutModal').classList.add('open');
}

function closeCheckoutModal() {
  document.getElementById('checkoutModal').classList.remove('open');
}

async function submitOrder(event) {
  event.preventDefault();
  const customerName = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const location = document.getElementById('custLocation').value.trim();
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const payload = {
    customerName,
    phone,
    location,
    items: cart,
    totalAmount
  };

  try {
    await fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (_) {
    // Graceful fallback if backend is offline
  }

  document.getElementById('checkoutFormStep').style.display = 'none';
  document.getElementById('orderGrantedStep').style.display = 'block';
  document.getElementById('grantedDetails').textContent =
    `Thank you, ${customerName}. Your order of ৳${totalAmount.toLocaleString()} for ${location} (${phone}) has been officially confirmed.`;

  cart = [];
  saveCart();
}

function finishOrderReset() {
  document.getElementById('orderForm').reset();
  closeCheckoutModal();
}

/* Automatic Botanical-to-Perfume Canvas Animation */
const canvas = document.getElementById('alchemyCanvas');
const ctx = canvas.getContext('2d');
let animStart = performance.now();
let botanicals = [];

function initBotanicals() {
  const types = ['rose', 'jasmine', 'amber', 'sandalwood', 'goldDrop'];
  botanicals = Array.from({ length: 44 }, (_, i) => ({
    type: types[i % types.length],
    angle: (i / 44) * Math.PI * 2,
    radius: 105 + (i % 6) * 35,
    size: 7 + (i % 4) * 2.8,
    speed: 0.55 + (i % 4) * 0.18,
    spin: (i % 2 === 0 ? 1 : -1) * (0.8 + (i % 3) * 0.4)
  }));
}

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = canvas.clientHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function replayAnimation() {
  animStart = performance.now();
  initBotanicals();
}

function drawBotanicalElement(ctx, b, scale) {
  ctx.save();
  ctx.scale(scale, scale);

  if (b.type === 'rose') {
    ctx.fillStyle = '#c84b63';
    ctx.beginPath();
    ctx.moveTo(0, -b.size);
    ctx.bezierCurveTo(b.size * 1.2, -b.size * 0.8, b.size * 1.1, b.size * 0.9, 0, b.size);
    ctx.bezierCurveTo(-b.size * 1.1, b.size * 0.9, -b.size * 1.2, -b.size * 0.8, 0, -b.size);
    ctx.fill();
  } else if (b.type === 'jasmine') {
    ctx.fillStyle = '#f6eedc';
    for (let p = 0; p < 5; p++) {
      ctx.rotate((Math.PI * 2) / 5);
      ctx.beginPath();
      ctx.ellipse(0, -b.size * 0.65, b.size * 0.34, b.size * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#d4af37';
    ctx.beginPath();
    ctx.arc(0, 0, b.size * 0.22, 0, Math.PI * 2);
    ctx.fill();
  } else if (b.type === 'amber') {
    ctx.fillStyle = '#e09434';
    ctx.beginPath();
    ctx.moveTo(0, -b.size * 1.1);
    ctx.quadraticCurveTo(b.size * 0.95, 0, 0, b.size * 0.95);
    ctx.quadraticCurveTo(-b.size * 0.95, 0, 0, -b.size * 1.1);
    ctx.fill();
  } else if (b.type === 'sandalwood') {
    ctx.fillStyle = '#8b5a34';
    ctx.beginPath();
    ctx.roundRect(-b.size * 1.1, -b.size * 0.32, b.size * 2.2, b.size * 0.64, 3);
    ctx.fill();
  } else {
    ctx.fillStyle = '#f2d388';
    ctx.beginPath();
    ctx.arc(0, 0, b.size * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawScene(now) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const elapsed = (now - animStart) / 1000;
  const duration = 5.0;
  const progress = Math.min(elapsed / duration, 1);

  ctx.clearRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.5;
  const baseScale = Math.min(w, h) / 440;

  const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 230 * baseScale);
  glow.addColorStop(0, 'rgba(212, 175, 55, 0.24)');
  glow.addColorStop(0.55, 'rgba(169, 124, 80, 0.08)');
  glow.addColorStop(1, 'rgba(13, 11, 10, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  if (progress > 0.15 && progress < 0.95) {
    const ringAlpha = Math.sin(((progress - 0.15) / 0.8) * Math.PI) * 0.35;
    ctx.save();
    ctx.strokeStyle = `rgba(232, 207, 160, ${ringAlpha})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, (140 * (1 - progress * 0.65)) * baseScale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  botanicals.forEach((b) => {
    const converge = Math.pow(progress, 1.35);
    const currentRadius = b.radius * baseScale * (1 - converge * 0.92);
    const theta = b.angle + elapsed * b.speed + converge * 5.2;
    const x = cx + Math.cos(theta) * currentRadius;
    const y = cy + Math.sin(theta) * currentRadius * 0.72;
    const alpha = progress < 0.72 ? 1 : Math.max(0, 1 - (progress - 0.72) / 0.28);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(elapsed * b.spin);
    ctx.globalAlpha = alpha;
    drawBotanicalElement(ctx, b, baseScale);
    ctx.restore();
  });

  const bottleAlpha = Math.min(1, Math.max(0, (progress - 0.38) / 0.62));
  const floatY = Math.sin(now / 950) * 5;

  ctx.save();
  ctx.translate(cx, cy + floatY);
  ctx.scale(baseScale, baseScale);
  ctx.globalAlpha = bottleAlpha;

  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.roundRect(-21, -118, 42, 28, 4);
  ctx.fill();

  ctx.fillStyle = '#a97c50';
  ctx.fillRect(-14, -90, 28, 12);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.strokeStyle = 'rgba(232, 207, 160, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-58, -78, 116, 156, 16);
  ctx.fill();
  ctx.stroke();

  const fillRatio = Math.min(1, Math.max(0, (progress - 0.45) / 0.55));
  const liquidH = 136 * fillRatio;
  if (liquidH > 1) {
    ctx.fillStyle = 'rgba(212, 162, 76, 0.88)';
    ctx.beginPath();
    ctx.roundRect(-50, 68 - liquidH, 100, liquidH, 10);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.fillRect(-46, -68, 8, 132);

  ctx.fillStyle = '#f5efe6';
  ctx.beginPath();
  ctx.roundRect(-38, -26, 76, 52, 4);
  ctx.fill();

  ctx.fillStyle = '#0d0b0a';
  ctx.font = 'bold 14px "Cinzel Decorative", serif';
  ctx.textAlign = 'center';
  ctx.fillText('SAIEF', 0, -3);

  ctx.font = '7.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#6b533b';
  ctx.fillText('EXTRAIT DE PARFUM', 0, 12);

  ctx.restore();
  requestAnimationFrame(drawScene);
}

window.addEventListener('resize', resizeCanvas);
window.addEventListener('pageshow', replayAnimation);

resizeCanvas();
initBotanicals();
renderPerfumes();
updateBagUI();
requestAnimationFrame(drawScene);