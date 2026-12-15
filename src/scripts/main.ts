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

/* ---------- Pantalla de carga (primera visita) ----------
   Las tres L se dibujan en contorno, se llena de abajo hacia arriba con un borde diagonal que sigue
   el porcentaje y, al completarse, las L se abren en diagonal y vuelven a su lugar. Después la pantalla sale
   hacia arriba con el borde inferior inclinado. */
function initLoader(): Promise<void> {
  const loader = document.querySelector<HTMLElement>('.loader');
  if (!loader || !root.classList.contains('has-loader')) return Promise.resolve();
  try { sessionStorage.setItem('lb-seen', '1'); } catch { /* sin storage */ }
  lenis?.stop();
  const inner = loader.querySelector<HTMLElement>('.loader__inner')!;
  const outline = loader.querySelectorAll<SVGPathElement>('.loader__outline path');
  const poly = loader.querySelector<SVGPolygonElement>('[data-loader-poly]')!;
  const layers = loader.querySelectorAll<SVGPathElement>('.iso__l');
  const count = loader.querySelector<HTMLElement>('[data-loader-count]')!;
  const meta = loader.querySelector<HTMLElement>('.loader__meta')!;
  const state = { p: 0 };
  const W = 568, H = 459;
  const SLANT = 90; // inclinación del borde de llenado, en unidades del isotipo
  const draw = () => {
    const level = H - state.p * (H + SLANT);
    poly.setAttribute('points', `0,${level + SLANT} ${W},${level} ${W},${H} 0,${H}`);
    count.textContent = String(Math.round(state.p * 100));
  };
  draw();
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
      .from(meta, { opacity: 0, y: 12, duration: 0.8, ease: EASE_OUT })
      .to(outline, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.15 }, 0)
      .to(state, { p: 1, duration: 1.7, ease: 'power2.inOut', onUpdate: draw }, 0.35)
      .to(outline, { opacity: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3')
      // La "L" chica toma impulso en diagonal y vuelve a su lugar.
      .to(layers, { x: (i) => i * 14, y: (i) => -i * 14, duration: 0.35, ease: 'power2.out', stagger: 0.05 }, '<')
      .to(layers, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)', stagger: 0.05 })
      .to(inner, { y: -30, opacity: 0, duration: 0.6, ease: 'power2.in' }, '-=0.35')
      .to(loader, { clipPath: 'polygon(0% 0%, 100% 0%, 100% -15%, 0% 0%)', duration: 1.1, ease: EASE }, '<0.15');
  });
}

/* ---------- Cortina entre páginas ----------
   Salida: el menú (si está abierto) retira su contenido, la página se aleja apenas y entran
   dos capas en diagonal suave (acento y navy). Con la pantalla tapada, el nombre del destino
   sube desde una máscara y una línea fina crece debajo.
   Llegada: el nombre se va, las capas salen escalonadas y la página nueva se asienta. */
function initCurtain() {
  const curtain = document.querySelector<HTMLElement>('.curtain');
  if (!curtain) return;
  const panels = curtain.querySelectorAll<HTMLElement>('.curtain__panel');
  const text = curtain.querySelector<HTMLElement>('.curtain__text')!;
  const line = curtain.querySelector<HTMLElement>('.curtain__line')!;
  const title = curtain.querySelector<HTMLElement>('.curtain__title')!;
  const logoLayers = curtain.querySelectorAll<SVGPathElement>('.curtain__logo .iso__l');
  const page = () => document.querySelectorAll<HTMLElement>('#main, .footer, .nav');
  const arriving = root.classList.contains('is-arriving');
  // x: 0 anula el translateX del CSS: el movimiento va solo por xPercent.
  gsap.set(panels, { x: 0, skewX: SKEW, xPercent: arriving ? 0 : -130 });
  gsap.set(title, { opacity: 1 });
  gsap.set(text, { yPercent: arriving ? 0 : 110 });
  gsap.set(line, { scaleX: arriving ? 1 : 0 });
  gsap.set(logoLayers, arriving ? { opacity: 1 } : { x: -120, y: 120, opacity: 0 });

  if (arriving) {
    const content = document.querySelectorAll<HTMLElement>('#main, .footer');
    gsap.timeline({ onComplete: () => root.classList.remove('is-arriving') })
      .to(text, { yPercent: -110, duration: 0.6, ease: 'power3.in', delay: 0.1 })
      // Las L del isotipo salen en diagonal, de la chica a la grande.
      .to([...logoLayers].reverse(), { x: 150, y: -150, opacity: 0, duration: 0.6, ease: 'power3.in', stagger: 0.06 }, '<')
      .to(line, { scaleX: 0, transformOrigin: '100% 50%', duration: 0.6, ease: 'power3.in' }, '<')
      // El panel navy sale primero y deja ver por un instante la capa de acento.
      .to([...panels].reverse(), { xPercent: 130, duration: 1.2, ease: EASE, stagger: 0.09 }, '-=0.15')
      .fromTo(content, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.3, ease: EASE_OUT, clearProps: 'transform,opacity' }, '<0.45');
  }

  if (reduced) return;

  let leaving = false;
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!a || leaving || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const href = a.getAttribute('href') ?? '';
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    const dest = new URL(a.href, location.href);
    if (dest.origin !== location.origin || dest.pathname === location.pathname) return;

    e.preventDefault();
    leaving = true;
    const name = (a.dataset.curtain ?? a.textContent ?? '').replace(/[→↗←]/g, '').replace(/^\s*\d{2}\s*/, '').trim();
    text.textContent = name && name.length < 40 ? name : 'Lucaslyo';
    const toHome = /\/(es|en)\/?$/.test(dest.pathname) || a.classList.contains('nav__brand');
    curtain.classList.toggle('curtain--home', toHome);
    try { sessionStorage.setItem('lb-transition', '1'); } catch { /* sin storage */ }
    curtain.classList.add('is-active');

    const tl = gsap.timeline({ onComplete: () => { location.href = dest.href; } });
    // Si el menú está abierto, primero se retira su contenido para que nada se cruce con el título.
    const menuItems = root.classList.contains('menu-open')
      ? document.querySelectorAll<HTMLElement>('.menu__label, .menu__links a, .menu__lang, .menu__close')
      : null;
    if (menuItems) tl.to(menuItems, { opacity: 0, x: -24, duration: 0.35, ease: 'power2.in', stagger: 0.03 });
    tl.to(page(), { y: -30, opacity: 0.5, duration: 1, ease: EASE }, menuItems ? '-=0.1' : 0)
      .fromTo(panels, { xPercent: -130 }, { xPercent: 0, duration: 1, ease: EASE, stagger: 0.09 }, '<')
      // El título entra recién con la pantalla tapada.
      .to(text, { yPercent: 0, duration: 0.7, ease: EASE_OUT }, '>-0.05')
      .to(line, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.7, ease: 'power3.inOut' }, '<0.1')
      .to(logoLayers, { x: 0, y: 0, opacity: 1, duration: 0.8, ease: EASE_OUT, stagger: 0.08 }, '<-0.1');
  });

  // Volver con "atrás" (bfcache): la cortina no debe quedar tapando.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false;
    curtain.classList.remove('is-active');
    gsap.set(panels, { xPercent: -130 });
    gsap.set(text, { yPercent: 110 });
    gsap.set(line, { scaleX: 0 });
    gsap.set(logoLayers, { x: -120, y: 120, opacity: 0 });
    gsap.set(page(), { clearProps: 'transform,opacity' });
    document.querySelectorAll<HTMLElement>('.menu__label, .menu__links a, .menu__lang, .menu__close').forEach((el) => gsap.set(el, { clearProps: 'transform,opacity' }));
  });
}

/* ---------- Entrada del hero y sus escenas ----------
   Escena 1: retrato delante del isotipo. Escena 2: el retrato baja y las tres L se separan.
   Se alternan cada 7 s mientras el hero está a la vista. */
function initHero(delay = 0) {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const words = hero.querySelectorAll<HTMLElement>('[data-hero-word]');
  const items = hero.querySelectorAll<HTMLElement>('[data-hero-in]');
  const bars = hero.querySelectorAll<HTMLElement>('.hero__bar');
  const lines = hero.querySelectorAll<HTMLElement>('.hero__line');
  const photo = hero.querySelector<HTMLElement>('.hero__photo');
  const mark = hero.querySelector<HTMLElement>('.hero__mark');
  const art = hero.querySelector<HTMLElement>('.hero__ba');
  const ghost = hero.querySelector<SVGElement>('.ba__ghost');
  const [l1, l2, l3] = [...hero.querySelectorAll<HTMLElement>('.ba__l')];
  const dots = hero.querySelectorAll<HTMLElement>('.hero__dots li');
  gsap.set([photo, mark, words, items, hero.querySelector('.hero__dots')], { visibility: 'visible' });
  dots[0]?.classList.add('is-on');

  gsap.timeline({ delay })
    // Las tres L entran escalonadas en diagonal, de la grande a la chica.
    .from([l1, l2, l3], { xPercent: -6, yPercent: 8, opacity: 0, duration: 1.6, ease: EASE_OUT, stagger: 0.14 })
    .from(ghost, { xPercent: -3, yPercent: 4, opacity: 0, duration: 1.4, ease: EASE_OUT }, 0.6)
    .from(photo, { y: 80, opacity: 0, duration: 1.6, ease: EASE_OUT }, 0.45)
    .from(bars, { xPercent: 120, opacity: 0, duration: 1.6, ease: EASE_OUT, stagger: 0.12 }, 0.6)
    .from(lines, { opacity: 0, duration: 1.2, ease: 'power2.out', stagger: 0.1 }, 0.4)
    .from(words, { yPercent: 110, duration: 1.3, ease: EASE_OUT, stagger: 0.12 }, 0.5)
    .from(items, { y: 30, opacity: 0, duration: 1.1, ease: EASE_OUT, stagger: 0.1 }, 0.9)
    .add(() => startScenes(), '+=1');

  // Cambio de escena: una sola línea de tiempo que se reproduce hacia adelante o hacia atrás.
  const scene = gsap.timeline({ paused: true, defaults: { duration: 1.6, ease: EASE } })
    .to(photo, { y: 60, opacity: 0, duration: 1.1, ease: 'power3.in' }, 0)
    .to(art, { scale: 1.14, xPercent: -10, yPercent: 2 }, 0.3)
    .to(l1, { xPercent: -4, yPercent: 4 }, 0.3)
    .to(l3, { xPercent: 6, yPercent: -7 }, 0.3)
    .to(ghost, { opacity: 0, duration: 0.8 }, 0.3);
  let current = 0;
  let timer = 0;
  let visible = true;
  const show = (i: number) => {
    current = i;
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    if (i === 1) scene.timeScale(1).play();
    else {
      // De vuelta: las L se juntan y el retrato sube con su curva de entrada.
      scene.timeScale(1.15).reverse();
    }
  };
  function startScenes() {
    clearInterval(timer);
    timer = window.setInterval(() => { if (visible && !document.hidden) show(current ? 0 : 1); }, 6000);
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);

  // Profundidad: con el mouse las capas se desplazan según data-depth; con el scroll el isotipo sube
  // más lento que el texto. El retrato no se mueve con el scroll para que nunca se vea su corte.
  const layers = [...hero.querySelectorAll<HTMLElement>('[data-depth]')];
  if (canHover) {
    const movers = layers.map((el) => {
      const d = Number(el.dataset.depth);
      return { d, x: gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power3.out' }), y: gsap.quickTo(el, 'y', { duration: 1.4, ease: 'power3.out' }) };
    });
    hero.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      movers.forEach((m) => { m.x(nx * 18 * m.d); m.y(ny * 12 * m.d); });
    });
  }
  layers.filter((el) => el !== photo).forEach((el) => {
    gsap.to(el, {
      yPercent: 8 * Number(el.dataset.depth), ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
  });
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
  // Si llega desde otra página, el hero espera a que la cortina empiece a salir.
  const heroDelay = root.classList.contains('is-arriving') ? 0.8 : 0;
  initLoader().then(() => {
    initHero(heroDelay);
  });
  document.fonts.ready.then(() => {
    initReveal();
    ScrollTrigger.refresh();
  });
}
