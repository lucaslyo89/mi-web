/**
 * Comportamiento de todo el sitio: reloj, menú, scroll suave y motion.
 * Con prefers-reduced-motion no hay scroll suave, marquesina, cortina ni magnetismo.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const EASE = 'power4.inOut'; // equivalente a cubic-bezier(.7,0,.3,1)

/* ---------- Reloj del footer ---------- */
function initClock() {
  const clocks = document.querySelectorAll<HTMLTimeElement>('.footer__clock');
  const tick = () => clocks.forEach((el) => {
    el.textContent = new Intl.DateTimeFormat(el.dataset.lang === 'en' ? 'en-US' : 'es-AR', {
      hour: '2-digit', minute: '2-digit', timeZone: el.dataset.tz,
    }).format(new Date());
  });
  tick();
  setInterval(tick, 15_000);
}

/* ---------- Scroll suave ---------- */
let lenis: Lenis | null = null;
function initScroll() {
  if (!reduced) {
    lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis?.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const onScroll = () => root.classList.toggle('is-scrolled', window.scrollY > 120);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Menú lateral ---------- */
function initMenu() {
  const menu = document.getElementById('menu-panel');
  if (!menu) return;
  const panel = menu.querySelector<HTMLElement>('.menu__panel')!;
  const openers = document.querySelectorAll<HTMLButtonElement>('[data-menu-open]');
  let lastOpener: HTMLElement | null = null;
  let open = false;

  const setOpen = (next: boolean) => {
    open = next;
    root.classList.toggle('menu-open', next);
    openers.forEach((b) => b.setAttribute('aria-expanded', String(next)));
    if (next) {
      menu.hidden = false;
      lenis?.stop();
      if (!reduced) gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.8, ease: EASE });
      menu.querySelector<HTMLElement>('.menu__close')?.focus();
    } else {
      lenis?.start();
      const done = () => { menu.hidden = true; lastOpener?.focus(); };
      if (reduced) done();
      else gsap.to(panel, { xPercent: 100, duration: 0.6, ease: EASE, onComplete: done });
    }
  };

  openers.forEach((b) => b.addEventListener('click', () => {
    if (open) return setOpen(false);
    lastOpener = b;
    setOpen(true);
  }));
  menu.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) setOpen(false);
  });
}

/* ---------- Loader (primera visita) y cortina entre páginas ---------- */
function initLoader(): Promise<void> {
  const loader = document.querySelector<HTMLElement>('.loader');
  if (!loader || !root.classList.contains('has-loader')) return Promise.resolve();
  try { sessionStorage.setItem('lb-seen', '1'); } catch { /* sin storage */ }
  lenis?.stop();
  const words = (loader.dataset.words ?? '').split('|');
  const text = loader.querySelector<HTMLElement>('.loader__text')!;
  return new Promise((resolve) => {
    const tl = gsap.timeline({
      onComplete: () => {
        root.classList.remove('has-loader');
        lenis?.start();
        resolve();
      },
    });
    tl.from(loader.querySelector('.loader__word'), { opacity: 0, y: 20, duration: 0.5, ease: 'power2.out' });
    words.slice(1).forEach((w, i) => {
      tl.call(() => { text.textContent = w; }, [], i === 0 ? '+=0.45' : '+=0.13');
    });
    tl.to(loader, { yPercent: -100, duration: 0.9, ease: EASE }, '+=0.3');
    tl.to(loader.querySelector('.loader__curve'), { scaleY: 0, transformOrigin: '50% 0', duration: 0.9, ease: EASE }, '<');
  });
}

function initCurtain() {
  const curtain = document.querySelector<HTMLElement>('.curtain');
  if (!curtain) return;
  const title = curtain.querySelector<HTMLElement>('.curtain__title')!;

  // Llegada: la cortina cubre la página y sube.
  if (root.classList.contains('is-arriving')) {
    gsap.timeline()
      .from(title, { opacity: 0, y: 20, duration: 0.4, ease: 'power2.out' })
      .to(curtain, { y: () => -window.innerHeight * 1.1, duration: 0.8, ease: EASE, delay: 0.25 })
      .add(() => {
        root.classList.remove('is-arriving');
        gsap.set(curtain, { clearProps: 'all' });
      });
  }

  if (reduced) return;

  // Salida: la cortina sube desde abajo con el nombre del destino.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const href = a.getAttribute('href') ?? '';
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    const dest = new URL(a.href, location.href);
    if (dest.origin !== location.origin) return;
    if (dest.pathname === location.pathname) return;

    e.preventDefault();
    const name = a.dataset.curtain ?? a.querySelector('.work-row__name, .card__title, .case__next-title')?.textContent ?? a.textContent ?? '';
    title.textContent = name.trim().length && name.trim().length < 40 ? name.trim() : 'Lucas Benítez';
    try { sessionStorage.setItem('lb-transition', '1'); } catch { /* sin storage */ }
    curtain.classList.add('is-active');
    gsap.fromTo(curtain, { y: () => window.innerHeight * 1.1, yPercent: 0 }, {
      y: 0,
      yPercent: 0, duration: 0.7, ease: EASE,
      onComplete: () => { location.href = dest.href; },
    });
  });

  // Volver con el botón "atrás" (bfcache): la cortina no debe quedar cubriendo.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      curtain.classList.remove('is-active');
      gsap.set(curtain, { clearProps: 'all' });
    }
  });
}

/* ---------- Marquesina del nombre ---------- */
function initMarquee() {
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((el) => {
    const track = el.querySelector<HTMLElement>('.marquee__track')!;
    const items = track.children.length;
    const wrap = gsap.utils.wrap(-100 / items, 0);
    const setX = gsap.quickSetter(track, 'xPercent');
    const BASE_SPEED = 0.035; // % por frame
    let x = 0;
    let direction = -1; // -1: hacia la izquierda (bajando), 1: hacia la derecha (subiendo)
    let boost = 0;
    ScrollTrigger.create({
      onUpdate: (self) => {
        direction = self.direction === 1 ? -1 : 1;
        boost = Math.min(Math.abs(self.getVelocity()) / 300, 6);
      },
    });
    gsap.ticker.add((_t, delta) => {
      boost *= 0.92;
      x = wrap(x + direction * BASE_SPEED * (1 + boost) * (delta / 16.67));
      setX(x);
    });
  });
}

/* ---------- Reveal de textos por línea ---------- */
function initReveal() {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 100, duration: 0.9, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      }),
    });
  });
}

/* ---------- Botones magnéticos ---------- */
function initMagnetic() {
  if (!canHover) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = Number(el.dataset.magnetic) || 0.3;
    const inner = el.querySelector<HTMLElement>('[data-magnetic-inner]');
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    const ixTo = inner && gsap.quickTo(inner, 'x', { duration: 0.6, ease: 'power3.out' });
    const iyTo = inner && gsap.quickTo(inner, 'y', { duration: 0.6, ease: 'power3.out' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * strength); yTo(dy * strength);
      ixTo?.(dx * strength * 0.5); iyTo?.(dy * strength * 0.5);
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)' });
      if (inner) gsap.to(inner, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

/* ---------- Imagen flotante en las filas de trabajos ---------- */
function initHoverList() {
  if (!canHover) return;
  document.querySelectorAll<HTMLElement>('[data-hover-list]').forEach((list) => {
    const media = list.querySelector<HTMLElement>('.hover-media')!;
    const track = list.querySelector<HTMLElement>('.hover-media__track')!;
    const cursor = list.querySelector<HTMLElement>('.hover-cursor')!;
    const rows = list.querySelectorAll<HTMLElement>('.work-row');
    const mx = gsap.quickTo(media, 'left', { duration: 0.8, ease: 'power3.out' });
    const my = gsap.quickTo(media, 'top', { duration: 0.8, ease: 'power3.out' });
    const cx = gsap.quickTo(cursor, 'left', { duration: 0.45, ease: 'power3.out' });
    const cy = gsap.quickTo(cursor, 'top', { duration: 0.45, ease: 'power3.out' });

    const show = (on: boolean) => gsap.to([media, cursor], {
      scale: on ? 1 : 0, duration: 0.4, ease: 'power3.out', overwrite: 'auto',
    });
    gsap.set([media, cursor], { xPercent: -50, yPercent: -50, scale: 0 });

    window.addEventListener('mousemove', (e) => {
      mx(e.clientX); my(e.clientY); cx(e.clientX); cy(e.clientY);
    });
    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => {
        const visible = [...rows].filter((r) => !r.hidden);
        const i = Number(row.dataset.index);
        track.style.transform = `translateY(${-100 * i}%)`;
        show(visible.length > 0);
      });
    });
    list.querySelector('.work-rows__list')?.addEventListener('mouseleave', () => show(false));
  });
}

/* ---------- Parallax y footer ---------- */
function initParallax() {
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = Number(el.dataset.parallax) || 0;
    gsap.fromTo(el, { y: () => -speed * window.innerHeight * 0.5 }, {
      y: () => speed * window.innerHeight * 0.5, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    });
  });
  document.querySelectorAll<HTMLElement>('[data-footer-curve]').forEach((el) => {
    gsap.fromTo(el, { scaleY: 1 }, {
      scaleY: 0, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom 40%', scrub: true },
    });
  });
}

/* ---------- Arranque ---------- */
initClock();
initScroll();
initMenu();
initCurtain();

if (reduced) {
  root.classList.remove('has-loader');
} else {
  initLoader();
  initMarquee();
  initMagnetic();
  initHoverList();
  initParallax();
  document.fonts.ready.then(() => {
    initReveal();
    ScrollTrigger.refresh();
  });
}
