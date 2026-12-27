/**
 * SKS CONS LTD — Reusable Header, Mobile Drawer, Bottom Bar, Footer & Cookie Banner
 */
(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const isCurrent = (href) => (currentPage === href ? 'aria-current="page"' : '');

  const headerMount = document.getElementById('site-header-mount');
  if (headerMount) {
    headerMount.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar__inner">
          <span>Serving East Kilbride, Glasgow &amp; surrounding areas</span>
          <div class="top-bar__links">
            <a href="tel:+447918024964">Call: 07918 024964</a>
            <a href="https://wa.me/447918024964?text=Hello%20SKS%20CONS%20LTD%2C%20I%20would%20like%20to%20request%20a%20quote." target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
            <a href="mailto:selvamuk2026@gmail.com">selvamuk2026@gmail.com</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="site-header">
        <div class="container header__inner">
          <a href="index.html" class="brand-logo" aria-label="SKS CONS LTD Home">
            <img src="assets/images/favicon.svg" alt="" class="brand-logo__mark" width="46" height="46">
            <span class="brand-logo__text">
              <span class="brand-logo__name">SKS CONS LTD</span>
              <span class="brand-logo__sub">Plumbing • Heating • Air Con</span>
            </span>
          </a>

          <nav class="desktop-nav" aria-label="Primary Navigation">
            <div class="nav-item">
              <a href="index.html" class="nav-link" ${isCurrent('index.html')}>Home</a>
            </div>
            <div class="nav-item">
              <a href="services.html" class="nav-link" ${isCurrent('services.html')}>
                Services
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </a>
              <div class="nav-dropdown" role="menu">
                <a href="services.html">All Services Overview</a>
                <a href="plumbing.html">Plumbing</a>
                <a href="heating.html">Heating Systems</a>
                <a href="air-conditioning.html">Air Conditioning</a>
                <a href="ventilation.html">Ventilation</a>
                <a href="domestic.html">Domestic Services</a>
                <a href="commercial.html">Commercial Services</a>
                <a href="maintenance.html">Maintenance &amp; Repairs</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="about.html" class="nav-link" ${isCurrent('about.html')}>About</a>
            </div>
            <div class="nav-item">
              <a href="projects.html" class="nav-link" ${isCurrent('projects.html')}>Projects</a>
            </div>
            <div class="nav-item">
              <a href="areas.html" class="nav-link" ${isCurrent('areas.html')}>Areas</a>
            </div>
            <div class="nav-item">
              <a href="faqs.html" class="nav-link" ${isCurrent('faqs.html')}>FAQs</a>
            </div>
            <div class="nav-item">
              <a href="contact.html" class="nav-link" ${isCurrent('contact.html')}>Contact</a>
            </div>
          </nav>

          <div class="header__actions">
            <a href="tel:+447918024964" class="btn btn--outline-dark">07918 024964</a>
            <a href="quote.html" class="btn btn--primary">Get a Free Quote</a>
          </div>

          <button type="button" class="menu-toggle" id="menu-open-btn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </header>

      <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop" hidden></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation" aria-hidden="true" hidden>
        <div class="mobile-drawer__header">
          <span class="brand-logo__name">SKS CONS LTD</span>
          <button type="button" class="mobile-drawer__close" id="menu-close-btn" aria-label="Close navigation menu">&times;</button>
        </div>
        <nav class="mobile-drawer__nav" aria-label="Mobile links">
          <a href="index.html" ${isCurrent('index.html')}>Home</a>
          <a href="about.html" ${isCurrent('about.html')}>About Us</a>
          <div class="mobile-drawer__group-title">Services</div>
          <a href="services.html" ${isCurrent('services.html')}>Services Overview</a>
          <a href="plumbing.html" ${isCurrent('plumbing.html')}>Plumbing</a>
          <a href="heating.html" ${isCurrent('heating.html')}>Heating Systems</a>
          <a href="air-conditioning.html" ${isCurrent('air-conditioning.html')}>Air Conditioning</a>
          <a href="ventilation.html" ${isCurrent('ventilation.html')}>Ventilation</a>
          <a href="domestic.html" ${isCurrent('domestic.html')}>Domestic Services</a>
          <a href="commercial.html" ${isCurrent('commercial.html')}>Commercial Services</a>
          <a href="maintenance.html" ${isCurrent('maintenance.html')}>Maintenance &amp; Repairs</a>
          <div class="mobile-drawer__group-title">Company</div>
          <a href="projects.html" ${isCurrent('projects.html')}>Projects Gallery</a>
          <a href="areas.html" ${isCurrent('areas.html')}>Areas We Cover</a>
          <a href="faqs.html" ${isCurrent('faqs.html')}>FAQs</a>
          <a href="contact.html" ${isCurrent('contact.html')}>Contact Us</a>
        </nav>
        <div class="mobile-drawer__cta">
          <a href="quote.html" class="btn btn--primary">Get a Free Quote</a>
          <a href="tel:+447918024964" class="btn btn--navy">Call 07918 024964</a>
          <a href="https://wa.me/447918024964?text=Hello%20SKS%20CONS%20LTD%2C%20I%20would%20like%20to%20request%20a%20quote." target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp">WhatsApp Us</a>
        </div>
      </aside>
    `;
  }

  const footerMount = document.getElementById('site-footer-mount');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer__grid">
            <div>
              <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px;">
                <img src="assets/images/favicon.svg" alt="" width="44" height="44">
                <div>
                  <h3 style="margin-bottom:2px;">SKS CONS LTD</h3>
                  <span style="font-size:0.74rem; letter-spacing:0.1em; text-transform:uppercase; color:#22D3EE; font-weight:700;">Plumbing • Heating • Air Con</span>
                </div>
              </div>
              <p>Plumbing, heating and air-conditioning installation for homeowners, landlords and commercial premises across East Kilbride, Glasgow and surrounding areas.</p>
              <p>
                <strong>Phone / WhatsApp:</strong> <a href="tel:+447918024964" style="color:#fff;">07918 024964</a><br>
                <strong>Email:</strong> <a href="mailto:selvamuk2026@gmail.com" style="color:#fff;">selvamuk2026@gmail.com</a>
              </p>
            </div>
            <div>
              <h3>Services</h3>
              <ul class="footer-links">
                <li><a href="plumbing.html">Plumbing</a></li>
                <li><a href="heating.html">Heating Systems</a></li>
                <li><a href="air-conditioning.html">Air Conditioning</a></li>
                <li><a href="ventilation.html">Ventilation</a></li>
                <li><a href="domestic.html">Domestic Services</a></li>
                <li><a href="commercial.html">Commercial Services</a></li>
                <li><a href="maintenance.html">Maintenance &amp; Repairs</a></li>
              </ul>
            </div>
            <div>
              <h3>Quick Links</h3>
              <ul class="footer-links">
                <li><a href="about.html">About Us</a></li>
                <li><a href="projects.html">Projects Gallery</a></li>
                <li><a href="areas.html">Areas We Cover</a></li>
                <li><a href="faqs.html">FAQs</a></li>
                <li><a href="quote.html">Get a Free Quote</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3>Company &amp; Legal</h3>
              <ul class="footer-links">
                <li><a href="privacy-policy.html">Privacy Policy</a></li>
                <li><a href="cookie-policy.html">Cookie Policy</a></li>
                <li><a href="terms.html">Terms &amp; Conditions</a></li>
              </ul>
              <p style="margin-top:14px; font-size:0.86rem; line-height:1.5;">
                SKS CONS LTD<br>
                Company No: SC908273<br>
                Registered in Scotland<br>
                Registered office: 35 Juniper Avenue, East Kilbride, Glasgow, G75 9JR
              </p>
            </div>
          </div>
          <div class="footer__bottom">
            <span>&copy; <span id="footer-year">2026</span> SKS CONS LTD. Registered in Scotland (SC908273). All rights reserved.</span>
            <span>Registered office: 35 Juniper Avenue, East Kilbride, Glasgow, G75 9JR</span>
          </div>
        </div>
      </footer>

      <div class="cookie-banner" id="cookie-banner" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-desc" hidden>
        <h3 id="cookie-title" style="color:#fff; font-size:1.05rem; margin-bottom:6px;">Cookie Preferences</h3>
        <p id="cookie-desc" style="font-size:0.88rem; color:#CBD5E1; margin-bottom:0;">
          We use essential cookies to keep this website working reliably. Optional analytics cookies are only used if you accept them. Read our <a href="cookie-policy.html" style="color:#22D3EE;">Cookie Policy</a>.
        </p>
        <div class="cookie-banner__actions">
          <button type="button" class="btn btn--cyan" id="cookie-accept" style="min-height:42px; padding:8px 16px;">Accept All</button>
          <button type="button" class="btn btn--outline-light" id="cookie-essential" style="min-height:42px; padding:8px 16px;">Essential Only</button>
        </div>
      </div>
    `;
  }
})();
