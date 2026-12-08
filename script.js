(() => {
  'use strict';

  /* ==========================================================================
     Single Source of Truth — Change WHATSAPP_NUMBER in ONE place to update
     every wa.me link, CTA button, and displayed phone text across the page.
     ========================================================================== */
  const WHATSAPP_NUMBER = '5511995498989';

  const formatBrPhoneFromE164 = (e164) => {
    const clean = String(e164 || '').replace(/\D/g, '');
    const local = clean.startsWith('55') && clean.length >= 12 ? clean.slice(2) : clean;
    if (local.length === 11) {
      return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
    }
    if (local.length === 10) {
      return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
    }
    return local || '(11) 99549-8989';
  };

  const buildWaUrl = (messageText) => {
    const base = `https://wa.me/${WHATSAPP_NUMBER}`;
    const msg = typeof messageText === 'string' ? messageText.trim() : '';
    return msg ? `${base}?text=${encodeURIComponent(msg)}` : base;
  };

  /* Hydrate all WhatsApp display texts and links safely (never outputs null/undefined) */
  const formattedWhatsApp = formatBrPhoneFromE164(WHATSAPP_NUMBER);

  document.querySelectorAll('[data-wa-display]').forEach((el) => {
    if (formattedWhatsApp) {
      el.textContent = formattedWhatsApp;
    }
  });

  document.querySelectorAll('a[data-wa-link]').forEach((anchor) => {
    const customMsg = anchor.getAttribute('data-wa-text') || '';
    anchor.href = buildWaUrl(customMsg);
  });

  /* 1. Sticky Header Elevation + Zero-Reflow Mobile Sticky Bottom Bar (Only After Hero) */
  const header = document.getElementById('site-header');
  const heroSection = document.getElementById('topo');
  const mobileStickyBar = document.getElementById('mobile-sticky-bar');

  if (header) {
    const onHeaderScroll = () => {
      header.classList.toggle('is-scrolled', (window.scrollY || window.pageYOffset) > 12);
    };
    window.addEventListener('scroll', onHeaderScroll, { passive: true });
    onHeaderScroll();
  }

  if (mobileStickyBar && heroSection && 'IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          mobileStickyBar.classList.toggle('is-visible', pastHero);
          mobileStickyBar.setAttribute('aria-hidden', String(!pastHero));
        });
      },
      { threshold: 0.05 }
    );
    heroObserver.observe(heroSection);
  }

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* 3. Flavor Category Filter ("12 Sabores") */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const flavorCards = document.querySelectorAll('.flavor-card');
  const catalogCount = document.getElementById('catalog-count');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selected = tab.dataset.filter || 'todos';
      filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      let visibleCount = 0;
      flavorCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const show = selected === 'todos' || categories.includes(selected);
        card.classList.toggle('is-hidden', !show);
        if (show) visibleCount += 1;
      });

      if (catalogCount) {
        catalogCount.textContent = `Exibindo ${visibleCount} de ${flavorCards.length} sabores`;
      }
    });
  });

  /* 4. Interactive Partner Kit Gallery Switcher */
  const kitStageImg = document.getElementById('kit-stage-img');
  const kitStageBtn = document.getElementById('kit-stage-btn');
  const kitStageCaption = document.getElementById('kit-stage-caption');
  const kitThumbs = document.querySelectorAll('.kit-thumb');

  kitThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const src = thumb.dataset.kitSrc || '';
      const title = thumb.dataset.kitTitle || 'Item do Kit Parceiro Amor de Doce';
      const caption = thumb.dataset.kitCaption || '';
      const w = thumb.dataset.kitWidth;
      const h = thumb.dataset.kitHeight;

      kitThumbs.forEach((t) => t.classList.toggle('is-active', t === thumb));

      if (kitStageImg && src) {
        kitStageImg.src = src;
        kitStageImg.alt = title;
        if (w) kitStageImg.width = Number(w);
        if (h) kitStageImg.height = Number(h);
      }
      if (kitStageBtn && src) {
        kitStageBtn.dataset.lightboxSrc = src;
        kitStageBtn.dataset.lightboxTitle = title;
        kitStageBtn.dataset.lightboxDesc = caption.replace(' (toque para ampliar)', '');
      }
      if (kitStageCaption) {
        kitStageCaption.textContent = caption;
      }
    });
  });

  /* 5. Accessible Lightbox Modal */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastFocusedTrigger = undefined;

  const openLightbox = (src, title, desc, triggerEl) => {
    if (!lightbox || !lightboxImg || !src) return;
    lastFocusedTrigger = triggerEl;
    lightboxImg.src = src;
    lightboxImg.alt = title || 'Imagem ampliada Amor de Doce';
    if (lightboxTitle) lightboxTitle.textContent = title || '';
    if (lightboxDesc) lightboxDesc.textContent = desc || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  };

  document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openLightbox(
        trigger.dataset.lightboxSrc || '',
        trigger.dataset.lightboxTitle || '',
        trigger.dataset.lightboxDesc || '',
        trigger
      );
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  /* 6. Partner Form: 4 Required Fields + BR Phone Mask/Validation + Netlify Forms + WhatsApp */
  const partnerForm = document.getElementById('partner-form');
  const sendViaWaBtn = document.getElementById('send-via-whatsapp');
  const formFeedback = document.getElementById('form-feedback');
  const phoneInput = document.getElementById('whatsapp');

  const formatBrPhoneInput = (raw) => {
    const digits = String(raw || '').replace(/\D/g, '').slice(0, 11);
    if (digits.length === 0) return '';
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const isValidBrPhone = (raw) => {
    const digits = String(raw || '').replace(/\D/g, '');
    if (digits.length !== 10 && digits.length !== 11) return false;
    const ddd = Number(digits.slice(0, 2));
    if (ddd < 11 || ddd > 99) return false;
    // Reject repeated single-digit placeholders like 00000000000
    if (/^(\d)\1+$/.test(digits)) return false;
    return true;
  };

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = formatBrPhoneInput(phoneInput.value);
      if (isValidBrPhone(phoneInput.value)) {
        phoneInput.classList.remove('is-invalid');
        const err = document.getElementById('error-whatsapp');
        if (err) err.classList.remove('is-visible');
      }
    });
  }

  const setFieldError = (fieldId, hasError) => {
    const input = document.getElementById(fieldId);
    const err = document.getElementById(`error-${fieldId}`);
    if (input) {
      input.classList.toggle('is-invalid', hasError);
      input.setAttribute('aria-invalid', String(hasError));
    }
    if (err) {
      err.classList.toggle('is-visible', hasError);
    }
  };

  const validatePartnerForm = () => {
    if (!partnerForm) return false;
    const nome = (document.getElementById('nome')?.value || '').trim();
    const est = (document.getElementById('estabelecimento')?.value || '').trim();
    const cidade = (document.getElementById('cidade')?.value || '').trim();
    const whats = (document.getElementById('whatsapp')?.value || '').trim();

    const errNome = nome.length < 2;
    const errEst = est.length < 2;
    const errCidade = cidade.length < 2;
    const errWhats = !isValidBrPhone(whats);

    setFieldError('nome', errNome);
    setFieldError('estabelecimento', errEst);
    setFieldError('cidade', errCidade);
    setFieldError('whatsapp', errWhats);

    const firstInvalidId = [
      errNome ? 'nome' : '',
      errEst ? 'estabelecimento' : '',
      errCidade ? 'cidade' : '',
      errWhats ? 'whatsapp' : ''
    ].find(Boolean);

    if (firstInvalidId) {
      document.getElementById(firstInvalidId)?.focus();
      return false;
    }
    return true;
  };

  ['nome', 'estabelecimento', 'cidade'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        if (el.value.trim().length >= 2) setFieldError(id, false);
      });
    }
  });

  const buildPartnerLeadWaUrl = () => {
    if (!partnerForm) return buildWaUrl('');
    const data = new FormData(partnerForm);
    const getStr = (key) => String(data.get(key) || '').trim();

    const nome = getStr('nome');
    const est = getStr('estabelecimento');
    const cidade = getStr('cidade');
    const whats = getStr('whatsapp');
    const segmento = getStr('segmento');
    const ponto220 = getStr('ponto_220v');
    const obs = getStr('mensagem');

    const lines = ['Olá! Tenho interesse em ser parceiro revendedor da Amor de Doce.', ''];
    if (nome) lines.push(`• Nome: ${nome}`);
    if (est) lines.push(`• Estabelecimento: ${est}`);
    if (cidade) lines.push(`• Cidade: ${cidade}`);
    if (whats) lines.push(`• WhatsApp: ${whats}`);
    if (segmento) lines.push(`• Segmento: ${segmento}`);
    if (ponto220) lines.push(`• Tomada 220V: ${ponto220}`);
    if (obs) lines.push(`• Observações: ${obs}`);

    return buildWaUrl(lines.join('\n'));
  };

  if (sendViaWaBtn && partnerForm) {
    sendViaWaBtn.addEventListener('click', () => {
      if (!validatePartnerForm()) return;
      const url = buildPartnerLeadWaUrl();
      if (formFeedback) {
        formFeedback.textContent =
          'Dados validados! Abrindo o WhatsApp oficial da Amor de Doce com a sua mensagem preenchida.';
        formFeedback.classList.add('is-visible');
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  if (partnerForm) {
    partnerForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!validatePartnerForm()) return;

      const isLocal =
        window.location.protocol === 'file:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      const showSuccessMessage = () => {
        if (formFeedback) {
          formFeedback.textContent =
            'Interesse enviado com sucesso! Recebemos seus dados para parceria com a Amor de Doce. Se quiser agilizar, clique também em "Enviar pelo WhatsApp".';
          formFeedback.classList.add('is-visible');
        }
      };

      if (isLocal) {
        showSuccessMessage();
        return;
      }

      try {
        const formData = new FormData(partnerForm);
        const encoded = new URLSearchParams();
        formData.forEach((value, key) => {
          encoded.append(key, String(value));
        });

        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encoded.toString()
        });

        if (response.ok) {
          showSuccessMessage();
          partnerForm.reset();
        } else {
          partnerForm.submit();
        }
      } catch (_err) {
        showSuccessMessage();
      }
    });
  }
})();
