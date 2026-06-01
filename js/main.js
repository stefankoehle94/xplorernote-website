/* XPLORERNOTE — Main JS */

/* ---- Nav scroll shadow ---- */
const nav = document.querySelector('.site-nav');
const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---- Mobile nav toggle ---- */
const toggle = document.querySelector('.nav-toggle');
const mobileNav = document.querySelector('.nav-mobile');
toggle?.addEventListener('click', () => {
  const open = toggle.classList.toggle('open');
  mobileNav?.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

/* Close mobile nav on link click */
mobileNav?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    toggle?.classList.remove('open');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ---- Mark active nav link ---- */
const path = window.location.pathname.replace(/\/$/, '') || '/';
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
  const href = a.getAttribute('href').replace(/\/$/, '') || '/';
  if (href === path || (href !== '/' && path.startsWith(href))) {
    a.classList.add('active');
  }
});

/* ---- Lightbox ---- */
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const lb = {
    img:     lightbox.querySelector('.lightbox-img'),
    caption: lightbox.querySelector('.lightbox-caption'),
    close:   lightbox.querySelector('.lightbox-close'),
    prev:    lightbox.querySelector('.lightbox-prev'),
    next:    lightbox.querySelector('.lightbox-next'),
    items:   [],
    idx:     0,
  };

  const show = idx => {
    lb.idx = (idx + lb.items.length) % lb.items.length;
    const item = lb.items[lb.idx];
    lb.img.src = item.dataset.full || item.querySelector('img')?.src || '';
    lb.caption.textContent = item.dataset.caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const hide = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lb.img.src = '';
  };

  document.querySelectorAll('.portfolio-item').forEach((item, i) => {
    lb.items.push(item);
    item.addEventListener('click', () => show(i));
  });

  lb.close?.addEventListener('click', hide);
  lb.prev?.addEventListener('click', () => show(lb.idx - 1));
  lb.next?.addEventListener('click', () => show(lb.idx + 1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) hide(); });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') hide();
    if (e.key === 'ArrowLeft') show(lb.idx - 1);
    if (e.key === 'ArrowRight') show(lb.idx + 1);
  });
}

/* ---- Contact form (Formspree) ---- */
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const success = document.querySelector('.form-success');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        form.reset();
        form.style.display = 'none';
        if (success) success.style.display = 'block';
      } else {
        btn.textContent = 'Try again';
        btn.disabled = false;
      }
    } catch {
      btn.textContent = 'Try again';
      btn.disabled = false;
    }
  });
}
