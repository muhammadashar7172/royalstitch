const SITE_KEY = 'royalstitch_site_content_v1';

/* ============================================================
   Mobile navigation
   ============================================================ */
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navLinks');
const navBackdrop = document.querySelector('.nav-backdrop');
const mobileMenuQuery = window.matchMedia('(min-width: 900px)');

function setMenu(open, restoreFocus) {
  document.body.classList.toggle('nav-open', open);
  if (menuButton) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open && restoreFocus) menuButton.focus();
  }
  if (navBackdrop) navBackdrop.setAttribute('aria-hidden', String(!open));
}

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    setMenu(!document.body.classList.contains('nav-open'));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });

  if (navBackdrop) navBackdrop.addEventListener('click', () => setMenu(false));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
      setMenu(false, true);
    }
  });

  const closeOnDesktop = event => { if (event.matches) setMenu(false); };
  if (mobileMenuQuery.addEventListener) mobileMenuQuery.addEventListener('change', closeOnDesktop);
  else if (mobileMenuQuery.addListener) mobileMenuQuery.addListener(closeOnDesktop);
}

/* ============================================================
   Sticky header state
   ============================================================ */
const siteHeader = document.querySelector('.site-header');
function updateHeaderState() {
  if (siteHeader) siteHeader.classList.toggle('scrolled', window.scrollY > 16);
}
updateHeaderState();
window.addEventListener('scroll', updateHeaderState, { passive: true });

/* ============================================================
   Site content (kept in sync with the admin dashboard)
   ============================================================ */
const defaultContent = {
  brand: 'RoyalStitch',
  announcement: 'Premium lace & embroidery manufacturing • Custom and bulk orders welcome',
  heroEyebrow: 'PREMIUM LACE & EMBROIDERY',
  heroTitle: 'Beautiful Details.',
  heroEmphasis: 'Exceptional Craft.',
  heroCopy: 'Premium-quality laces, intricate embroidery and custom textile designs, crafted with precision in our own manufacturing setup.',
  heroNote: 'Your design|our craft.',
  heroImage: 'assets/embroidery-hero.jpg',
  collectionsTitle: 'Made to make you stand out.',
  collectionsIntro: 'Explore fine details, rich textures and designs for your next creation.',
  manufacturingTitle: 'Made with care.|Finished with precision.',
  manufacturingCopy: 'See how our machines and experienced team turn thread and fabric into beautiful details.',
  customTitle: "Let's create something|beautiful together.",
  customCopy: 'Tell us what you need, share a reference image, and ask for a custom or wholesale quote.',
  collections: [
    {title:'Lace Collection', category:'01 / LACE', desc:'Elegant trims for every style', image:'assets/collection-1.jpg'},
    {title:'Embroidery', category:'02 / DETAIL', desc:'Intricate designs, rich finish', image:'assets/collection-2.jpg'},
    {title:'Trims & Borders', category:'03 / FINISHING', desc:'The finishing touch', image:'assets/collection-3.jpg'},
    {title:'Custom Designs', category:'04 / MADE FOR YOU', desc:'Your idea, brought to life', image:'assets/collection-4.jpg'}
  ]
};

function loadSiteContent() {
  try {
    const saved = JSON.parse(localStorage.getItem(SITE_KEY) || '{}');
    return {...defaultContent, ...saved, collections: Array.isArray(saved.collections) ? saved.collections : defaultContent.collections};
  } catch (_) { return defaultContent; }
}

function applySiteContent() {
  const c = loadSiteContent();
  const setText = (selector, text) => { const el = document.querySelector(selector); if (el && text != null) el.textContent = text; };
  setText('.brand strong', c.brand);
  setText('.announcement', c.announcement);
  const heroEyebrow = document.querySelector('.hero .eyebrow');
  if (heroEyebrow) heroEyebrow.textContent = c.heroEyebrow;
  const heroH1 = document.querySelector('.hero h1');
  if (heroH1) heroH1.innerHTML = `${escapeHTML(c.heroTitle)}<br><em>${escapeHTML(c.heroEmphasis)}</em>`;
  setText('.hero-copy', c.heroCopy);
  const note = document.querySelector('.hero-note');
  if (note) note.innerHTML = escapeHTML(c.heroNote.split('|')[0] || '') + '<br><em>' + escapeHTML(c.heroNote.split('|')[1] || '') + '</em>';
  const heroImage = document.querySelector('.hero-image');
  if (heroImage && c.heroImage) heroImage.style.backgroundImage = `url("${c.heroImage}")`;
  setText('.section-heading h2', c.collectionsTitle);
  setText('.section-heading .muted', c.collectionsIntro);
  const factoryTitle = document.querySelector('.factory-copy h2');
  if (factoryTitle) factoryTitle.innerHTML = c.manufacturingTitle.split('|').map(escapeHTML).join('<br>');
  setText('.factory-copy > p:not(.eyebrow)', c.manufacturingCopy);
  const customTitle = document.querySelector('.custom-inner h2');
  if (customTitle) customTitle.innerHTML = c.customTitle.split('|').map((v,i)=>i===1?'<em>'+escapeHTML(v)+'</em>':escapeHTML(v)).join('<br>');
  setText('.custom-inner > div > p:last-child', c.customCopy);
  const grid = document.querySelector('.collection-grid');
  if (grid) {
    grid.innerHTML = c.collections.map((item, i) => `
      <a class="collection-card" href="#custom">
        <img src="${escapeAttr(item.image || '')}" alt="${escapeAttr(item.title || 'Collection')}" loading="lazy" decoding="async">
        <span class="card-overlay" aria-hidden="true"></span>
        <span class="collection-info"><small>${escapeHTML(item.category || String(i+1).padStart(2,'0'))}</small><strong>${escapeHTML(item.title || 'Collection')}</strong><em>${escapeHTML(item.desc || '')} ↗</em></span>
      </a>`).join('');
  }
}
function escapeHTML(value) { return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
function escapeAttr(value) { return escapeHTML(value); }
applySiteContent();

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

/* ============================================================
   Scroll spy — highlights the section currently in view
   ============================================================ */
const spyLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const spySections = [...new Set(spyLinks.map(link => link.getAttribute('href')))]
  .map(hash => document.querySelector(hash))
  .filter(Boolean);

if ('IntersectionObserver' in window && spySections.length) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const hash = '#' + entry.target.id;
      spyLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === hash && !link.classList.contains('nav-cta')));
    });
  }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
  spySections.forEach(section => spy.observe(section));
}

/* ============================================================
   Gentle reveal-on-scroll (skipped for reduced motion)
   ============================================================ */
function initReveal() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const items = [...document.querySelectorAll(
    '.benefits article,.section-heading,.collection-card,.factory-panel,.why-panel,.custom-inner>div,.quote-form,.footer-main'
  )];
  if (!items.length) return;

  items.forEach(el => {
    const siblings = el.parentElement ? [...el.parentElement.children] : [el];
    const index = Math.min(siblings.indexOf(el), 5);
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', (index * 70) + 'ms');
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

  items.forEach(el => observer.observe(el));
}
initReveal();

/* ============================================================
   Quote form — opens WhatsApp with the request
   Add your number (country code + digits only), e.g. 923001234567
   ============================================================ */
const WHATSAPP_NUMBER = '';
const quoteForm = document.querySelector('#quoteForm');

if (WHATSAPP_NUMBER) {
  const whatsappLink = document.querySelector('#whatsappLink');
  if (whatsappLink) whatsappLink.href = 'https://wa.me/' + WHATSAPP_NUMBER;
}

if (quoteForm) quoteForm.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    'Hello ' + loadSiteContent().brand + ', I would like to request a quote.',
    'Name: ' + (form.get('name') || ''),
    'Interested in: ' + (form.get('interest') || ''),
    'Details: ' + (form.get('details') || 'Please contact me with more information.')
  ].join('\n');
  if (!WHATSAPP_NUMBER) {
    alert('Form is ready! Add your WhatsApp number in script.js (WHATSAPP_NUMBER variable) to receive quote requests.');
    return;
  }
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
});
