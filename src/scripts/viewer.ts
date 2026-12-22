/**
 * Visor de imágenes de los casos (marcado y estilos en src/components/Viewer.astro).
 * Toma, en orden, las imágenes y videos del cuerpo del caso y los abre a pantalla completa.
 */
const MAX = 4;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Versiones del srcset ordenadas por ancho. */
function sources(img: HTMLImageElement) {
  const set = (img.getAttribute('srcset') ?? '').split(',').map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  set.sort((a, b) => parseInt(a[1] ?? '0') - parseInt(b[1] ?? '0'));
  const all = set.map((c) => c[0]);
  const fallback = img.currentSrc || img.src;
  return { small: all.find((_, i) => parseInt(set[i][1]) >= 400) ?? all[0] ?? fallback, large: all.at(-1) ?? fallback };
}

export function initViewer(body: HTMLElement, viewer: HTMLDialogElement) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = <T extends HTMLElement>(s: string) => viewer.querySelector<T>(s)!;
  const stage = $('.viewer__stage'), frame = $('.viewer__frame'), caption = $('.viewer__caption'), count = $('.viewer__count'), thumbs = $('.viewer__thumbs');
  const btn = (act: string) => $<HTMLButtonElement>(`[data-act="${act}"]`);
  const fsBtn = btn('fullscreen');
  if (!document.fullscreenEnabled) fsBtn.hidden = true; // iPhone no deja poner un elemento en pantalla completa

  // ---------- Elementos del caso ----------
  const items = [...body.querySelectorAll<HTMLElement>(':scope > p > img, :scope > p > .case-video')].map((el) => {
    const img = (el.matches('img') ? el : el.querySelector('img')) as HTMLImageElement;
    const video = el.querySelector('video');
    const alt = video?.getAttribute('aria-label') ?? img.alt;
    const label = `${viewer.dataset.zoomLabel}: ${alt}`;
    el.dataset.zoom = '';
    if (video) {
      // El video ya tiene su botón de pausa: para ampliarlo con teclado va un botón propio al lado
      const zoom = Object.assign(document.createElement('button'), { type: 'button', className: 'case-video__toggle case-video__zoom' });
      zoom.setAttribute('aria-label', label);
      el.append(zoom);
    } else {
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', label);
    }
    return { el, img, video, alt, src: sources(img) };
  });
  if (!items.length) return;

  // Miniaturas
  const thumbButtons = items.map((it, i) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: it.video ? 'is-video' : '' });
    b.setAttribute('aria-label', `${i + 1}. ${it.alt}`);
    const im = Object.assign(document.createElement('img'), { alt: '', loading: 'lazy', decoding: 'async' });
    im.dataset.src = it.src.small;
    b.append(im);
    b.addEventListener('click', () => show(i));
    thumbs.append(b);
    return b;
  });

  // ---------- Mostrar ----------
  let current = 0;
  let media: HTMLImageElement | HTMLVideoElement | null = null;
  let scale = 1, tx = 0, ty = 0;

  const isImage = () => media instanceof HTMLImageElement;
  const apply = (ease = false) => {
    if (!media) return;
    viewer.classList.toggle('is-easing', ease);
    media.style.transform = scale === 1 && !tx && !ty ? '' : `translate(${tx}px, ${ty}px) scale(${scale})`;
    viewer.classList.toggle('is-zoomed', scale > 1);
    btn('zoom-in').disabled = !isImage() || scale >= MAX;
    btn('zoom-out').disabled = !isImage() || scale <= 1;
  };
  const bound = () => {
    if (!media) return;
    const mx = Math.max(0, (media.offsetWidth * scale - stage.clientWidth) / 2);
    const my = Math.max(0, (media.offsetHeight * scale - stage.clientHeight) / 2);
    tx = clamp(tx, -mx, mx); ty = clamp(ty, -my, my);
  };
  /** Zoom hacia un punto (coordenadas desde el centro del escenario). */
  const zoomTo = (s: number, cx = 0, cy = 0, ease = true) => {
    if (!isImage()) return;
    s = clamp(s, 1, MAX);
    const k = s / scale;
    tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k; scale = s;
    if (s === 1) tx = ty = 0;
    bound(); apply(ease);
  };
  const fromCenter = (x: number, y: number) => { const r = stage.getBoundingClientRect(); return [x - r.left - r.width / 2, y - r.top - r.height / 2]; };

  function show(i: number) {
    current = (i + items.length) % items.length;
    const it = items[current];
    scale = 1; tx = ty = 0;
    frame.classList.add('is-loading');
    if (it.video) {
      media = Object.assign(document.createElement('video'), { src: it.video.src, muted: true, loop: true, playsInline: true, controls: true, autoplay: !reduce, poster: it.src.large });
      media.setAttribute('aria-label', it.alt);
      media.addEventListener('loadeddata', () => frame.classList.remove('is-loading'), { once: true });
      setTimeout(() => frame.classList.remove('is-loading'), 400); // el póster ya alcanza
    } else {
      const img = Object.assign(document.createElement('img'), { alt: it.alt, decoding: 'async', draggable: false });
      img.addEventListener('load', () => frame.classList.remove('is-loading'), { once: true });
      img.src = it.src.large;
      media = img;
    }
    frame.replaceChildren(media);
    apply();
    caption.textContent = it.alt;
    count.textContent = `${current + 1} / ${items.length}`;
    thumbButtons.forEach((b, j) => b.setAttribute('aria-current', String(j === current)));
    const tb = thumbButtons[current];
    thumbs.scrollTo({ left: tb.offsetLeft - thumbs.clientWidth / 2 + tb.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    // Se adelantan la anterior y la siguiente
    for (const d of [1, -1]) { const n = items[(current + d + items.length) % items.length]; if (!n.video) new Image().src = n.src.large; }
  }

  const open = (i: number) => {
    thumbButtons.forEach((b) => { const im = b.firstElementChild as HTMLImageElement; if (!im.src) im.src = im.dataset.src!; });
    viewer.showModal();
    show(i);
    document.documentElement.classList.add('viewer-open');
    window.dispatchEvent(new Event('lb:scroll-lock'));
  };
  const close = () => viewer.close();
  viewer.addEventListener('close', () => {
    frame.replaceChildren(); media = null;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    document.documentElement.classList.remove('viewer-open');
    window.dispatchEvent(new Event('lb:scroll-unlock'));
  });

  items.forEach((it, i) => {
    it.el.addEventListener('click', (e) => { const b = (e.target as Element).closest('.case-video__toggle'); if (!b || b.matches('.case-video__zoom')) open(i); });
    it.el.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === it.el) { e.preventDefault(); open(i); } });
  });

  // ---------- Botones y teclado ----------
  const toggleFullscreen = () => {
    if (fsBtn.hidden) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else viewer.requestFullscreen().catch(() => {});
  };
  document.addEventListener('fullscreenchange', () => {
    const on = document.fullscreenElement === viewer;
    viewer.classList.toggle('is-fullscreen', on);
    fsBtn.setAttribute('aria-label', on ? viewer.dataset.fsExitLabel! : viewer.dataset.fsLabel!);
    requestAnimationFrame(() => { bound(); apply(); });
  });
  const actions: Record<string, () => void> = {
    prev: () => show(current - 1), next: () => show(current + 1), close,
    'zoom-in': () => zoomTo(scale * 1.6), 'zoom-out': () => zoomTo(scale / 1.6), fullscreen: toggleFullscreen,
  };
  viewer.querySelectorAll<HTMLButtonElement>('[data-act]').forEach((b) => b.addEventListener('click', () => actions[b.dataset.act!]()));
  viewer.addEventListener('keydown', (e) => {
    if ((e.target as Element).closest('video')) return;
    const k: Record<string, () => void> = { ArrowLeft: actions.prev, ArrowRight: actions.next, '+': actions['zoom-in'], '=': actions['zoom-in'], '-': actions['zoom-out'], '0': () => zoomTo(1), f: toggleFullscreen, F: toggleFullscreen };
    if (k[e.key]) { e.preventDefault(); k[e.key](); }
  });

  // ---------- Gestos: arrastrar, pellizcar, deslizar y doble toque ----------
  const pointers = new Map<number, { x: number; y: number }>();
  let start = { x: 0, y: 0, tx: 0, ty: 0 }, moved = false, pinch: { d: number; s: number; mx: number; my: number; tx: number; ty: number } | null = null;
  let lastTap = { t: 0, x: 0, y: 0 };
  let downOnMedia = false; // con la captura del puntero, el pointerup siempre apunta al escenario
  const pinchState = () => {
    const [a, b] = [...pointers.values()];
    const [mx, my] = fromCenter((a.x + b.x) / 2, (a.y + b.y) / 2);
    return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx, my };
  };

  stage.addEventListener('pointerdown', (e) => {
    const t = e.target as Element;
    if (t.closest('button') || t.closest('video') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (!pointers.size) downOnMedia = !!media && (t === media || media.contains(t));
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2 && isImage()) { const p = pinchState(); pinch = { ...p, s: scale, tx, ty }; moved = true; }
    else if (pointers.size === 1) { start = { x: e.clientX, y: e.clientY, tx, ty }; moved = false; }
  });
  stage.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId) || !media) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size >= 2) {
      const p = pinchState();
      const s = clamp(pinch.s * (p.d / pinch.d), 1, MAX), k = s / pinch.s;
      scale = s;
      tx = pinch.mx - (pinch.mx - pinch.tx) * k + (p.mx - pinch.mx);
      ty = pinch.my - (pinch.my - pinch.ty) * k + (p.my - pinch.my);
      bound(); apply();
      return;
    }
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
    if (!moved) return;
    if (scale > 1) { viewer.classList.add('is-panning'); tx = start.tx + dx; ty = start.ty + dy; bound(); apply(); }
    else if (!reduce) { media.style.transform = `translateX(${dx * 0.6}px)`; media.style.opacity = String(1 - Math.min(0.4, Math.abs(dx) / 600)); }
  });
  const end = (e: PointerEvent) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    viewer.classList.remove('is-panning');
    if (pinch) {
      if (pointers.size === 1) { const [p] = [...pointers.values()]; start = { x: p.x, y: p.y, tx, ty }; }
      if (pointers.size < 2) pinch = null;
      return;
    }
    if (pointers.size || !media) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    media.style.opacity = '';
    if (moved) {
      if (scale === 1) {
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.2) { show(current + (dx < 0 ? 1 : -1)); return; }
        apply(true);
      }
      return;
    }
    // Toque o clic sin arrastre
    const onMedia = downOnMedia;
    const now = performance.now();
    if (onMedia && now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
      const [cx, cy] = fromCenter(e.clientX, e.clientY);
      zoomTo(scale > 1 ? 1 : 2.5, cx, cy);
      lastTap.t = 0;
    } else {
      lastTap = { t: now, x: e.clientX, y: e.clientY };
      if (!onMedia && scale === 1) close(); // tocar afuera de la imagen cierra
    }
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('wheel', (e) => {
    if (!isImage()) return;
    e.preventDefault();
    const [cx, cy] = fromCenter(e.clientX, e.clientY);
    zoomTo(scale * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), cx, cy, false);
  }, { passive: false });
  window.addEventListener('resize', () => { if (viewer.open) { bound(); apply(); } });
}
