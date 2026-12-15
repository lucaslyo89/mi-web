/**
 * Comportamiento del sitio: reloj, menú, scroll suave y motion.
 * Motion suave: curvas largas (power4.inOut / expo.out), textos que suben dentro de una
 * máscara, barridos diagonales con borde difuminado y una cortina con inclinación leve.
 * Con prefers-reduced-motion todo pasa a cambio de estado sin animación.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const EASE = 'power4.inOut';   // ≈ cubic-bezier(.7, 0, .3, 1)
const EASE_OUT = 'expo.out';   // ≈ cubic-bezier(.16, 1, .3, 1)
const SKEW = -14;              // angle-soft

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

/* ---------- Scroll suave y botón de menú flotante ---------- */
let lenis: Lenis | null = null;
function initScroll() {
  if (!reduced) {
    lenis = new Lenis({ autoRaf: false, lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis?.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  // El botón circular aparece cuando la nav ya quedó arriba.
  const onScroll = () => root.classList.toggle('is-scrolled', window.scrollY > 160);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Menú lateral ---------- */
function initMenu() {
  const menu = document.getElementById('menu-panel');
  if (!menu) return;
  const panel = menu.querySelector<HTMLElement>('.menu__panel')!;
  const backdrop = menu.querySelector<HTMLElement>('.menu__backdrop')!;
  const items = menu.querySelectorAll<HTMLElement>('.menu__label, .menu__links a, .menu__lang');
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
      if (!reduced) {
        gsap.killTweensOf([panel, backdrop, items]);
        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' });
        gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.9, ease: EASE });
        gsap.fromTo(items, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: EASE_OUT, stagger: 0.05, delay: 0.35, clearProps: 'transform,opacity' });
      }
      menu.querySelector<HTMLElement>('.menu__close')?.focus();
    } else {
      lenis?.start();
      const done = () => { menu.hidden = true; lastOpener?.focus(); };
      if (reduced) return done();
      gsap.killTweensOf([panel, backdrop, items]);
      gsap.to(backdrop, { opacity: 0, duration: 0.6, ease: 'power2.inOut' });
      gsap.to(panel, { xPercent: 100, duration: 0.7, ease: EASE, onComplete: done });
    }
  };

  openers.forEach((b) => b.addEventListener('click', () => {
    if (open) return setOpen(false);
    lastOpener = b;
    setOpen(true);
  }));
  menu.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) setOpen(false); });
}

/* ---------- Botones magnéticos (botón de menú y links de la nav) ---------- */
function initMagnetic() {
  if (!canHover) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = Number(el.dataset.magnetic) || 0.3;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    });
    el.addEventListener('mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)' }));
  });
}

/* ---------- Pantalla de carga (primera visita) ---------- */
function initLoader(): Promise<void> {
  const loader = document.querySelector<HTMLElement>('.loader');
  if (!loader || !root.classList.contains('has-loader')) return Promise.resolve();
  try { sessionStorage.setItem('lb-seen', '1'); } catch { /* sin storage */ }
  lenis?.stop();
  const inner = loader.querySelector<HTMLElement>('.loader__inner')!;
  const count = loader.querySelector<HTMLElement>('[data-loader-count]')!;
  const fill = loader.querySelector<HTMLElement>('[data-loader-fill]')!;
  const start = loader.querySelector<HTMLElement>('[data-loader-start]')!;
  const state = { p: 0 };
  // Sale hacia arriba con el borde inferior inclinado: barrido diagonal suave.
  gsap.set(loader, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 115%)' });

  return new Promise((resolve) => {
    gsap.timeline({
      onComplete: () => {
        root.classList.remove('has-loader');
        gsap.set(loader, { clearProps: 'clipPath' });
        lenis?.start();
        resolve();
      },
    })
      .from(inner, { y: 20, opacity: 0, duration: 0.8, ease: EASE_OUT })
      .to(state, {
        p: 100, duration: 1.6, ease: 'power2.inOut',
        onUpdate: () => {
          count.textContent = String(Math.round(state.p));
          fill.style.setProperty('--p', String(state.p));
        },
      }, '<0.1')
      .to(start, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.2')
      .to(inner, { y: -30, opacity: 0, duration: 0.6, ease: 'power2.in' }, '+=0.25')
      .to(loader, { clipPath: 'polygon(0% 0%, 100% 0%, 100% -15%, 0% 0%)', duration: 1.1, ease: EASE }, '<0.15');
  });
}

/* ---------- Cortina entre páginas: barrido en diagonal suave ---------- */
function initCurtain() {
  const curtain = document.querySelector<HTMLElement>('.curtain');
  if (!curtain) return;
  const panel = curtain.querySelector<HTMLElement>('.curtain__panel')!;
  const title = curtain.querySelector<HTMLElement>('.curtain__title')!;
  gsap.set(panel, { skewX: SKEW, xPercent: root.classList.contains('is-arriving') ? 0 : -130 });

  // Llegada: el título se va y el panel sigue de largo hacia la derecha.
  if (root.classList.contains('is-arriving')) {
    gsap.timeline({ onComplete: () => root.classList.remove('is-arriving') })
      .to(title, { opacity: 0, y: -30, duration: 0.5, ease: 'power2.in', delay: 0.15 })
      .to(panel, { xPercent: 130, duration: 1.1, ease: EASE }, '<0.2');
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
    const name = (a.dataset.curtain ?? a.textContent ?? '').replace(/[→↗←]/g, '').replace(/^\s*\d{2}\s*/, '').trim();
    title.textContent = name && name.length < 40 ? name : 'Lucaslyo';
    try { sessionStorage.setItem('lb-transition', '1'); } catch { /* sin storage */ }
    curtain.classList.add('is-active');
    gsap.timeline({ onComplete: () => { location.href = dest.href; } })
      .fromTo(panel, { xPercent: -130 }, { xPercent: 0, duration: 1, ease: EASE })
      .fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: EASE_OUT }, '-=0.35');
  });

  // Volver con "atrás" (bfcache): la cortina no debe quedar tapando.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    curtain.classList.remove('is-active');
    gsap.set(panel, { xPercent: -130 });
    gsap.set(title, { opacity: 0 });
  });
}

/* ---------- Entrada del hero ---------- */
function initHero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const words = hero.querySelectorAll<HTMLElement>('[data-hero-word]');
  const items = hero.querySelectorAll<HTMLElement>('[data-hero-in]');
  const bars = hero.querySelectorAll<HTMLElement>('.hero__bar');
  const lines = hero.querySelectorAll<HTMLElement>('.hero__line');
  const photo = hero.querySelector<HTMLElement>('.hero__photo');
  gsap.set([photo, words, items], { visibility: 'visible' });
  gsap.timeline()
    .from(photo, { opacity: 0, scale: 1.08, duration: 2, ease: 'power3.out' })
    .from(bars, { xPercent: 120, opacity: 0, duration: 1.6, ease: EASE_OUT, stagger: 0.12 }, '<0.2')
    .from(lines, { opacity: 0, duration: 1.2, ease: 'power2.out', stagger: 0.1 }, '<0.3')
    .from(words, { yPercent: 110, duration: 1.3, ease: EASE_OUT, stagger: 0.12 }, '<0.1')
    .from(items, { y: 30, opacity: 0, duration: 1.1, ease: EASE_OUT, stagger: 0.1 }, '<0.35');
}

/* ---------- Textos por línea, barridos, bandas y stats ---------- */
function initReveal() {
  // Cada línea sube dentro de su máscara.
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'rl', autoSplit: true,
      onSplit: (self) => {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 115, duration: 1.1, ease: EASE_OUT, stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
  });

  // Imágenes y bloques: barrido diagonal con borde difuminado y un leve ascenso.
  document.querySelectorAll<HTMLElement>('[data-wipe], .card, .service').forEach((el) => {
    el.classList.add('is-wiping');
    gsap.fromTo(el,
      { '--wipe': 0, y: 30 },
      {
        '--wipe': 1, y: 0, duration: 1.4, ease: 'power3.inOut',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onComplete: () => { el.classList.remove('is-wiping'); gsap.set(el, { clearProps: 'transform' }); },
      });
  });

  // Bandas: las barras entran deslizando.
  document.querySelectorAll<HTMLElement>('[data-band]').forEach((band) => {
    gsap.from(band.children, {
      xPercent: -120, opacity: 0, duration: 1.4, ease: EASE_OUT, stagger: 0.08,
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
      v: target, duration: 1.8, ease: 'power3.out',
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
    gsap.set(media, { xPercent: 10, yPercent: -50, autoAlpha: 0, scale: 0.6 });
    gsap.set(cursor, { xPercent: -50, yPercent: -150, autoAlpha: 0, scale: 0.6 });
    const mx = gsap.quickTo(media, 'x', { duration: 0.8, ease: 'power3.out' });
    const my = gsap.quickTo(media, 'y', { duration: 0.8, ease: 'power3.out' });
    const cx = gsap.quickTo(cursor, 'x', { duration: 0.45, ease: 'power3.out' });
    const cy = gsap.quickTo(cursor, 'y', { duration: 0.45, ease: 'power3.out' });
    const show = (on: boolean) => gsap.to([media, cursor], { autoAlpha: on ? 1 : 0, scale: on ? 1 : 0.6, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });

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
  initMagnetic();
  initHoverList();
  initLoader().then(() => {
    initHero();
  });
  document.fonts.ready.then(() => {
    initReveal();
    ScrollTrigger.refresh();
  });
}
