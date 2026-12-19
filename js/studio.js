/* Fahad Taj Studio — page interactions */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  requestAnimationFrame(() => document.documentElement.classList.add('is-loaded'));
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* ---------- images: fade in when ready ---------- */
  $$('.card figure, .about__photo').forEach((box) => {
    const img = $('img', box); if (!img) return;
    const done = () => box.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
  });

  /* ---------- nav ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const burger = $('#burger'), menu = $('#mobileMenu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open; document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 1080 && !menu.hidden) setMenu(false); });

  /* ---------- reveal ---------- */
  const revealTargets = ['.section__head', '.card', '.svc__item', '.industries', '.step', '.sound__copy', '.player', '.about__photo', '.about__copy', '.faq__item', '.brief', '.direct'];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealTargets.forEach((sel) => $$(sel).forEach((el, i) => {
    el.setAttribute('data-reveal', '');
    el.style.transitionDelay = (Math.min(i % 4, 3) * 0.08) + 's';
    io.observe(el);
  }));

  /* ---------- card tilt ---------- */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    $$('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, yy = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1200px) rotateY(${x * 4}deg) rotateX(${-yy * 4}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- brief form ---------- */
  $$('.chips').forEach((group) => {
    const single = group.hasAttribute('data-single');
    $$('.chip', group).forEach((chip) => {
      chip.setAttribute('aria-pressed', 'false');
      chip.addEventListener('click', () => {
        const on = chip.getAttribute('aria-pressed') !== 'true';
        if (single) $$('.chip', group).forEach((c) => c.setAttribute('aria-pressed', 'false'));
        chip.setAttribute('aria-pressed', String(on));
      });
    });
  });
  const form = $('#brief'), err = $('#briefErr'), sent = $('#sent');
  // Web3Forms delivers the brief to webbyfahad@gmail.com. The access key is public by design.
  const ENDPOINT = 'https://api.web3forms.com/submit';
  const ACCESS_KEY = 'b0e54593-6065-40a6-a6fa-7b0d4302877f';
  let via = 'email';
  $$('button[type="submit"]', form).forEach((b) => b.addEventListener('click', () => { via = b.dataset.via; }));
  const say = (html, ok) => { err.style.color = ok ? 'var(--gold-2)' : ''; err.innerHTML = html; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const mode = via; via = 'email'; // Enter key in a field defaults to email
    const name = form.name.value.trim(), email = form.email.value.trim();
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    form.name.setAttribute('aria-invalid', String(!name));
    form.email.setAttribute('aria-invalid', String(mode === 'email' && !okEmail));
    if (!name || (mode === 'email' && !okEmail)) {
      say(!name ? 'Please add your name so I know who to reply to.' : 'Please add a valid email address so I can reply.');
      (!name ? form.name : form.email).focus();
      return;
    }
    const picked = (sel) => $$(sel + ' .chip[aria-pressed="true"]', form).map((c) => c.textContent.trim());
    const needs = picked('[data-multi]').join(', ') || 'Not specified';
    const budget = picked('[data-single]')[0] || 'Not specified';
    const biz = form.biz.value.trim(), msg = form.msg.value.trim();

    if (mode === 'wa') {
      const text = [`Hi Fahad, I'm ${name}.`, '', `I need: ${needs}`, `Budget: ${budget}`,
        biz && `Business / website: ${biz}`, email && `Email: ${email}`, '', msg]
        .filter((l) => l !== false && l !== undefined).join('\n').replace(/\n{3,}/g, '\n\n').trim();
      window.open('https://wa.me/923239596000?text=' + encodeURIComponent(text), '_blank', 'noopener');
      say('WhatsApp is opening with your message — just press send.', true);
      return;
    }

    if (form._honey.value) return; // bot
    const btn = $('button[data-via="email"]', form);
    btn.disabled = true; btn.classList.add('is-busy'); $('.btn__label', btn).firstChild.textContent = 'Sending';
    say('');
    const payload = {
      access_key: ACCESS_KEY,
      subject: `New project enquiry from ${name} — ${needs.split(',')[0]}`,
      from_name: 'fahadtaj.com', replyto: email, botcheck: '',
      Name: name, Email: email, 'Needs': needs, Budget: budget,
      'Business / website': biz || '—', Message: msg || '—', 'Sent from': location.href,
    };
    try {
      const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 12000);
      const res = await fetch(ENDPOINT, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload), signal: ctrl.signal,
      });
      clearTimeout(to);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success !== true) throw new Error(data.message || 'Send failed');
      form.hidden = true; sent.hidden = false; sent.focus();
      sent.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    } catch (ex) {
      const mail = 'mailto:webbyfahad@gmail.com?subject=' + encodeURIComponent(payload.subject) +
        '&body=' + encodeURIComponent(`Name: ${name}\nEmail: ${email}\nNeeds: ${needs}\nBudget: ${budget}\nBusiness: ${biz}\n\n${msg}`);
      say(`Sorry, that didn’t go through. Please <a href="${mail}">email me directly</a> or use WhatsApp — your details are still filled in.`);
    } finally {
      btn.disabled = false; btn.classList.remove('is-busy'); $('.btn__label', btn).firstChild.textContent = 'Send message';
    }
  });

  /* ---------- music UI ---------- */
  const M = window.StudioMusic;
  if (!M) return;
  const player = $('#player'), sound = $('#sound'), pill = $('#soundPill'), pillTxt = $('.sound-pill__txt', pill);
  const tracks = $$('.track'), playBtn = $('#playBtn'), nowTitle = $('#nowTitle'), nowTime = $('#nowTime');
  const sync = ({ playing, current, title }) => {
    sound.classList.toggle('is-playing', playing);
    pill.setAttribute('aria-pressed', String(playing));
    pill.setAttribute('aria-label', playing ? 'Pause studio music' : 'Play studio music');
    pillTxt.textContent = playing ? title : 'Sound off';
    playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    nowTitle.textContent = title;
    tracks.forEach((t, i) => { t.classList.toggle('is-active', i === current); t.setAttribute('aria-pressed', String(i === current && playing)); });
  };
  M.on(sync); sync({ playing: false, current: 0, title: M.tracks[0].title });
  playBtn.addEventListener('click', () => M.toggle());
  pill.addEventListener('click', () => M.toggle());
  $('#nextBtn').addEventListener('click', () => M.next());
  $('#prevBtn').addEventListener('click', () => M.prev());
  $('#vol').addEventListener('input', (e) => M.setVolume(+e.target.value));
  tracks.forEach((t) => t.addEventListener('click', () => {
    const i = +t.dataset.track;
    if (M.playing && M.current === i) M.pause(); else M.play(i);
  }));

  // visualizer
  const cv = $('#viz'), g = cv.getContext('2d');
  let freq = null, visible = false, raf = 0, phase = 0;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(draw); }).observe(player);
  function size() {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
  }
  size(); addEventListener('resize', size);
  function draw() {
    raf = 0; if (!visible) return;
    const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2 - H * 0.07, R = Math.min(W, H) * 0.2;
    g.clearRect(0, 0, W, H);
    const an = M.analyser;
    if (an && M.playing) { if (!freq) freq = new Uint8Array(an.frequencyBinCount); an.getByteFrequencyData(freq); }
    const N = 96, lvl = window.__audioLevel || 0;
    phase += reduce ? 0 : 0.006 + lvl * 0.02;
    // glow disc
    const grad = g.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * (2.2 + lvl * 1.4));
    grad.addColorStop(0, `rgba(212,176,122,${0.16 + lvl * 0.3})`); grad.addColorStop(1, 'rgba(212,176,122,0)');
    g.fillStyle = grad; g.beginPath(); g.arc(cx, cy, R * (2.2 + lvl * 1.4), 0, Math.PI * 2); g.fill();
    // rings
    g.strokeStyle = 'rgba(212,176,122,.18)'; g.lineWidth = 1 * (devicePixelRatio || 1);
    [1.25, 1.9, 2.6].forEach((k, i) => { g.beginPath(); g.arc(cx, cy, R * k * (1 + lvl * 0.05 * (i + 1)), 0, Math.PI * 2); g.stroke(); });
    // bars
    g.lineCap = 'round'; g.lineWidth = Math.max(2, R * 0.03);
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + phase;
      let v;
      if (freq && M.playing) { const idx = Math.floor(Math.pow((i < N / 2 ? i : N - i) / (N / 2), 1.6) * freq.length * 0.55); v = freq[idx] / 255; }
      else v = 0.08 + 0.05 * Math.sin(i * 0.5 + phase * 6);
      const r0 = R * 1.32, r1 = r0 + R * (0.06 + v * 1.05);
      const alpha = 0.35 + v * 0.65;
      g.strokeStyle = `rgba(${241 - v * 30},${217 - v * 40},${168 - v * 60},${alpha})`;
      g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke();
    }
    const t = M.elapsed(); nowTime.textContent = `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    raf = requestAnimationFrame(draw);
  }
})();
