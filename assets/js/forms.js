/**
 * SKS CONS LTD — Form Validation, Spam Protection & Multi-Step Quote Form
 * Submits to selvamuk2026@gmail.com via FormSubmit with mailto fallback
 */
(function () {
  const TARGET_EMAIL = 'selvamuk2026@gmail.com';
  const PAGE_LOAD_TIME = Date.now();

  function setFieldError(input, message) {
    if (!input) return;
    input.setAttribute('aria-invalid', 'true');
    const errorEl = document.getElementById(input.id + '-error');
    if (errorEl) errorEl.textContent = message;
  }

  function clearFieldError(input) {
    if (!input) return;
    input.removeAttribute('aria-invalid');
    const errorEl = document.getElementById(input.id + '-error');
    if (errorEl) errorEl.textContent = '';
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  function isValidUKPhone(val) {
    const digits = val.replace(/[\s\-()]/g, '');
    return /^(\+44|0)\d{9,10}$/.test(digits);
  }

  function isSpamSubmission(form) {
    const honeypot = form.querySelector('input[name="website_url"]');
    if (honeypot && honeypot.value.trim() !== '') return true;
    if (Date.now() - PAGE_LOAD_TIME < 2500) return true;
    return false;
  }

  function buildMailtoFallback(subject, formData) {
    const lines = [];
    formData.forEach((value, key) => {
      if (key.startsWith('_') || key === 'website_url' || value instanceof File) return;
      if (String(value).trim()) lines.push(`${key}: ${value}`);
    });
    return `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  }

  async function submitToEndpoint(form, statusEl, subject) {
    const formData = new FormData(form);
    formData.append('_subject', subject);
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');

    statusEl.innerHTML = '<div class="alert alert--info">Sending your enquiry, please wait...</div>';

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        statusEl.innerHTML = `
          <div class="alert alert--success" role="status">
            <strong>Thank you!</strong> Your enquiry has been sent to SKS CONS LTD (${TARGET_EMAIL}). We will respond as soon as possible. For urgent enquiries, please call <a href="tel:+447918024964">07918 024964</a>.
          </div>
        `;
        form.reset();
        const preview = document.getElementById('photo-preview');
        if (preview) preview.innerHTML = '';
      } else {
        throw new Error('Endpoint returned non-OK status');
      }
    } catch (_err) {
      const mailtoHref = buildMailtoFallback(subject, formData);
      statusEl.innerHTML = `
        <div class="alert alert--info" role="status">
          <strong>Almost there:</strong> Direct web submission is unavailable in this preview or offline environment.
          <a href="${mailtoHref}" class="btn btn--primary" style="margin-top:10px; display:inline-flex;">Open Email App to Send Enquiry</a>
          <p style="margin:10px 0 0; font-size:0.9rem;">Or call/WhatsApp us directly on <a href="tel:+447918024964">07918 024964</a>.</p>
        </div>
      `;
    }
  }

  // =========================================================================
  // 1. Contact Form (contact.html)
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const statusEl = document.getElementById('contact-status');
      if (isSpamSubmission(contactForm)) return;

      let valid = true;
      const name = document.getElementById('c-name');
      const phone = document.getElementById('c-phone');
      const email = document.getElementById('c-email');
      const message = document.getElementById('c-message');
      const gdpr = document.getElementById('c-gdpr');

      [name, phone, email, message, gdpr].forEach(clearFieldError);

      if (!name.value.trim()) {
        setFieldError(name, 'Please enter your name.');
        valid = false;
      }
      if (!isValidUKPhone(phone.value)) {
        setFieldError(phone, 'Please enter a valid UK phone number (e.g. 07918 024964).');
        valid = false;
      }
      if (!isValidEmail(email.value)) {
        setFieldError(email, 'Please enter a valid email address.');
        valid = false;
      }
      if (message.value.trim().length < 10) {
        setFieldError(message, 'Please provide a brief description of your enquiry.');
        valid = false;
      }
      if (!gdpr.checked) {
        setFieldError(gdpr, 'Please confirm you consent to us processing your enquiry.');
        valid = false;
      }

      if (!valid) {
        statusEl.innerHTML = '<div class="alert alert--error" role="alert">Please check the highlighted fields below.</div>';
        return;
      }

      submitToEndpoint(contactForm, statusEl, 'New Contact Enquiry — SKS CONS LTD');
    });
  }

  // =========================================================================
  // 2. Multi-Step Quote Form (quote.html)
  // =========================================================================
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    const steps = Array.from(quoteForm.querySelectorAll('.quote-step'));
    const stepperItems = Array.from(document.querySelectorAll('.stepper__item'));
    const statusEl = document.getElementById('quote-status');
    let currentStep = 0;

    function showStep(index) {
      currentStep = index;
      steps.forEach((step, i) => {
        step.hidden = i !== index;
      });
      stepperItems.forEach((item, i) => {
        item.classList.toggle('is-active', i === index);
        item.classList.toggle('is-done', i < index);
      });
      statusEl.innerHTML = '';
    }

    function validateStep(index) {
      statusEl.innerHTML = '';
      if (index === 0) {
        const selected = quoteForm.querySelector('input[name="service"]:checked');
        if (!selected) {
          statusEl.innerHTML = '<div class="alert alert--error" role="alert">Please select a service to continue.</div>';
          return false;
        }
      }
      if (index === 1) {
        const selected = quoteForm.querySelector('input[name="property_type"]:checked');
        if (!selected) {
          statusEl.innerHTML = '<div class="alert alert--error" role="alert">Please select a property type to continue.</div>';
          return false;
        }
      }
      if (index === 2) {
        const postcode = document.getElementById('q-postcode');
        const details = document.getElementById('q-details');
        clearFieldError(postcode);
        clearFieldError(details);
        let ok = true;
        if (!postcode.value.trim()) {
          setFieldError(postcode, 'Please enter your postcode or area (e.g. G75 9JR).');
          ok = false;
        }
        if (details.value.trim().length < 10) {
          setFieldError(details, 'Please describe the work you need (at least 10 characters).');
          ok = false;
        }
        return ok;
      }
      if (index === 3) {
        const name = document.getElementById('q-name');
        const phone = document.getElementById('q-phone');
        const email = document.getElementById('q-email');
        const gdpr = document.getElementById('q-gdpr');
        [name, phone, email, gdpr].forEach(clearFieldError);
        let ok = true;
        if (!name.value.trim()) {
          setFieldError(name, 'Please enter your full name.');
          ok = false;
        }
        if (!isValidUKPhone(phone.value)) {
          setFieldError(phone, 'Please enter a valid UK phone number.');
          ok = false;
        }
        if (!isValidEmail(email.value)) {
          setFieldError(email, 'Please enter a valid email address.');
          ok = false;
        }
        if (!gdpr.checked) {
          setFieldError(gdpr, 'Please tick the UK GDPR consent box.');
          ok = false;
        }
        return ok;
      }
      return true;
    }

    quoteForm.querySelectorAll('[data-next]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (validateStep(currentStep) && currentStep < steps.length - 1) {
          showStep(currentStep + 1);
        }
      });
    });

    quoteForm.querySelectorAll('[data-prev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (currentStep > 0) showStep(currentStep - 1);
      });
    });

    // Photo Upload Preview & Validation
    const photoInput = document.getElementById('q-photos');
    const photoPreview = document.getElementById('photo-preview');
    if (photoInput && photoPreview) {
      photoInput.addEventListener('change', () => {
        photoPreview.innerHTML = '';
        const files = Array.from(photoInput.files || []).slice(0, 4);
        files.forEach((file) => {
          if (!file.type.startsWith('image/')) return;
          if (file.size > 5 * 1024 * 1024) {
            const warn = document.createElement('p');
            warn.className = 'form-error';
            warn.textContent = `${file.name} exceeds 5MB limit.`;
            photoPreview.appendChild(warn);
            return;
          }
          const chip = document.createElement('div');
          chip.style.cssText = 'display:inline-flex;align-items:center;gap:8px;padding:6px 10px;border:1px solid #CBD5E1;border-radius:8px;margin:4px 6px 0 0;font-size:0.85rem;';
          chip.textContent = `${file.name} (${Math.round(file.size / 1024)} KB)`;
          photoPreview.appendChild(chip);
        });
      });
    }

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSpamSubmission(quoteForm)) return;
      if (!validateStep(3)) return;
      submitToEndpoint(quoteForm, statusEl, 'New Quote Request — SKS CONS LTD');
    });

    showStep(0);
  }
})();
