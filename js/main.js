document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  const toggleBtn = document.querySelector('.hamburger-btn');
  const drawer = document.querySelector('.mobile-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
  const video = document.querySelector('.hero-video');
  const videoBtn = document.querySelector('.video-control-btn');
  if (video && videoBtn) {
    videoBtn.addEventListener('click', () => {
      if (video.paused) { video.play(); videoBtn.innerHTML = '&#10074;&#10074;'; }
      else { video.pause(); videoBtn.innerHTML = '&#9658;'; }
    });
  }
  const glideEls = document.querySelectorAll('.glide-in');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    glideEls.forEach(el => obs.observe(el));
  } else { glideEls.forEach(el => el.classList.add('in-view')); }

  document.querySelectorAll('.stat-counter').forEach(el => {
    const target = parseInt(el.dataset.target || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (!target) return;
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 24));
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { el.textContent = target + suffix; clearInterval(t); }
      else { el.textContent = cur + suffix; }
    }, 28);
  });

  const typeEl = document.querySelector('.dynamic-typewriter');
  if (typeEl) {
    let phrases = ['Wholesale Kundan & Bridal Sets', 'Retail Festive Jhumkas & Bangles', 'Antique Matte Polish SKUs'];
    try { if (typeEl.dataset.phrases) phrases = JSON.parse(typeEl.dataset.phrases); } catch (e) {}
    let p = 0, c = 0, del = false;
    const tick = () => {
      const ph = phrases[p];
      if (!del) {
        c++; typeEl.textContent = ph.slice(0, c);
        if (c === ph.length) { del = true; setTimeout(tick, 1800); return; }
        setTimeout(tick, 55);
      } else {
        c--; typeEl.textContent = ph.slice(0, c);
        if (c === 0) { del = false; p = (p + 1) % phrases.length; setTimeout(tick, 280); return; }
        setTimeout(tick, 32);
      }
    };
    tick();
  }

  // Search + Filter Rail + Wholesale Quote List Builder (Zero Pricing)
  const searchInput = document.getElementById('skuSearch');
  const filterBtns = document.querySelectorAll('.filter-pill');
  const filterCards = document.querySelectorAll('[data-category]');
  let activeCat = 'all';
  const applyFilters = () => {
    const q = (searchInput?.value || '').trim().toLowerCase();
    filterCards.forEach(card => {
      const catOk = activeCat === 'all' || card.dataset.category === activeCat;
      const txt = card.innerText.toLowerCase();
      const qOk = !q || txt.includes(q);
      const show = catOk && qOk;
      card.style.display = show ? '' : 'none';
      if (show) card.classList.add('in-view');
    });
  };
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCat = btn.dataset.filter;
        applyFilters();
      });
    });
  }
  if (searchInput) searchInput.addEventListener('input', applyFilters);

  const selectedSkus = new Set();
  const quoteCountEl = document.getElementById('quoteCount');
  const quoteSendEl = document.getElementById('quoteSendBtn');
  const refreshQuoteBar = () => {
    if (quoteCountEl) {
      quoteCountEl.textContent = selectedSkus.size === 0
        ? 'Select SKUs below to build a custom quote request'
        : `${selectedSkus.size} SKU(s) queued: ${Array.from(selectedSkus).join(', ')}`;
    }
    if (quoteSendEl) {
      const listTxt = selectedSkus.size ? Array.from(selectedSkus).join(', ') : 'General Wholesale & Retail Catalogue';
      quoteSendEl.href = `https://wa.me/917003034451?text=${encodeURIComponent(`Hi Shree Radhika Fashion Kolkata, please share stock availability & MOQ quote details for: ${listTxt}`)}`;
    }
  };
  document.querySelectorAll('.quote-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sku = btn.dataset.sku;
      if (!sku) return;
      if (selectedSkus.has(sku)) {
        selectedSkus.delete(sku);
        btn.classList.remove('selected');
        btn.textContent = `+ Add ${sku} to Quote List`;
      } else {
        selectedSkus.add(sku);
        btn.classList.add('selected');
        btn.textContent = `✓ Added ${sku} to Quote`;
      }
      refreshQuoteBar();
    });
  });
  refreshQuoteBar();

  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('buyerName')?.value.trim() || 'Buyer';
      const phone = document.getElementById('buyerPhone')?.value.trim() || '';
      const mode = document.getElementById('buyerMode')?.value || 'Wholesale Trade Order';
      const skus = document.getElementById('buyerSkus')?.value.trim() || 'Bridal & Daily SKUs';
      const msg = encodeURIComponent(`Hi Shree Radhika Fashion Kolkata,\nName/Store: ${name}\nPhone: ${phone}\nBuyer Type: ${mode}\nSKUs & Qty Interest: ${skus}`);
      window.open(`https://wa.me/917003034451?text=${msg}`, '_blank', 'noopener');
    });
  }
});
