(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5511995498989';

  /* 1. Sticky Header Elevation on Scroll */
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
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

  /* 3. Flavor Category Filter ("12 Motivos") */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const flavorCards = document.querySelectorAll('.flavor-card');
  const catalogCount = document.getElementById('catalog-count');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selected = tab.dataset.filter || 'todos';
      filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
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
      const src = thumb.dataset.kitSrc;
      const title = thumb.dataset.kitTitle || '';
      const caption = thumb.dataset.kitCaption || '';

      kitThumbs.forEach((t) => t.classList.toggle('is-active', t === thumb));

      if (kitStageImg && src) {
        kitStageImg.src = src;
        kitStageImg.alt = title;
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

  /* 5. Accessible Lightbox Modal for Flavors, Instagram & Partner Mosaic */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastTrigger = null;

  const openLightbox = (src, title, desc, triggerEl) => {
    if (!lightbox || !lightboxImg) return;
    lastTrigger = triggerEl || null;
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
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openLightbox(
        trigger.dataset.lightboxSrc,
        trigger.dataset.lightboxTitle,
        trigger.dataset.lightboxDesc,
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

  /* 6. Partner Form: WhatsApp Structured Message + Smart Local/Netlify Handling */
  const partnerForm = document.getElementById('partner-form');
  const sendViaWaBtn = document.getElementById('send-via-whatsapp');
  const formFeedback = document.getElementById('form-feedback');
  const phoneInput = document.getElementById('whatsapp');

  // Lightweight Brazilian phone mask
  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      const digits = phoneInput.value.replace(/\D/g, '').slice(0, 11);
      if (digits.length <= 2) {
        phoneInput.value = digits;
      } else if (digits.length <= 7) {
        phoneInput.value = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      } else {
        phoneInput.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
      }
    });
  }

  const buildWhatsAppUrl = () => {
    if (!partnerForm) return `https://wa.me/${WHATSAPP_NUMBER}`;
    const data = new FormData(partnerForm);
    const nome = (data.get('nome') || '').toString().trim();
    const est = (data.get('estabelecimento') || '').toString().trim();
    const cidade = (data.get('cidade') || '').toString().trim();
    const segmento = (data.get('segmento') || '').toString().trim();
    const whats = (data.get('whatsapp') || '').toString().trim();
    const ponto220 = (data.get('ponto_220v') || '').toString().trim();
    const obs = (data.get('mensagem') || '').toString().trim();

    const lines = [
      'Olá! Tenho interesse em ser parceiro revendedor da Amor de Doce.',
      '',
      nome ? `• Nome: ${nome}` : null,
      est ? `• Estabelecimento: ${est}` : null,
      cidade ? `• Cidade/Bairro: ${cidade}` : null,
      segmento ? `• Segmento: ${segmento}` : null,
      whats ? `• WhatsApp: ${whats}` : null,
      ponto220 ? `• Ponto 220V: ${ponto220}` : null,
      obs ? `• Observações: ${obs}` : null
    ].filter((line) => line !== null);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  if (sendViaWaBtn && partnerForm) {
    sendViaWaBtn.addEventListener('click', () => {
      if (!partnerForm.reportValidity()) return;
      window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
    });
  }

  if (partnerForm) {
    partnerForm.addEventListener('submit', (event) => {
      const isLocalPreview =
        window.location.protocol === 'file:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      if (isLocalPreview) {
        event.preventDefault();
        if (formFeedback) {
          formFeedback.innerHTML =
            'Modo demonstração local: no deploy da Netlify este formulário envia automaticamente para o painel de leads. Você também pode clicar em <strong>“Enviar dados no WhatsApp”</strong> para testar a mensagem já preenchida.';
          formFeedback.classList.add('is-visible');
        }
      }
      // On Netlify production, native POST submits directly to Netlify Forms and redirects to /obrigado.
    });
  }

  /* 7. Scroll Reveal Micro-Animation */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();
