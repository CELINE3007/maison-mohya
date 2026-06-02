// Maison Mohya — configuration Tailwind partagée + interactions
tailwind.config = {
  theme: {
    extend: {
      colors: {
        cream: '#FAF4EF',     // blanc cassé chaud
        sand: '#EADBCB',      // beige sable
        powder: '#EBD0CB',    // rose poudré
        rose: '#D9A9A0',      // rose profond
        chestnut: '#8C6157',  // châtaigne
        cocoa: '#3F302B',     // texte chaud profond
        gold: '#C8A46A',      // or discret (accent)
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      letterSpacing: { luxe: '0.28em' },
    },
  },
};

// Interactions initialisées au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
  // Révélation au scroll (fade-up + blur)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Nav flottante — fond plus dense au scroll
  const nav = document.getElementById('floatNav');
  if (nav) {
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40), { passive: true });
  }

  // Menu mobile — morph hamburger → croix + overlay
  const burger = document.getElementById('burger');
  const overlay = document.getElementById('mobileOverlay');
  if (burger && overlay) {
    const toggle = (open) => {
      burger.classList.toggle('is-open', open);
      overlay.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', () => toggle(!burger.classList.contains('is-open')));
    overlay.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false)));
  }

  // Roue de bulles — pause au survol
  const wheel = document.getElementById('bubbleWheel');
  if (wheel) {
    wheel.addEventListener('mouseenter', () => wheel.style.animationPlayState = 'paused');
    wheel.addEventListener('mouseleave', () => wheel.style.animationPlayState = 'running');
  }

  // Slider d'avis
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  if (slides.length) {
    let current = 0;
    const show = (i) => {
      slides.forEach((s, idx) => s.classList.toggle('hidden', idx !== i));
      dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
      current = i;
    };
    dots.forEach((d) => d.addEventListener('click', () => show(parseInt(d.dataset.go))));
    setInterval(() => show((current + 1) % slides.length), 6000);
  }

  // FAQ accordéon
  document.querySelectorAll('.faq-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // Hero + éventail : déclenchement à l'apparition
  const heroPanel = document.querySelector('.hero-panel');
  const fan = document.querySelector('.fan');
  requestAnimationFrame(() => {
    setTimeout(() => {
      if (heroPanel) heroPanel.classList.add('ready');
      if (fan) fan.classList.add('ready');
    }, 200);
  });

  // Parallaxe doux des images flottantes
  const floats = document.querySelectorAll('[data-parallax]');
  if (floats.length) {
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      floats.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.1;
        const rect = el.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
        el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  // Slider avant / après
  document.querySelectorAll('.ba-slider').forEach((slider) => {
    const after = slider.querySelector('.ba-after');
    const inner = slider.querySelector('.ba-after-inner');
    const handle = slider.querySelector('.ba-handle');
    // L'image "après" doit toujours faire la largeur du cadre pour rester alignée sur "avant"
    const sizeInner = () => { if (inner) inner.style.width = slider.getBoundingClientRect().width + 'px'; };
    sizeInner();
    window.addEventListener('resize', sizeInner, { passive: true });
    const setPos = (clientX) => {
      const rect = slider.getBoundingClientRect();
      let x = (clientX - rect.left) / rect.width;
      x = Math.max(0, Math.min(1, x));
      after.style.width = (x * 100) + '%';
      handle.style.left = (x * 100) + '%';
    };
    let dragging = false;
    const start = () => dragging = true;
    const end = () => dragging = false;
    slider.addEventListener('mousedown', (e) => { dragging = true; setPos(e.clientX); });
    window.addEventListener('mousemove', (e) => { if (dragging) setPos(e.clientX); });
    window.addEventListener('mouseup', end);
    slider.addEventListener('touchstart', (e) => { dragging = true; setPos(e.touches[0].clientX); }, { passive: true });
    slider.addEventListener('touchmove', (e) => { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
    slider.addEventListener('touchend', end);
  });

  // Carousel avis (flèches)
  const track = document.querySelector('.rev-track');
  if (track) {
    const cards = track.querySelectorAll('.rev-card');
    let idx = 0;
    const go = (i) => {
      idx = (i + cards.length) % cards.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
    };
    const prev = document.querySelector('[data-rev-prev]');
    const next = document.querySelector('[data-rev-next]');
    if (prev) prev.addEventListener('click', () => go(idx - 1));
    if (next) next.addEventListener('click', () => go(idx + 1));
    setInterval(() => go(idx + 1), 6500);
  }
});
