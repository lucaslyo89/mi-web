/**
 * Comportamiento del sitio: reloj, nav, menú, scroll suave y motion de marca.
 * Motion según el design system: wipes diagonales a angle-brand, titulares que entran
 * con 24px + fade y stats que cuentan una sola vez. Con prefers-reduced-motion todo
 * pasa a cambio de estado sin animación.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const EASE_OUT = 'power3.out';      // ≈ ease-out del DS
const EASE_IN_OUT = 'power3.inOut'; // ≈ ease-in-out del DS
const SKEW = -30;                   // angle-brand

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

/* ---------- Scroll suave y estado de la nav ---------- */
let lenis: Lenis | null = null;
function initScroll() {
  if (!reduced) {
    lenis = new Lenis({ autoRaf: false, lerp: 0.12 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis?.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    root.classList.toggle('is-scrolled', y > 24);
    // La nav se esconde al bajar y vuelve al subir.
    root.classList.toggle('nav-hidden', y > 400 && y > last && !root.classList.contains('menu-open'));
    last = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Menú lateral ---------- */
function initMenu() {
  const menu = document.getElementById('menu-panel');
  if (!menu) return;
  const panel = menu.querySelector<HTMLElement>('.menu__panel')!;
  const links = menu.querySelectorAll<HTMLElement>('.menu__links a');
  const openers = document.querySelectorAll<HTMLButtonElement>('[data-menu-open]');
  let open = false;

  const setOpen = (next: boolean) => {
    open = next;
    root.classList.toggle('menu-open', next);
    openers.forEach((b) => b.setAttribute('aria-expanded', String(next)));
    if (next) {
      menu.hidden = false;
      lenis?.stop();
      if (!reduced) {
        gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.48, ease: EASE_OUT });
        gsap.fromTo(links, { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.48, ease: EASE_OUT, stagger: 0.05, delay: 0.1 });
      }
      menu.querySelector<HTMLElement>('.menu__close')?.focus();
    } else {
      lenis?.start();
      const done = () => { menu.hidden = true; openers[0]?.focus(); };
      if (reduced) done();
      else gsap.to(panel, { xPercent: 100, duration: 0.32, ease: EASE_IN_OUT, onComplete: done });
    }
  };

  openers.forEach((b) => b.addEventListener('click', () => setOpen(!open)));
  menu.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', () => setOpen(false)));
  menu.addEventListener('click', (e) => { if (e.target === menu) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) setOpen(false); });
}

/* ---------- Pantalla de carga (primera visita) ---------- */
function initLoader(): Promise<void> {
  const loader = document.querySelector<HTMLElement>('.loader');
  if (!loader || !root.classList.contains('has-loader')) return Promise.resolve();
  try { sessionStorage.setItem('lb-seen', '1'); } catch { /* sin storage */ }
  lenis?.stop();
  const count = loader.querySelector<HTMLElement>('[data-loader-count]')!;
  const fill = loader.querySelector<HTMLElement>('[data-loader-fill]')!;
  const start = loader.querySelector<HTMLElement>('[data-loader-start]')!;
  const state = { p: 0 };

  return new Promise((resolve) => {
    gsap.timeline({
      onComplete: () => {
        root.classList.remove('has-loader');
        lenis?.start();
        resolve();
      },
    })
      .to(state, {
        p: 100, duration: 1.4, ease: 'power2.inOut',
        onUpdate: () => {
          count.textContent = String(Math.round(state.p));
          fill.style.setProperty('--p', String(state.p));
        },
      })
      .to(start, { opacity: 1, duration: 0.01, repeat: 3, yoyo: true, repeatDelay: 0.08 })
      .to(loader, { clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)', duration: 0.6, ease: EASE_IN_OUT }, '+=0.1')
      .set(loader, { clearProps: 'clipPath' });
    gsap.set(loader, { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' });
  });
}

/* ---------- Cortina diagonal entre páginas ---------- */
function initCurtain() {
  const curtain = document.querySelector<HTMLElement>('.curtain');
  if (!curtain) return;
  const panel = curtain.querySelector<HTMLElement>('.curtain__panel')!;
  const title = curtain.querySelector<HTMLElement>('.curtain__title')!;
  gsap.set(panel, { skewX: SKEW, xPercent: root.classList.contains('is-arriving') ? 0 : -120 });

  // Llegada: el panel sale hacia la derecha.
  if (root.classList.contains('is-arriving')) {
    gsap.timeline({ onComplete: () => root.classList.remove('is-arriving') })
      .to(title, { opacity: 0, y: -24, duration: 0.24, ease: EASE_OUT, delay: 0.2 })
      .to(panel, { xPercent: 120, duration: 0.6, ease: EASE_IN_OUT }, '<0.1');
  }

  if (reduced) return;

  // Salida: el panel entra desde la izquierda con el nombre del destino.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const href = a.getAttribute('href') ?? '';
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    const dest = new URL(a.href, location.href);
    if (dest.origin !== location.origin || dest.pathname === location.pathname) return;

    e.preventDefault();
    const name = (a.dataset.curtain ?? a.textContent ?? '').replace(/[→↗←]/g, '').trim();
    title.textContent = name && name.length < 40 ? name : 'Lucaslyo';
    try { sessionStorage.setItem('lb-transition', '1'); } catch { /* sin storage */ }
    curtain.classList.add('is-active');
    gsap.timeline({ onComplete: () => { location.href = dest.href; } })
      .fromTo(panel, { xPercent: -120 }, { xPercent: 0, duration: 0.6, ease: EASE_IN_OUT })
      .fromTo(title, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.24, ease: EASE_OUT }, '-=0.15');
  });

  // Volver con "atrás" (bfcache): la cortina no debe quedar tapando.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    curtain.classList.remove('is-active');
    gsap.set(panel, { xPercent: -120 });
    gsap.set(title, { opacity: 0 });
  });
}

/* ---------- Entrada del hero ---------- */
function initHero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const items = hero.querySelectorAll<HTMLElement>('[data-hero-in]');
  const bars = hero.querySelectorAll<HTMLElement>('.hero__bar');
  gsap.timeline()
    .from(bars, { xPercent: 160, duration: 0.9, ease: EASE_OUT, stagger: 0.08 })
    .from(items, { y: 24, opacity: 0, duration: 0.48, ease: EASE_OUT, stagger: 0.08 }, '<0.2')
    .add(() => {
      root.classList.add('glitch-on');
      setTimeout(() => root.classList.remove('glitch-on'), 700);
    }, '-=0.2');
}

/* ---------- Titulares por línea, wipes y stats ---------- */
function initReveal() {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        y: 24, opacity: 0, duration: 0.48, ease: EASE_OUT, stagger: 0.06,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }),
    });
  });

  // Imágenes y bloques: wipe diagonal a angle-brand.
  document.querySelectorAll<HTMLElement>('[data-wipe], .card, .service').forEach((el) => {
    el.classList.add('is-wiping');
    gsap.fromTo(el,
      { '--wipe': 0 },
      {
        '--wipe': 1, duration: 0.8, ease: EASE_IN_OUT,
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        onComplete: () => el.classList.remove('is-wiping'),
      });
  });

  // Bandas: las barras entran deslizando.
  document.querySelectorAll<HTMLElement>('[data-band]').forEach((band) => {
    gsap.from(band.children, {
      xPercent: -200, opacity: 0, duration: 0.8, ease: EASE_OUT, stagger: 0.05,
      scrollTrigger: { trigger: band, start: 'top 95%', once: true },
    });
  });

  // Stats: cuentan hacia arriba una sola vez.
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix ?? '';
    const state = { v: 0 };
    el.textContent = `${prefix}0`;
    gsap.to(state, {
      v: target, duration: 1.2, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = `${prefix}${Math.round(state.v)}`; },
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
    const rows = list.querySelectorAll<HTMLElement>('.row');
    gsap.set(media, { xPercent: 10, yPercent: -50, autoAlpha: 0, scale: 0.9 });
    gsap.set(cursor, { xPercent: -50, yPercent: -150, autoAlpha: 0 });
    const mx = gsap.quickTo(media, 'x', { duration: 0.6, ease: EASE_OUT });
    const my = gsap.quickTo(media, 'y', { duration: 0.6, ease: EASE_OUT });
    const cx = gsap.quickTo(cursor, 'x', { duration: 0.3, ease: EASE_OUT });
    const cy = gsap.quickTo(cursor, 'y', { duration: 0.3, ease: EASE_OUT });
    const show = (on: boolean) => gsap.to([media, cursor], { autoAlpha: on ? 1 : 0, scale: on ? 1 : 0.9, duration: 0.24, ease: EASE_OUT, overwrite: 'auto' });

    window.addEventListener('mousemove', (e) => { mx(e.clientX); my(e.clientY); cx(e.clientX); cy(e.clientY); });
    rows.forEach((row) => row.addEventListener('mouseenter', () => {
      track.style.transform = `translateY(${-100 * Number(row.dataset.index)}%)`;
      show(true);
    }));
    list.querySelector('.rows__list')?.addEventListener('mouseleave', () => show(false));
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
  initHoverList();
  initLoader().then(() => {
    initHero();
  });
  document.fonts.ready.then(() => {
    initReveal();
    ScrollTrigger.refresh();
  });
}
