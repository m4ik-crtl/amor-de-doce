(() => {
  'use strict';

  /* Número único de WhatsApp — troque aqui para atualizar todos os links e textos */
  const WHATSAPP_NUMBER = '5511995498989';

  const fmtPhone = (n) => {
    const d = String(n || '').replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '');
    if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return '(11) 99549-8989';
  };

  const waUrl = (msg) => {
    const m = (msg || '').trim();
    return `https://wa.me/${WHATSAPP_NUMBER}${m ? `?text=${encodeURIComponent(m)}` : ''}`;
  };

  const phoneText = fmtPhone(WHATSAPP_NUMBER);
  document.querySelectorAll('[data-wa-display]').forEach((el) => {
    el.textContent = phoneText;
  });
  document.querySelectorAll('a[data-wa-link]').forEach((a) => {
    a.href = waUrl(a.dataset.waText || '');
  });

  /* 1. Reveal progressivo à prova de saltos por âncora */
  const reveals = [...document.querySelectorAll('.reveal')];
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sweepReveals = () => {
    const cutoff = window.innerHeight * 1.02;
    reveals.forEach((el) => {
      if (!el.classList.contains('is-in') && el.getBoundingClientRect().top <= cutoff) {
        el.classList.add('is-in');
      }
    });
  };

  if (reveals.length && 'IntersectionObserver' in window && !reduceMotion) {
    document.documentElement.classList.add('js-anim');
    sweepReveals();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting || en.boundingClientRect.top <= window.innerHeight) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '60px 0px -24px 0px', threshold: 0.01 });
    reveals.forEach((el) => {
      if (!el.classList.contains('is-in')) io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* 2. Header opaco ao rolar + Barra fixa inferior mobile (após Hero, oculta no Form/Footer) */
  const header = document.getElementById('header');
  const hero = document.getElementById('topo');
  const dock = document.getElementById('dock');
  const formSection = document.getElementById('parceria');
  const footer = document.querySelector('.footer');

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    header?.classList.toggle('is-scrolled', y > 20);

    if (dock && hero) {
      const pastHero = hero.getBoundingClientRect().bottom < 80;
      const nearEnd = [formSection, footer].some(
        (el) => el && el.getBoundingClientRect().top < window.innerHeight * 0.88
      );
      const on = pastHero && !nearEnd;
      dock.classList.toggle('is-on', on);
      dock.setAttribute('aria-hidden', String(!on));
      dock.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', on ? '0' : '-1'));
      document.body.classList.toggle('has-dock', on);
    }

    sweepReveals();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(onScroll, 60));
  onScroll();

  /* 3. Menu mobile em sheet de vidro */
  const menuBtn = document.getElementById('menu-btn');
  const sheet = document.getElementById('sheet');
  const sheetClose = document.getElementById('sheet-close');
  const backdrop = document.getElementById('sheet-backdrop');

  const setSheet = (open) => {
    if (!sheet || !menuBtn || !backdrop) return;
    sheet.hidden = !open;
    backdrop.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) (sheetClose || sheet.querySelector('a'))?.focus();
  };

  menuBtn?.addEventListener('click', () => setSheet(sheet.hidden));
  sheetClose?.addEventListener('click', () => setSheet(false));
  backdrop?.addEventListener('click', () => setSheet(false));
  sheet?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setSheet(false)));

  /* 4. Filtros de sabores + barra de progresso do carrossel mobile */
  const track = document.getElementById('flavors');
  const bar = document.getElementById('flavor-bar');
  const count = document.getElementById('flavor-count');

  const syncBar = () => {
    if (!track || !bar) return;
    const max = track.scrollWidth - track.clientWidth;
    const ratio = track.scrollWidth > 0 ? track.clientWidth / track.scrollWidth : 1;
    const w = Math.min(100, Math.max(ratio * 100, 14));
    bar.style.width = `${w}%`;
    const p = max > 0 ? track.scrollLeft / max : 0;
    bar.style.transform = `translateX(${p * (100 / (w / 100) - 100)}%)`;
  };

  track?.addEventListener('scroll', syncBar, { passive: true });
  window.addEventListener('resize', syncBar, { passive: true });
  syncBar();

  document.querySelectorAll('.chip[data-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter;
      document.querySelectorAll('.chip[data-filter]').forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', String(on));
      });
      if (!track) return;
      let n = 0;
      track.querySelectorAll('.flavor').forEach((card) => {
        const show = f === 'todos' || (card.dataset.category || '').split(' ').includes(f);
        card.hidden = !show;
        if (show) {
          n += 1;
          card.classList.add('is-in');
        }
      });
      if (count) count.textContent = n === 12 ? '12 sabores' : `${n} de 12 sabores`;
      track.scrollTo({ left: 0, behavior: 'smooth' });
      requestAnimationFrame(syncBar);
    });
  });

  /* 5. Modal de fotos (Sabores & Kit Parceiro) */
  const modal = document.getElementById('modal');
  const mImg = document.getElementById('modal-img');
  const mTitle = document.getElementById('modal-title');
  const mDesc = document.getElementById('modal-desc');
  const mClose = document.getElementById('modal-close');
  let lastFocus = null;

  const openModal = (src, title, desc) => {
    if (!modal || !src || !mImg) return;
    lastFocus = document.activeElement;
    mImg.src = src;
    mImg.alt = title || 'Foto ampliada Amor de Doce';
    if (mTitle) mTitle.textContent = title || '';
    if (mDesc) mDesc.textContent = desc || '';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    mClose?.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus();
  };

  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-modal-src]');
    if (t) openModal(t.dataset.modalSrc, t.dataset.modalTitle, t.dataset.modalDesc);
  });
  mClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (ev) => {
    if (ev.target === modal) closeModal();
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      closeModal();
      if (sheet && !sheet.hidden) setSheet(false);
    }
  });

  /* 6. Seletor do Kit Parceiro (Freezer 220V / 4 grades / Banner) */
  const kitImg = document.getElementById('kit-img');
  const kitStage = document.getElementById('kit-stage');
  document.querySelectorAll('.kit__tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.kit__tab').forEach((t) => {
        const on = t === tab;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', String(on));
      });
      if (!kitImg || !kitStage) return;
      kitImg.classList.add('is-swapping');
      setTimeout(() => {
        kitImg.src = tab.dataset.src;
        kitImg.width = Number(tab.dataset.w) || 800;
        kitImg.height = Number(tab.dataset.h) || 800;
        kitImg.alt = tab.dataset.alt || '';
        kitImg.classList.remove('is-swapping');
      }, 150);
      kitStage.dataset.modalSrc = tab.dataset.src;
      kitStage.dataset.modalTitle = tab.dataset.title || '';
      kitStage.dataset.modalDesc = tab.dataset.alt || '';
    });
  });

  /* 7. Parceiros: carrega logos ao aproximar da seção + cópias aria-hidden + grade completa */
  const partnersMarquee = document.getElementById('partners-marquee');
  const eagerMarqueeImgs = () => {
    partnersMarquee?.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      img.loading = 'eager';
    });
  };
  const initMarquee = () => {
    document.querySelectorAll('[data-marquee]').forEach((row) => {
      if (row.dataset.cloned) return;
      row.dataset.cloned = 'true';
      [...row.children].forEach((li) => {
        const c = li.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        c.querySelector('img')?.setAttribute('alt', '');
        row.appendChild(c);
      });
    });
  };
  if (partnersMarquee && 'IntersectionObserver' in window) {
    const mIO = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        eagerMarqueeImgs();
        initMarquee();
        mIO.disconnect();
      }
    }, { rootMargin: '600px 0px' });
    mIO.observe(partnersMarquee);
  } else {
    initMarquee();
  }

  const partnersToggle = document.getElementById('partners-toggle');
  partnersToggle?.addEventListener('click', () => {
    if (!partnersMarquee) return;
    eagerMarqueeImgs();
    initMarquee();
    const expanded = partnersMarquee.classList.toggle('is-grid');
    partnersToggle.setAttribute('aria-expanded', String(expanded));
    partnersToggle.textContent = expanded ? 'Voltar ao carrossel contínuo' : 'Ver todos em grade (28)';
  });

  /* 8. Formulário de Demonstração + envio pelo WhatsApp */
  const form = document.getElementById('form');
  const feedback = document.getElementById('feedback');
  const phone = document.getElementById('whatsapp');

  const maskPhone = (v) => {
    const d = String(v || '').replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : '';
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  };
  phone?.addEventListener('input', () => {
    phone.value = maskPhone(phone.value);
  });

  const required = ['nome', 'estabelecimento', 'cidade', 'whatsapp'];
  const isValid = (id, v) => {
    if (id === 'whatsapp') {
      const d = String(v || '').replace(/\D/g, '');
      return (d.length === 10 || d.length === 11) && Number(d.slice(0, 2)) >= 11;
    }
    return String(v || '').trim().length >= 2;
  };

  const setErr = (id, bad) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('is-invalid', bad);
    el.setAttribute('aria-invalid', String(bad));
    if (bad) el.setAttribute('aria-describedby', `err-${id}`);
    else el.removeAttribute('aria-describedby');
  };

  required.forEach((id) => {
    document.getElementById(id)?.addEventListener('blur', (ev) => {
      if (ev.target.value) setErr(id, !isValid(id, ev.target.value));
    });
  });

  const validate = () => {
    let first = null;
    required.forEach((id) => {
      const el = document.getElementById(id);
      const bad = !el || !isValid(id, el.value);
      setErr(id, bad);
      if (bad && !first) first = id;
    });
    if (first) {
      document.getElementById(first)?.focus();
      if (feedback) {
        feedback.textContent = 'Preencha os 4 campos obrigatórios (*) para continuar.';
        feedback.className = 'feedback is-on is-error';
      }
      return false;
    }
    return true;
  };

  const val = (id) => (document.getElementById(id)?.value || '').trim();

  form?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (form.elements['bot-field']?.value) return;
    if (!validate()) return;
    if (feedback) {
      feedback.textContent = `Tudo certo, ${val('nome').split(' ')[0]}! Esta é uma demonstração: nenhum dado foi enviado à Amor de Doce. Para contato real, use “Enviar pelo WhatsApp”.`;
      feedback.className = 'feedback is-on';
    }
  });

  document.getElementById('form-wa')?.addEventListener('click', () => {
    if (!validate()) return;
    const lines = [
      'Olá! Tenho interesse em ser parceiro da Amor de Doce.',
      `Nome: ${val('nome')}`,
      `Estabelecimento: ${val('estabelecimento')}`,
      `Cidade: ${val('cidade')}`,
      `WhatsApp: ${val('whatsapp')}`,
    ];
    if (val('segmento')) lines.push(`Segmento: ${val('segmento')}`);
    if (val('mensagem')) lines.push(`Observações: ${val('mensagem')}`);
    if (feedback) {
      feedback.textContent = 'Abrindo o WhatsApp com seus dados preenchidos…';
      feedback.className = 'feedback is-on';
    }
    window.open(waUrl(lines.join('\n')), '_blank', 'noopener');
  });
})();
