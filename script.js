/* ===== VERDANTIA SCRIPT.JS ===== */

// ── EmailJS Configuration ─────────────────────────────────────
// SETUP INSTRUCTIONS:
// 1. Create a free account at https://www.emailjs.com
// 2. Add an Email Service (Gmail, Outlook, etc.)
// 3. Create an Email Template with these variables:
//      {{from_name}}, {{from_email}}, {{interest}}, {{message}}
//    Set the "To Email" in the template to: anhadparashar07@gmail.com
// 4. Go to Account > API Keys and copy your Public Key
// 5. Replace the values below with your actual IDs

const EMAILJS_PUBLIC_KEY  = 'c6WPZupCcyI2EhCal';
const EMAILJS_SERVICE_ID  = 'service_huf9txp';
const EMAILJS_TEMPLATE_ID = 'template_eibv08y';

// Initialize EmailJS
(function () {
  if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }
})();


// ── Cart State ──────────────────────────────────────────────
let cart = [];

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
  document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
}

function addToCart(name, price, emoji) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, emoji, qty: 1 });
  }
  updateCartUI();
  showToast(`${emoji} ${name} added to cart!`);
  bumpCartCount();

  const sidebar = document.getElementById('cartSidebar');
  if (!sidebar.classList.contains('open')) {
    toggleCart();
  }
}

function changeQty(name, delta) {
  const item = cart.find(i => i.name === name);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.name !== name);
  updateCartUI();
}

function removeItem(name) {
  cart = cart.filter(i => i.name !== name);
  updateCartUI();
}

function updateCartUI() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');
  const countEl = document.getElementById('cartCount');

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  countEl.textContent = totalQty;

  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Your cart is empty.<br/>Start sowing seeds of change 🌱</p>';
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  totalEl.textContent = `₹${totalPrice}`;

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <h5>${item.name}</h5>
        <p>₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</p>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty('${item.name}', -1)">−</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.name}', 1)">+</button>
        <button class="remove-btn" onclick="removeItem('${item.name}')" title="Remove">🗑</button>
      </div>
    </div>
  `).join('');
}

function bumpCartCount() {
  const el = document.getElementById('cartCount');
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 300);
}


// ── Toast ────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}


// ── Navbar Scroll ────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  const mobileOpen = document.querySelector('.nav-links.mobile-open');
  if (mobileOpen) return;
  nav.classList.toggle('scrolled', window.scrollY > 60);
});


// ── Mobile Menu ──────────────────────────────────────────────
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const btn = document.getElementById('hamburger');
  links.classList.toggle('mobile-open');
  btn.classList.toggle('open');
  document.body.style.overflow = links.classList.contains('mobile-open') ? 'hidden' : '';
}

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const links = document.querySelector('.nav-links');
    const btn = document.getElementById('hamburger');
    links.classList.remove('mobile-open');
    btn.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// ── Scroll Reveal ────────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// ── Portrait image blurred background ────────────────────────
document.querySelectorAll('.slide-media').forEach(media => {
  const img = media.querySelector('.portrait-img');
  if (img) {
    media.style.setProperty('--portrait-bg', `url('${img.src}')`);
  }
});

// ── GALLERY CAROUSEL ─────────────────────────────────────────
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;
const track = document.getElementById('carouselTrack');
const dotsContainer = document.getElementById('carouselDots');
const thumbs = document.querySelectorAll('.thumb');

// Build dots
if (dotsContainer && totalSlides > 0) {
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
}

function goToSlide(index) {
  currentSlide = (index + totalSlides) % totalSlides;
  if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`;

  // Update dots
  document.querySelectorAll('.carousel-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });

  // Update thumbnails
  thumbs.forEach((t, i) => {
    t.classList.toggle('active', i === currentSlide);
  });
}

document.getElementById('carouselPrev')?.addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('carouselNext')?.addEventListener('click', () => goToSlide(currentSlide + 1));

// Thumbnail click
thumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {
    const idx = parseInt(thumb.dataset.index, 10);
    goToSlide(idx);
  });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
  if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
});

// Touch/swipe support for carousel
let touchStartX = 0;
let touchEndX = 0;
if (track) {
  track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  track.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
    }
  });
}

// Auto-advance carousel every 5 seconds
let autoAdvance = setInterval(() => goToSlide(currentSlide + 1), 5000);
// Pause on hover
document.querySelector('.gallery-carousel')?.addEventListener('mouseenter', () => clearInterval(autoAdvance));
document.querySelector('.gallery-carousel')?.addEventListener('mouseleave', () => {
  autoAdvance = setInterval(() => goToSlide(currentSlide + 1), 5000);
});


// ── LIGHTBOX ─────────────────────────────────────────────────
const lightbox = document.getElementById('lightbox');
const lightboxOverlay = document.getElementById('lightboxOverlay');
const lightboxContent = document.getElementById('lightboxContent');
const lightboxCounter = document.getElementById('lightboxCounter');
let lightboxIndex = 0;

// Collect all gallery media in order
const galleryMedia = [];
document.querySelectorAll('.carousel-slide').forEach((slide, i) => {
  const img = slide.querySelector('img');
  const vid = slide.querySelector('video');
  if (vid) {
    galleryMedia.push({ type: 'video', src: vid.src, poster: vid.getAttribute('poster') || '' });
  } else if (img) {
    galleryMedia.push({ type: 'image', src: img.src, alt: img.alt });
  }
});

function openLightbox(index) {
  lightboxIndex = index;
  renderLightbox();
  lightbox.classList.add('active');
  lightboxOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  lightboxOverlay.classList.remove('active');
  document.body.style.overflow = '';
  // Pause any playing video
  const vid = lightboxContent.querySelector('video');
  if (vid) vid.pause();
}

function renderLightbox() {
  const item = galleryMedia[lightboxIndex];
  if (!item) return;
  if (item.type === 'video') {
    lightboxContent.innerHTML = `<video src="${item.src}" controls autoplay muted loop playsinline poster="${item.poster}"></video>`;
  } else {
    lightboxContent.innerHTML = `<img src="${item.src}" alt="${item.alt || ''}" />`;
  }
  lightboxCounter.textContent = `${lightboxIndex + 1} / ${galleryMedia.length}`;
}

function lightboxNav(delta) {
  const vid = lightboxContent.querySelector('video');
  if (vid) vid.pause();
  lightboxIndex = (lightboxIndex + galleryMedia.length + delta) % galleryMedia.length;
  renderLightbox();
}

// Click slides to open lightbox
slides.forEach((slide, i) => {
  slide.addEventListener('click', () => openLightbox(i));
  slide.style.cursor = 'pointer';
});

document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
document.getElementById('lightboxOverlay')?.addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev')?.addEventListener('click', (e) => { e.stopPropagation(); lightboxNav(-1); });
document.getElementById('lightboxNext')?.addEventListener('click', (e) => { e.stopPropagation(); lightboxNav(1); });

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxNav(-1);
  if (e.key === 'ArrowRight') lightboxNav(1);
});


// ── Animated Impact Numbers ───────────────────────────────────
function animateNumber(el, target) {
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

const numObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      animateNumber(el, target);
      numObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.impact-num').forEach(el => numObserver.observe(el));


// ── Contact Form with EmailJS ─────────────────────────────────
async function handleContactForm(e) {
  e.preventDefault();

  const btn = document.getElementById('submitBtn');
  const form = document.getElementById('contactForm');

  btn.disabled = true;
  btn.textContent = 'Sending…';

  const templateParams = {
    from_name:  document.getElementById('fromName').value,
    from_email: document.getElementById('fromEmail').value,
    interest:   document.getElementById('interest').value || 'Not specified',
    message:    document.getElementById('message').value,
    to_email:   'anhadparashar07@gmail.com'
  };

  try {
    if (typeof emailjs === 'undefined') {
      throw new Error('EmailJS SDK not loaded. Please check your internet connection.');
    }
    if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
      throw new Error('EmailJS is not configured yet. Please add your Service ID, Template ID and Public Key in script.js.');
    }
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
    showToast('🌱 Message sent! We\'ll get back to you soon.');
    form.reset();
  } catch (err) {
    console.error('EmailJS error:', err);
    showToast('❌ ' + (err.message || 'Could not send message. Please try again.'));
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send Message 🌱';
  }
}


// ── Smooth Entrance on Load ───────────────────────────────────
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('visible'));
  }, 100);
});