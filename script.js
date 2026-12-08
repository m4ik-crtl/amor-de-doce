(() => {
  'use strict';

  /* Número único de WhatsApp — troque aqui e todos os links/textos atualizam */
  const WHATSAPP_NUMBER = '5511995498989';

  document.documentElement.classList.add('js');

  const fmtPhone = (n) => {
    const d = String(n).replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '');
    if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return d;
  };
  const waUrl = (msg) => {
    const m = (msg || '').trim();
    return `https://wa.me/${WHATSAPP_NUMBER}${m ? `?text=${encodeURIComponent(m)}` : ''}`;
  };

  const phoneText = fmtPhone(WHATSAPP_NUMBER);
  document.querySelectorAll('[data-wa-display]').forEach((el) => { el.textContent = phoneText; });
  document.querySelectorAll('a[data-wa-link]').forEach((a) => { a.href = waUrl(a.dataset.waText || ''); });

  /* Header + dock */
  const header = document.getElementById('header');
  const hero = document.getElementById('topo');
  const dock = document.getElementById('dock');
  const formSection = document.getElementById('parceria');
  const footer = document.querySelector('.footer');
  let pastHero = false;
  let nearEnd = false;

  const syncDock = () => {
    if (!dock) return;
    const on = pastHero && !nearEnd;
    dock.classList.toggle('is-on', on);
    dock.setAttribute('aria-hidden', String(!on));
    dock.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', on ? '0' : '-1'));
    document.body.classList.toggle('has-dock', on);
  };

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);
    if (hero) pastHero = hero.getBoundingClientRect().bottom < 80;
    nearEnd = [formSection, footer].some(
      (el) => el && el.getBoundingClientRect().top < window.innerHeight * 0.9
    );
    syncDock();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menu sheet */
  const menuBtn = document.getElementById('menu-btn');
  const sheet = document.getElementById('sheet');
  const backdrop = document.getElementById('sheet-backdrop');
  const setSheet = (open) => {
    if (!sheet) return;
    sheet.hidden = !open;
    backdrop.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) sheet.querySelector('a')?.focus();
  };
  menuBtn?.addEventListener('click', () => setSheet(sheet.hidden));
  backdrop?.addEventListener('click', () => setSheet(false));
  sheet?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setSheet(false)));

  /* Reveal */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* Filtros de sabores + progresso do carrossel */
  const track = document.getElementById('flavors');
  const bar = document.getElementById('flavor-bar');
  const count = document.getElementById('flavor-count');
  const syncBar = () => {
    if (!track || !bar) return;
    const max = track.scrollWidth - track.clientWidth;
    const ratio = track.clientWidth / track.scrollWidth;
    bar.style.width = `${Math.max(ratio * 100, 12)}%`;
    const p = max > 0 ? track.scrollLeft / max : 0;
    bar.style.transform = `translateX(${p * (100 / Math.max(ratio, 0.12) - 100)}%)`;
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
      let n = 0;
      track.querySelectorAll('.flavor').forEach((card) => {
        const show = f === 'todos' || card.dataset.category.split(' ').includes(f);
        card.hidden = !show;
        if (show) { n += 1; card.classList.add('is-in'); }
      });
      count.textContent = n === 12 ? '12 sabores' : `${n} de 12 sabores`;
      track.scrollTo({ left: 0, behavior: 'smooth' });
      requestAnimationFrame(syncBar);
    });
  });

  /* Modal */
  const modal = document.getElementById('modal');
  const mImg = document.getElementById('modal-img');
  const mTitle = document.getElementById('modal-title');
  const mDesc = document.getElementById('modal-desc');
  let lastFocus = null;
  const openModal = (src, title, desc) => {
    if (!modal || !src) return;
    lastFocus = document.activeElement;
    mImg.src = src;
    mImg.alt = title || '';
    mTitle.textContent = title || '';
    mDesc.textContent = desc || '';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('modal-close').focus();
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
  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (ev) => { if (ev.target === modal) closeModal(); });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') { closeModal(); if (sheet && !sheet.hidden) setSheet(false); }
  });

  /* Kit tabs */
  const kitImg = document.getElementById('kit-img');
  const kitStage = document.getElementById('kit-stage');
  document.querySelectorAll('.kit__tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.kit__tab').forEach((t) => {
        const on = t === tab;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', String(on));
      });
      kitImg.classList.add('is-swapping');
      setTimeout(() => {
        kitImg.src = tab.dataset.src;
        kitImg.width = Number(tab.dataset.w);
        kitImg.height = Number(tab.dataset.h);
        kitImg.alt = tab.dataset.alt;
        kitImg.classList.remove('is-swapping');
      }, 180);
      kitStage.dataset.modalSrc = tab.dataset.src;
      kitStage.dataset.modalTitle = tab.dataset.title;
      kitStage.dataset.modalDesc = tab.dataset.alt;
    });
  });

  /* Marquee: duplica itens (cópias aria-hidden) em idle para não bloquear a carga inicial */
  const initMarquee = () => {
    document.querySelectorAll('[data-marquee]').forEach((row) => {
      [...row.children].forEach((li) => {
        const c = li.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        c.querySelector('img')?.setAttribute('alt', '');
        row.appendChild(c);
      });
    });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(initMarquee, { timeout: 1500 });
  else setTimeout(initMarquee, 300);

  /* Formulário (demo) */
  const form = document.getElementById('form');
  const feedback = document.getElementById('feedback');
  const phone = document.getElementById('whatsapp');
  const maskPhone = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : '';
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  };
  phone?.addEventListener('input', () => { phone.value = maskPhone(phone.value); });

  const required = ['nome', 'estabelecimento', 'cidade', 'whatsapp'];
  const isValid = (id, v) => {
    if (id === 'whatsapp') {
      const d = v.replace(/\D/g, '');
      return (d.length === 10 || d.length === 11) && Number(d.slice(0, 2)) >= 11;
    }
    return v.trim().length >= 2;
  };
  const setErr = (id, bad) => {
    const el = document.getElementById(id);
    el.classList.toggle('is-invalid', bad);
    el.setAttribute('aria-invalid', String(bad));
    if (bad) el.setAttribute('aria-describedby', `err-${id}`); else el.removeAttribute('aria-describedby');
  };
  required.forEach((id) => {
    document.getElementById(id)?.addEventListener('blur', (ev) => {
      if (ev.target.value) setErr(id, !isValid(id, ev.target.value));
    });
  });
  const validate = () => {
    let first = null;
    required.forEach((id) => {
      const bad = !isValid(id, document.getElementById(id).value);
      setErr(id, bad);
      if (bad && !first) first = id;
    });
    if (first) {
      document.getElementById(first).focus();
      feedback.textContent = 'Preencha os 4 campos obrigatórios (*) para continuar.';
      feedback.className = 'feedback is-on is-error';
      return false;
    }
    return true;
  };
  const val = (id) => (document.getElementById(id)?.value || '').trim();

  form?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (form.elements['bot-field']?.value) return;
    if (!validate()) return;
    feedback.textContent = `Tudo certo, ${val('nome').split(' ')[0]}! Esta é uma demonstração: nenhum dado foi enviado à Amor de Doce. Para falar de verdade, use “Enviar pelo WhatsApp”.`;
    feedback.className = 'feedback is-on';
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
    feedback.textContent = 'Abrindo o WhatsApp com seus dados preenchidos…';
    feedback.className = 'feedback is-on';
    window.open(waUrl(lines.join('\n')), '_blank', 'noopener');
  });
})();
