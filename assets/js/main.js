/**
 * SKS CONS LTD — Interactive UI, Hero Switcher, Mobile Drawer, Accordions & Cookie Banner
 */
(function () {
  // 1. Sticky Header Scroll Shadow
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Slide-in Drawer
  const openBtn = document.getElementById('menu-open-btn');
  const closeBtn = document.getElementById('menu-close-btn');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.hidden = false;
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
      if (closeBtn) closeBtn.focus();
    });
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (openBtn) {
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.focus();
    }
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!drawer.classList.contains('is-open')) {
        drawer.hidden = true;
        backdrop.hidden = true;
      }
    }, 300);
  }

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  // 3. Home Hero Switcher (Heating / Cooling / Plumbing)
  const hero = document.getElementById('hero-section');
  const switcherBtns = document.querySelectorAll('.hero-switcher__btn');
  if (hero && switcherBtns.length) {
    const heroStates = {
      heating: {
        eyebrow: 'Heating Specialists • East Kilbride & Glasgow',
        title: 'Reliable Heating &amp; Hot Water Systems Built for Scottish Winters',
        lead: 'From modern electric boilers, radiators and smart thermostats to underfloor heating and hot water cylinders, we install efficient non-gas heating tailored to your property.',
        ctaClass: 'btn btn--primary',
        img: 'assets/images/hero-heating.jpg',
        alt: 'Contemporary Scottish living room with sleek anthracite vertical radiator and warm ambient lighting',
        badgeLabel: 'Heating Installation',
        badgeText: 'Radiators • Underfloor • Hot Water'
      },
      cooling: {
        eyebrow: 'Air Conditioning • East Kilbride & Glasgow',
        title: 'Quiet, Energy-Efficient Air Conditioning for Homes &amp; Businesses',
        lead: 'Year-round climate control with sleek wall-mounted split and multi-split air-conditioning systems, keeping Glasgow homes, offices and retail spaces comfortable.',
        ctaClass: 'btn btn--cyan',
        img: 'assets/images/hero-cooling.jpg',
        alt: 'Bright Glasgow open-plan home office with a sleek white wall-mounted split air conditioning unit',
        badgeLabel: 'Cooling &amp; Climate',
        badgeText: 'Split Systems • Offices • Homes'
      },
      plumbing: {
        eyebrow: 'Plumbing Installation • East Kilbride & Glasgow',
        title: 'Clean, Dependable Plumbing for Kitchens, Bathrooms &amp; Commercial Sites',
        lead: 'Full first-fix and second-fix plumbing, pipework upgrades, unvented cylinders, taps, showers and leak diagnostics delivered with tidy workmanship.',
        ctaClass: 'btn btn--primary',
        img: 'assets/images/hero-plumbing.jpg',
        alt: 'Modern UK bathroom and utility cupboard with neat copper and PEX manifold pipework',
        badgeLabel: 'Plumbing Works',
        badgeText: 'Bathrooms • Pipework • Cylinders'
      }
    };

    const eyebrowEl = document.getElementById('hero-eyebrow');
    const titleEl = document.getElementById('hero-title');
    const leadEl = document.getElementById('hero-lead');
    const quoteBtn = document.getElementById('hero-quote-btn');
    const imgEl = document.getElementById('hero-image');
    const badgeLabelEl = document.getElementById('hero-badge-label');
    const badgeTextEl = document.getElementById('hero-badge-text');

    switcherBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-mode');
        const state = heroStates[mode];
        if (!state) return;

        switcherBtns.forEach((b) => b.setAttribute('aria-selected', 'false'));
        btn.setAttribute('aria-selected', 'true');
        hero.setAttribute('data-theme', mode);

        if (eyebrowEl) eyebrowEl.textContent = state.eyebrow;
        if (titleEl) titleEl.innerHTML = state.title;
        if (leadEl) leadEl.textContent = state.lead;
        if (quoteBtn) quoteBtn.className = state.ctaClass;
        if (badgeLabelEl) badgeLabelEl.innerHTML = state.badgeLabel;
        if (badgeTextEl) badgeTextEl.textContent = state.badgeText;

        if (imgEl) {
          imgEl.style.opacity = '0.25';
          setTimeout(() => {
            imgEl.src = state.img;
            imgEl.alt = state.alt;
            imgEl.style.opacity = '1';
          }, 150);
        }
      });
    });
  }

  // 4. FAQ Accordions
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  // 5. Scroll Reveal Animations
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // 6. UK GDPR Cookie Consent Banner
  const cookieBanner = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('cookie-accept');
  const essentialBtn = document.getElementById('cookie-essential');

  if (cookieBanner) {
    const savedConsent = localStorage.getItem('sks_cookie_consent');
    if (!savedConsent) {
      cookieBanner.hidden = false;
    }

    const saveConsent = (value) => {
      localStorage.setItem('sks_cookie_consent', value);
      cookieBanner.hidden = true;
    };

    if (acceptBtn) acceptBtn.addEventListener('click', () => saveConsent('all'));
    if (essentialBtn) essentialBtn.addEventListener('click', () => saveConsent('essential'));
  }
})();
