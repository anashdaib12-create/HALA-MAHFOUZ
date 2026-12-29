(function () {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)], root = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = root.lang === 'ar' ? 'ar' : 'en'; const T = k => TEXT[lang][k], wide = () => innerWidth > 899, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pic = (n, sizes = '(max-width: 899px) 100vw, 50vw', eager) => { const [w, h] = PHOTOS[n], i = new Image(); i.width = w; i.height = h; i.decoding = 'async'; if (!eager) i.loading = 'lazy'; i.sizes = sizes; i.srcset = `img/${n}-s.webp ${n.startsWith('session') ? 760 : 560}w, img/${n}.webp ${w}w`; i.src = `img/${n}.webp`; i.dataset.alt = n; i.alt = ALT[lang][n]; return i; };
  const el = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; };

  /* build the parts that come from content.js */
  $$('[data-img]').forEach(e => e.append(pic(e.dataset.img, e.dataset.sizes || '(max-width: 899px) 82vw, 44vw', 'eager' in e.dataset)));
  $$('.open__p span').forEach((s, i) => s.style.setProperty('--i', i)); $$('.menu a').forEach((s, i) => s.style.setProperty('--i', i));
  ROOM.forEach((n, i) => { const m = pic(n, '(max-width: 899px) 100vw, 64vw'); if (!i) m.className = 'on'; $('.room__v').append(m); });
  GALLERY.forEach((n, i) => { const b = el('button', 'im tile t' + i % 6); b.type = 'button'; b.dataset.par = [-.05, .07, .05, -.04, .06, -.05][i % 6]; b.append(pic(n, '(max-width: 899px) 92vw, 56vw')); b.addEventListener('click', () => openBox(i, GALLERY)); $('#coll').append(b); });
  RESULTS.forEach((r, i) => { const d = el('div', `res r${i} rv`), b = el('b'); b.textContent = b.dataset.n = r.n; d.append(b, el('p')); $('#results').append(d); if (!i || i === 4) { const m = el('div', 'im ' + (i ? 'rt' : 'rp')); m.append(pic(i ? 'team-1' : 'ramadan-2', '(max-width: 899px) 100vw, 60vw')); $('#results').append(m); } });
  [...REEL, ...(RM ? [] : REEL)].forEach((n, i) => { const s = el('button', 'sl'), twin = i >= REEL.length; s.type = 'button'; s.append(pic(n, '(max-width: 899px) 88vw, 60vw')); if (twin) { s.tabIndex = -1; s.setAttribute('aria-hidden', 'true'); } s.addEventListener('click', () => { if (!moved) openBox(i % REEL.length, REEL); }); $('#reel').append(s); });
  $$('[data-href]').forEach(a => { a.href = LINKS[a.dataset.href]; });

  /* language */
  function words() {
    lang = root.lang === 'ar' ? 'ar' : 'en'; document.title = T('title'); $('[data-open]').textContent = T('title');
    $$('[data-t]').forEach(e => { const s = T(e.dataset.t); if (s.includes('*')) e.replaceChildren(...s.split('*').map((x, i) => { if (i % 2) { const b = el('strong'); b.textContent = x; return b; } return x; })); else e.textContent = s; }); $$('[data-ta]').forEach(e => { const [a, k] = e.dataset.ta.split(':'); e.setAttribute(a, T(k)); });
    const b = $('[data-lead]'), s = T('bio'), cut = s.indexOf('. ') + 1, l = el('span', 'lead'); l.textContent = s.slice(0, cut) + ' '; b.replaceChildren(l, s.slice(cut + 1));
    /* the quote: its first sentence leads, the rest follows at reading size */
    let n = 0; const q = T('q'), c = q.indexOf('. ') + 1, w = (t, k) => { const e = el('span', k); e.append(...t.split(' ').flatMap(x => { const y = el('span', 'w'); y.style.setProperty('--i', n++); y.textContent = x; return [y, ' ']; })); return e; };
    $('[data-words]').replaceChildren(w(q.slice(0, c), 'q1'), w(q.slice(c + 1), 'q2'));
    $('#room-h').replaceChildren(...T('g').split(/(?<=[,،])\s/).flatMap(t => { const e = el('span'); e.textContent = t; return [e, ' ']; }));
    $$('#results .res p').forEach((p, i) => { p.textContent = RESULTS[i][lang]; });
    $('#themes').replaceChildren(...T('t').map(t => { const e = el('li'); e.textContent = t; return e; })); th = -9; rm = -1;
    $$('[data-alt]').forEach(i => { i.alt = ALT[lang][i.dataset.alt]; }); $$('.tile, .sl').forEach(b => b.setAttribute('aria-label', $('img', b).alt)); $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    $$('a[target=_blank]').forEach(a => { a.title = T('newtab'); }); label(); menuLabel();
  }
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang || busy) return; const near = $$('.view:not([hidden]) > *').find(s => s.getBoundingClientRect().bottom > 90) || $('.view:not([hidden])'), off = near.getBoundingClientRect().top / near.offsetHeight;
    root.lang = b.dataset.lang; root.dir = b.dataset.lang === 'ar' ? 'rtl' : 'ltr'; try { localStorage.setItem('hala-lang', b.dataset.lang); } catch (e) {}
    words(); scrollTo({ top: near.getBoundingClientRect().top + scrollY - off * near.offsetHeight, behavior: 'instant' }); onScroll();
  }));

  /* ===== two experiences ===== 'h' Hala (always the first), 'r' Rafeeq */
  const V = { h: $('#view-hala'), r: $('#view-rafeeq') }, face = $('#face'), cover = $('#cover'); let view = 'h', busy = false, pending = null, hist = true, pushed = false;
  const whose = id => V.r.contains(document.getElementById(id)) ? 'r' : 'h';
  function swap(v, id) {
    view = v; V.h.hidden = v !== 'h'; V.r.hidden = v !== 'r'; root.dataset.view = v; if (v === 'r') $$('.room__v img, .sl img').forEach(i => { i.loading = 'eager'; }); const t = id && id !== 'home' && id !== 'rafeeq' && document.getElementById(id);
    scrollTo({ top: t ? t.getBoundingClientRect().top + scrollY : 0, behavior: 'instant' }); lastY = scrollY; root.classList.remove('up'); onScroll();
  }
  const land = (v, id) => { const f = id && id !== 'home' && id !== 'rafeeq' ? $('h2', document.getElementById(id)) : v === 'r' ? $('#cov-h') : face; if (f) { if (!f.matches('button')) f.tabIndex = -1; f.focus({ preventScroll: true }); } };
  /* the green dot: the small dot on the portrait's label opens into a green circle, Rafeeq appears inside it, and going back closes it into the dot again.
     Timing and curve are the first version's: 1.35 seconds in all. Nothing else moves. */
  const DOT = { all: 1350, lag: 200, ease: 'cubic-bezier(.7,0,.2,1)' };
  async function dot(v, id, at) {
    const open = v === 'r', R = V.r, H = innerHeight, sec = id && id !== 'home' && id !== 'rafeeq' && document.getElementById(id); let y0 = open ? 0 : scrollY;
    if (open) { R.hidden = false; R.classList.add('over'); R.style.top = '0px'; if (sec) y0 = sec.getBoundingClientRect().top - R.getBoundingClientRect().top; }
    else { V.h.hidden = false; R.classList.add('over'); view = 'h'; root.dataset.view = 'h'; scrollTo({ top: sec ? sec.getBoundingClientRect().top + scrollY : 0, behavior: 'instant' }); lastY = scrollY; root.classList.remove('up'); }
    R.style.top = -y0 + 'px'; const far = [...R.children].filter(s => { const q = s.getBoundingClientRect(); return q.bottom < -40 || q.top > H + 40; }); far.forEach(s => { s.style.visibility = 'hidden'; });
    const d = $('.face__c i').getBoundingClientRect(), seen = !sec && d.top > 60 && d.bottom < H, [x, y] = seen && !(open && at && at.door) ? [d.left + d.width / 2, d.top + d.height / 2] : at || [innerWidth / 2, H / 2], far0 = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, H - y)) + 6, r0 = seen ? d.width / 2 : 0;
    const g = el('div', 'dot'); document.body.append(g); const c = (r, cy) => ({ clipPath: `circle(${r}px at ${x}px ${cy}px)` }), o = { duration: DOT.all - DOT.lag, easing: DOT.ease, fill: 'both' }, way = open ? k => k : k => k.reverse();
    const bar = secs.filter(s => (open ? R : V.h).contains(s)).reverse().find(s => s.getBoundingClientRect().top <= 34) || (open ? R : V.h).firstElementChild; setTimeout(() => { top.classList.toggle('dark', bar.dataset.tone === 'dark'); top.style.setProperty('--bar', getComputedStyle(bar).backgroundColor); }, open ? 420 : 760);
    const m = [g.animate(way([c(r0, y), c(far0, y)]), { ...o, delay: open ? 0 : DOT.lag }), R.animate(way([c(0, y + y0), c(far0, y + y0)]), { ...o, delay: open ? DOT.lag : 0 })];
    await Promise.all(m.map(k => k.finished)); far.forEach(s => { s.style.visibility = ''; }); R.classList.remove('over'); R.style.top = ''; swap(v, id); m.forEach(k => k.cancel()); g.remove();
  }
  async function go(v, id, at) {
    if (busy || v === view) return; busy = true; root.classList.add('busy');
    try { if (RM) swap(v, id); else await dot(v, id, at); }
    catch (e) { $$('.dot').forEach(x => x.remove()); V.r.classList.remove('over'); V.r.style.top = ''; [...V.r.children].forEach(s => { s.style.visibility = ''; }); swap(v, id); }
    busy = false; root.classList.remove('busy'); land(v, id);
  }
  /* going in adds one step to the browser's history, so its Back button returns to Hala too */
  function travel(v, id, at) {
    if (busy || v === view) return;
    if (v === 'r') { try { history.pushState({ v: 'r' }, '', '#rafeeq'); pushed = true; } catch (e) { hist = false; } go('r', id, at); }
    else if (hist && pushed) { pending = [id, at]; history.back(); setTimeout(() => { if (pending) { const p = pending; pending = null; pushed = false; go('h', ...p); } }, 300); }
    else go('h', id, at);
  }
  addEventListener('popstate', e => { const v = e.state && e.state.v === 'r' ? 'r' : 'h', p = pending || []; pending = null; pushed = v === 'r'; if (v !== view) go(v, ...p); });
  try { history.replaceState({ v: 'h' }, '', location.href.split('#')[0]); } catch (e) { hist = false; }
  if ('scrollRestoration' in history) try { history.scrollRestoration = 'manual'; } catch (e) {}
  addEventListener('pageshow', e => { if (e.persisted && view === 'r') { swap('h'); pushed = false; } });
  face.addEventListener('click', () => travel('r')); cover.addEventListener('click', () => travel('h'));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); const id = a.hash.slice(1), at = e.clientX || e.clientY ? Object.assign([e.clientX, e.clientY], { door: a.id === 'door' }) : null, inMenu = !!a.closest('.menu');
    if ('top' in a.dataset) { scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return; }
    const v = whose(id); if (v !== view) { travel(v, id, at); if (inMenu) setTimeout(() => setMenu(false), RM ? 0 : 900); return; }
    if (inMenu) setMenu(false); const t = document.getElementById(id); scrollTo({ top: id === 'home' || id === 'rafeeq' ? 0 : t.getBoundingClientRect().top + scrollY, behavior: RM ? 'auto' : 'smooth' }); if (a.classList.contains('skip')) land(v, id);
  });

  /* the film is a silent background: it runs only on screen. Its switch exists for keyboard and screen-reader users and shows only when focused */
  const film = $('#film'), fp = $('#film-pause'); let filmOn = !RM, filmSeen = false; film.muted = true;
  function label() { fp.textContent = T(filmOn ? 'pause' : 'play'); }
  function runFilm() { if (filmSeen && filmOn && !document.hidden) { if (!film.src) film.src = `media/hala-${innerWidth < 700 ? 'm' : 'd'}.mp4`; const p = film.play(); if (p) p.catch(() => {}); } else film.pause(); }
  fp.addEventListener('click', () => { filmOn = !filmOn; label(); runFilm(); }); document.addEventListener('visibilitychange', runFilm); addEventListener('touchend', () => { if (film.paused) runFilm(); }, { passive: true });
  new IntersectionObserver(e => { filmSeen = e[e.length - 1].isIntersecting; runFilm(); }, { rootMargin: '200px 0px' }).observe($('.who'));

  /* the drama photographs: one endless horizontal movement.
     Every photograph has a distance d from the centre. d sets its place, its size and its light, so nothing is ever swapped and the loop has no seam.
     The speed follows the photographs: it almost rests while one is centred and glides between two. */
  const FLOW = { every: 3.8, calm: .92, small: .84, dim: .38 };
  const reel = $('#reel'), sls = $$('.sl', reel); let pos = 0, raf = 0, last = 0, cw = 0, gap = 0, seen = false, drag = null, moved = false, push = 0;
  function measure() { cw = sls[0].offsetWidth; gap = parseFloat(getComputedStyle(reel).columnGap) || 0; draw(); }
  function draw() {
    if (RM || !cw) return; const n = sls.length, dir = root.dir === 'rtl' ? -1 : 1, s1 = FLOW.small;
    sls.forEach((s, i) => { const d = ((i - pos) % n + n * 1.5) % n - n / 2, q = Math.abs(d), k = Math.min(q, 1), e = k * k * (3 - 2 * k), size = 1 - (1 - s1) * k, x = Math.sign(d) * (k * (cw * (1 + s1) / 2 + gap) + Math.max(0, q - 1) * (cw * s1 + gap)) * dir;
      s.style.transform = `translate3d(${x.toFixed(2)}px,0,0) scale(${size.toFixed(4)})`; s.style.opacity = (1 - (1 - FLOW.dim) * e).toFixed(3); s.style.zIndex = q < .5 ? 2 : 1; });
  }
  function flow(t) {
    raf = requestAnimationFrame(flow); const dt = Math.min(.05, (t - last) / 1000); last = t; if (drag || box.open || busy || document.hidden) return;
    const v = 1 / (FLOW.every * Math.sqrt(1 - FLOW.calm ** 2)) * (1 - FLOW.calm * Math.cos(2 * Math.PI * pos)); pos += (v + push) * dt; push *= Math.pow(.02, dt); draw();
  }
  if (!RM) {
    new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; cancelAnimationFrame(raf); if (seen) { measure(); last = performance.now(); raf = requestAnimationFrame(flow); } }, { rootMargin: '80px 0px' }).observe(reel);
    new ResizeObserver(measure).observe(reel);
    reel.addEventListener('pointerdown', e => { if (e.button) return; drag = { x: e.clientX, y0: e.clientX, t: e.timeStamp, v: 0 }; moved = false; });
    addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, k = -dx / (cw * .92 + gap) * (root.dir === 'rtl' ? -1 : 1); if (Math.abs(e.clientX - drag.y0) > 7) moved = true; if (moved) { pos += k; drag.v = k / Math.max(.008, (e.timeStamp - drag.t) / 1000); draw(); } drag.x = e.clientX; drag.t = e.timeStamp; }, { passive: true });
    const up = () => { if (!drag) return; push = moved ? clamp(drag.v, -2.4, 2.4) : 0; drag = null; }; addEventListener('pointerup', up); addEventListener('pointercancel', up); reel.addEventListener('dragstart', e => e.preventDefault());
  }

  /* a photograph from the collection, whole */
  const box = $('#box'); let bi = 0, bl = GALLERY; function showBox() { const n = bl[bi], i = $('img', box); i.src = `img/${n}.webp`; i.width = PHOTOS[n][0]; i.height = PHOTOS[n][1]; i.alt = ''; $('p', box).textContent = ALT[lang][n]; i.animate && !RM && i.animate([{ opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1 }], { duration: 420, easing: 'ease-out' }); }
  function openBox(i, list) { bi = i; bl = list; showBox(); box.showModal(); } const step = d => { bi = (bi + d + bl.length) % bl.length; showBox(); };
  box.addEventListener('click', e => { const b = e.target.closest('[data-box]'); if (b) { if (+b.dataset.box) step(+b.dataset.box); else box.close(); } else if (e.target === box) box.close(); });
  box.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) step(root.dir === 'rtl' ? -d : d); }); let bx = 0; box.addEventListener('touchstart', e => { bx = e.touches[0].clientX; }, { passive: true }); box.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - bx; if (Math.abs(d) > 45) step((d < 0 ? 1 : -1) * (root.dir === 'rtl' ? -1 : 1)); });

  /* menu */
  const menu = $('#menu'), burger = $('#burger'); function menuLabel() { burger.setAttribute('aria-label', T(root.classList.contains('menu-on') ? 'close' : 'menu')); }
  function setMenu(on) { root.classList.toggle('menu-on', on); burger.setAttribute('aria-expanded', on); menuLabel(); if (on) { menu.hidden = false; void menu.offsetWidth; menu.classList.add('on'); document.body.style.overflow = 'hidden'; } else { menu.classList.remove('on'); document.body.style.overflow = ''; setTimeout(() => { if (!root.classList.contains('menu-on')) menu.hidden = true; }, RM ? 0 : 650); } }
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('on'))); addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('on')) { setMenu(false); burger.focus(); } }); addEventListener('resize', () => { if (wide() && menu.classList.contains('on')) setMenu(false); measure(); onScroll(); });

  /* scroll: the bar takes the colour of the section under it and steps aside on the way down */
  const top = $('#top'), secs = $$('[data-nav]'), themes = $('#themes'), room = $('#room'), par = $$('[data-par]'); let tick = false, th = -9, rm = -1, lastY = 0;
  function onScroll() {
    tick = false; const H = innerHeight, y = scrollY, live = secs.filter(s => !s.closest('[hidden]')), under = p => [...live].reverse().find(s => s.getBoundingClientRect().top <= p) || live[0], a = under(34), m = under(H * .45);
    top.classList.toggle('dark', a.dataset.tone === 'dark'); top.style.setProperty('--bar', getComputedStyle(a).backgroundColor);
    if (Math.abs(y - lastY) > 6) { if (!busy) root.classList.toggle('up', y > lastY && y > 300); lastY = y; }
    $$('.top__l a, .menu a').forEach(x => x.getAttribute('href') === '#' + m.dataset.nav ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
    if (view !== 'r') return;
    const r = room.getBoundingClientRect(), n = clamp(Math.floor(-r.top / (r.height - H) * 3), 0, 2); if (n !== rm) { rm = n; $$('.room__v img').forEach((i, k) => { i.classList.toggle('on', k <= n); }); $$('#room-h span').forEach((s, k) => s.classList.toggle('on', k === n)); }
    const t = themes.getBoundingClientRect(), k = Math.floor((H * .78 - t.top) / (t.height / 5)); if (k !== th) { th = k; $$('li', themes).forEach((l, i) => l.classList.toggle('lit', RM || i <= k)); }
    if (!RM) par.forEach(p => { const q = p.parentElement.getBoundingClientRect(), c = q.top + p.offsetTop + p.offsetHeight / 2; if (c > -H && c < 2 * H) p.style.transform = `translateY(${((c - H / 2) * p.dataset.par * (wide() ? 1 : .5)).toFixed(1)}px)`; });
  }
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* reveals and counting numbers */
  const count = b => { const n = +b.dataset.n, t0 = performance.now(); (function f(t) { const k = clamp((t - t0) / 1300, 0, 1); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(f); })(t0); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('in'); const b = $('b[data-n]', e.target); if (b && !RM) { b.style.minWidth = b.offsetWidth + 'px'; count(b); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv, .im, [data-words], [data-rise]').forEach(e => io.observe(e));

  root.dataset.view = 'h'; words(); onScroll();
  /* the opening lifts off the hero that is already in place underneath */
  if (root.classList.contains('intro')) { document.body.style.overflow = 'hidden'; const ms = root.classList.contains('again') ? 1250 : 2650; setTimeout(() => { root.classList.add('ready'); $('.open').style.display = 'grid'; root.classList.remove('intro'); document.body.style.overflow = ''; setTimeout(() => { $('.open').style.display = 'none'; }, 1000); }, ms); } else root.classList.add('ready');
})();
