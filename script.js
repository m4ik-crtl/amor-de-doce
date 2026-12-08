(() => {
  'use strict';

  /* Single WhatsApp constant — change here to update every link & text */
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
    return '(11) 99549-8989';
  };

  const buildWaUrl = (messageText) => {
    const base = `https://wa.me/${WHATSAPP_NUMBER}`;
    const msg = typeof messageText === 'string' ? messageText.trim() : '';
    return msg ? `${base}?text=${encodeURIComponent(msg)}` : base;
  };

  const formattedPhone = formatBrPhoneFromE164(WHATSAPP_NUMBER);

  document.querySelectorAll('[data-wa-display]').forEach((el) => {
    if (formattedPhone) el.textContent = formattedPhone;
  });

  document.querySelectorAll('a[data-wa-link]').forEach((anchor) => {
    const msg = anchor.getAttribute('data-wa-text') || '';
    anchor.href = buildWaUrl(msg);
  });

  /* 1. Sync Dynamic Demo Strip + Header Anchor Offset + Smart Mobile Bottom Bar */
  const demoStrip = document.querySelector('.demo-strip');
  const header = document.getElementById('site-header');
  const heroSection = document.getElementById('topo');
  const ctaSection = document.getElementById('quero-ser-parceiro');
  const footerEl = document.querySelector('.site-footer');
  const mobileBottomBar = document.getElementById('mobile-bottom-bar');

  const syncChromeOffsets = () => {
    const demoH = demoStrip ? demoStrip.offsetHeight : 30;
    const headerH = header ? header.offsetHeight : 58;
    document.documentElement.style.setProperty('--demo-bar-h', `${demoH}px`);
    document.documentElement.style.setProperty('--header-offset', `${demoH + headerH + 20}px`);
  };

  syncChromeOffsets();
  window.addEventListener('resize', syncChromeOffsets, { passive: true });

  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', (window.scrollY || window.pageYOffset) > 16);
    };
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();
  }

  /* Show Mobile Bottom Bar ONLY past Hero AND hide automatically when user reaches CTA Form / Footer! */
  if (mobileBottomBar && heroSection && 'IntersectionObserver' in window) {
    let isPastHero = false;
    let isInCtaOrFooter = false;

    const updateBottomBar = () => {
      const show = isPastHero && !isInCtaOrFooter;
      mobileBottomBar.classList.toggle('is-visible', show);
      mobileBottomBar.setAttribute('aria-hidden', String(!show));
    };

    const heroObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isPastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          updateBottomBar();
        });
      },
      { threshold: 0.05 }
    );
    heroObserver.observe(heroSection);

    if (ctaSection) {
      const ctaObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            // Hide sticky bar whenever CTA section or footer is occupying viewport
            isInCtaOrFooter = entry.isIntersecting || entry.boundingClientRect.top < 120;
            updateBottomBar();
          });
        },
        { threshold: 0.08 }
      );
      ctaObserver.observe(ctaSection);
    } else if (footerEl) {
      const footerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInCtaOrFooter = entry.isIntersecting;
            updateBottomBar();
          });
        },
        { threshold: 0.05 }
      );
      footerObserver.observe(footerEl);
    }
  }

  /* 2. Mobile Liquid Glass Sheet Menu */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileSheet = document.getElementById('mobile-sheet');
  const mobileSheetClose = document.getElementById('mobile-sheet-close');
  const mobileSheetBackdrop = document.getElementById('mobile-sheet-backdrop');

  const setSheetState = (open, restoreFocusToToggle = false) => {
    if (!mobileSheet || !menuToggle) return;
    mobileSheet.classList.toggle('is-open', open);
    mobileSheet.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    if (mobileSheetBackdrop) {
      mobileSheetBackdrop.classList.toggle('is-open', open);
    }
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open && !restoreFocusToToggle) {
      menuToggle.blur();
    }
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileSheet ? mobileSheet.classList.contains('is-open') : false;
      setSheetState(!isOpen);
    });
  }
  if (mobileSheetClose) {
    mobileSheetClose.addEventListener('click', () => setSheetState(false));
  }
  if (mobileSheetBackdrop) {
    mobileSheetBackdrop.addEventListener('click', () => setSheetState(false));
  }
  if (mobileSheet) {
    mobileSheet.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setSheetState(false));
    });
  }

  /* 3. Flavor Filter Chips (Liquid Glass #3) */
  const filterChips = document.querySelectorAll('.filter-chip');
  const flavorCards = document.querySelectorAll('.flavor-card');
  const catalogCount = document.getElementById('catalog-count');
  const flavorsTrack = document.getElementById('flavors-grid');

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter || 'todos';
      filterChips.forEach((btn) => {
        const active = btn === chip;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      let visible = 0;
      flavorCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const match = filter === 'todos' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
        if (match) visible += 1;
      });

      if (flavorsTrack) {
        flavorsTrack.scrollTo({ left: 0, behavior: 'smooth' });
      }
      if (catalogCount) {
        catalogCount.textContent = `Exibindo ${visible} de ${flavorCards.length} sabores`;
      }
    });
  });

  /* 4. Partner Kit Switcher */
  const kitStageImg = document.getElementById('kit-stage-img');
  const kitStageBtn = document.getElementById('kit-stage-btn');
  const kitStageCaption = document.getElementById('kit-stage-caption');
  const kitButtons = document.querySelectorAll('.kit-switch-btn');

  kitButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.kitSrc || '';
      const title = btn.dataset.kitTitle || 'Kit Parceiro Amor de Doce';
      const caption = btn.dataset.kitCaption || '';
      const w = btn.dataset.kitWidth;
      const h = btn.dataset.kitHeight;

      kitButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

      if (kitStageImg && src) {
        kitStageImg.src = src;
        kitStageImg.alt = title;
        if (w) kitStageImg.width = Number(w);
        if (h) kitStageImg.height = Number(h);
      }
      if (kitStageBtn && src) {
        kitStageBtn.dataset.modalSrc = src;
        kitStageBtn.dataset.modalTitle = title;
        kitStageBtn.dataset.modalDesc = caption.replace(' (toque para ampliar)', '');
      }
      if (kitStageCaption) {
        kitStageCaption.textContent = caption;
      }
    });
  });

  /* 5. Photo Modal */
  const modal = document.getElementById('photo-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalClose = document.getElementById('modal-close');
  let previousTrigger = undefined;

  const openModal = (src, title, desc, triggerEl) => {
    if (!modal || !modalImg || !src) return;
    previousTrigger = triggerEl;
    modalImg.src = src;
    modalImg.alt = title || 'Foto ampliada Amor de Doce';
    if (modalTitle) modalTitle.textContent = title || '';
    if (modalDesc) modalDesc.textContent = desc || '';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (previousTrigger && typeof previousTrigger.focus === 'function') {
      previousTrigger.focus();
    }
  };

  document.querySelectorAll('[data-modal-src]').forEach((el) => {
    el.addEventListener('click', () => {
      openModal(
        el.dataset.modalSrc || '',
        el.dataset.modalTitle || '',
        el.dataset.modalDesc || '',
        el
      );
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) closeModal();
      if (mobileSheet && mobileSheet.classList.contains('is-open')) setSheetState(false);
    }
  });

  /* 6. Fast Scroll Reveal Motion (Pre-triggers 60px before viewport so mobile fast flick-scroll never looks dim!) */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* 7. Demo Form Validation (Demo Only + Optional Real WhatsApp Prefill) */
  const partnerForm = document.getElementById('partner-form');
  const phoneInput = document.getElementById('whatsapp');
  const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');
  const formFeedback = document.getElementById('form-feedback');

  const maskBrPhone = (raw) => {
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
    if (/^(\d)\1+$/.test(digits)) return false;
    return true;
  };

  const setFieldError = (id, hasError) => {
    const input = document.getElementById(id);
    const err = document.getElementById(`error-${id}`);
    if (input) {
      input.classList.toggle('is-invalid', hasError);
      input.setAttribute('aria-invalid', String(hasError));
    }
    if (err) {
      err.classList.toggle('is-visible', hasError);
    }
  };

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = maskBrPhone(phoneInput.value);
      if (isValidBrPhone(phoneInput.value)) setFieldError('whatsapp', false);
    });
  }

  ['nome', 'estabelecimento', 'cidade'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        if (el.value.trim().length >= 2) setFieldError(id, false);
      });
    }
  });

  const validateDemoForm = () => {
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

    const firstInvalid = [
      errNome ? 'nome' : '',
      errEst ? 'estabelecimento' : '',
      errCidade ? 'cidade' : '',
      errWhats ? 'whatsapp' : ''
    ].find(Boolean);

    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return false;
    }
    return true;
  };

  const buildLeadWaUrl = () => {
    if (!partnerForm) return buildWaUrl('');
    const data = new FormData(partnerForm);
    const val = (k) => String(data.get(k) || '').trim();

    const lines = ['Olá! Tenho interesse em ser parceiro revendedor da Amor de Doce.', ''];
    if (val('nome')) lines.push(`• Nome: ${val('nome')}`);
    if (val('estabelecimento')) lines.push(`• Estabelecimento: ${val('estabelecimento')}`);
    if (val('cidade')) lines.push(`• Cidade: ${val('cidade')}`);
    if (val('whatsapp')) lines.push(`• WhatsApp: ${val('whatsapp')}`);
    if (val('segmento')) lines.push(`• Segmento: ${val('segmento')}`);
    if (val('ponto_220v')) lines.push(`• Ponto 220V: ${val('ponto_220v')}`);
    if (val('mensagem')) lines.push(`• Observações: ${val('mensagem')}`);

    return buildWaUrl(lines.join('\n'));
  };

  if (partnerForm) {
    partnerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateDemoForm()) return;
      if (formFeedback) {
        formFeedback.textContent =
          'Simulação concluída (demo): validação aprovada! Como esta é uma demonstração independente, nenhum dado foi enviado à Amor de Doce.';
        formFeedback.classList.add('is-visible');
      }
    });
  }

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', () => {
      if (!validateDemoForm()) return;
      window.open(buildLeadWaUrl(), '_blank', 'noopener,noreferrer');
    });
  }
})();
