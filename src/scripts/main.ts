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
// Avisa a la red de seguridad de Base.astro que el script arrancó (si no, muestra todo sin animar).
root.classList.add('js-ready');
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
  // El visor de imágenes de los casos frena el scroll de la página mientras está abierto
  window.addEventListener('lb:scroll-lock', () => lenis?.stop());
  window.addEventListener('lb:scroll-unlock', () => lenis?.start());
  // El botón circular aparece cuando la nav ya quedó arriba.
  const onScroll = () => root.classList.toggle('is-scrolled', window.scrollY > 160);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Logo fijo ----------
   Mira qué fondo tiene debajo y pasa a la versión clara u oscura. El fondo es el primer color opaco que
   aparece bajo el logo; las fotos no cuentan, manda el color de la sección donde están. */
function initBrand() {
  const brand = document.querySelector<HTMLAnchorElement>('[data-brand]');
  if (!brand) return;
  const isLight = (color: string): boolean | null => {
    const [r, g, b, a = 1] = (color.match(/[\d.]+/g) ?? []).map(Number);
    if (!color.startsWith('rgb') || a < 0.6) return null;
    const lin = [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    // Desde acá el azul de la marca contrasta más que el blanco.
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2] > 0.2;
  };
  const check = () => {
    const r = brand.getBoundingClientRect();
    for (const el of document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2)) {
      if (brand.contains(el) || el.closest('.menu, .curtain, .loader')) continue;
      const light = isLight(getComputedStyle(el).backgroundColor);
      if (light === null) continue;
      brand.classList.toggle('is-on-light', light);
      return;
    }
  };
  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; check(); });
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  check();
  // En la misma página que enlaza, el logo sube al inicio en lugar de recargar.
  brand.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || new URL(brand.href).pathname !== location.pathname) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(0); else window.scrollTo(0, 0);
  });
}

/* ---------- Menú lateral ----------
   Un solo disparador: el botón redondo, que con el menú abierto se vuelve la X de cierre. */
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
    openers.forEach((b) => {
      b.setAttribute('aria-expanded', String(next));
      const label = next ? b.dataset.labelClose : b.dataset.labelOpen;
      if (label) b.setAttribute('aria-label', label);
    });
    if (next) {
      menu.hidden = false;
      lenis?.stop();
      if (!reduced) {
        gsap.killTweensOf([panel, backdrop, items]);
        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' });
        gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.9, ease: EASE });
        gsap.fromTo(items, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: EASE_OUT, stagger: 0.05, delay: 0.35, clearProps: 'transform,opacity' });
      }
      menu.querySelector<HTMLElement>('.menu__links a')?.focus({ preventScroll: true });
    } else {
      lenis?.start();
      const done = () => { menu.hidden = true; lastOpener?.focus({ preventScroll: true }); };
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
   1) Las tres L se dibujan en contorno. 2) Se llenan de abajo hacia arriba con un borde diagonal que
   sigue el porcentaje. 3) Se abren en diagonal, hacen una pausa y vuelven a juntarse (sin rebote, para
   que nada quede cortado). 4) El logo sube y se desvanece mientras salen dos capas hacia arriba, primero
   el navy y después el acento. La página arranca mientras las capas salen, sin hueco entre una y otra. */
function initLoader(): Promise<void> {
  const loader = document.querySelector<HTMLElement>('.loader');
  if (!loader || !root.classList.contains('has-loader')) return Promise.resolve();
  try { sessionStorage.setItem('lb-seen', '1'); } catch { /* sin storage */ }
  lenis?.stop();
  const inner = loader.querySelector<HTMLElement>('.loader__inner')!;
  const logo = loader.querySelector<SVGElement>('.loader__logo')!;
  const bg = loader.querySelector<HTMLElement>('.loader__bg')!;
  const accent = loader.querySelector<HTMLElement>('.loader__accent')!;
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
  const closed = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 112%)';
  const open = 'polygon(0% 0%, 100% 0%, 100% -12%, 0% 0%)';
  gsap.set([bg, accent], { clipPath: closed });

  return new Promise((resolve) => {
    gsap.timeline({
      onComplete: () => {
        root.classList.remove('has-loader');
        gsap.set([bg, accent, inner], { clearProps: 'all' });
        lenis?.start();
      },
    })
      .from(meta, { opacity: 0, y: 12, duration: 0.8, ease: EASE_OUT })
      .to(outline, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut', stagger: 0.12 }, 0)
      .to(state, { p: 1, duration: 1.6, ease: 'power2.inOut', onUpdate: draw }, 0.3)
      .to(outline, { opacity: 0, duration: 0.4, ease: 'power2.out' }, '-=0.25')
      // Lleno el logo, se quita el recorte: si no, la L chica se corta al abrirse hacia arriba.
      .set(logo.querySelector('.iso__shapes'), { clipPath: 'none' }, '<')
      // Las L se abren en diagonal, de la grande a la chica, y vuelven juntas.
      .to(layers, { x: (i) => i * 22, y: (i) => -i * 22, duration: 0.6, ease: 'power3.out', stagger: 0.06 }, '-=0.1')
      .to(layers, { x: 0, y: 0, duration: 0.7, ease: 'power3.inOut', stagger: { each: 0.06, from: 'end' } }, '+=0.12')
      .addLabel('exit', '-=0.05')
      .to(meta, { opacity: 0, y: -10, duration: 0.4, ease: 'power2.in' }, 'exit')
      .to(logo, { y: -36, scale: 0.94, opacity: 0, duration: 0.7, ease: 'power3.in' }, 'exit')
      .to(bg, { clipPath: open, duration: 1, ease: EASE }, 'exit+=0.3')
      .to(accent, { clipPath: open, duration: 1, ease: EASE }, 'exit+=0.42')
      // La página empieza a entrar con las capas todavía saliendo.
      .add(() => resolve(), 'exit+=0.55');
  });
}

/* ---------- Cortina entre páginas ----------
   Salida (~1.3 s): el menú, si está abierto, retira su contenido; la página sube y se apaga; entran
   dos capas en diagonal (acento y navy) y, con la pantalla tapada, el nombre del destino aparece
   entero con un fundido corto y una subida mínima.
   Llegada: el nombre se apaga, las capas salen escalonadas hacia el otro lado y la página nueva queda
   destapada mientras todavía se mueven. */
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
  gsap.set(line, { scaleX: arriving ? 1 : 0 });
  gsap.set(logoLayers, arriving ? { opacity: 1 } : { x: -120, y: 120, opacity: 0 });

  if (arriving) {
    const content = document.querySelectorAll<HTMLElement>('#main, .footer');
    // El título y las capas salen a la vez (sin pantalla vacía). La página ya está debajo, quieta:
    // sus textos se animan recién cuando las capas la destapan (initHero / initPageHead).
    gsap.timeline({ onComplete: () => { root.classList.remove('is-arriving'); gsap.set(content, { clearProps: 'opacity' }); } })
      .to(text, { opacity: 0, y: -10, duration: 0.35, ease: 'power2.in' })
      // Las L del isotipo salen en diagonal, de la chica a la grande.
      .to([...logoLayers].reverse(), { x: 150, y: -150, opacity: 0, duration: 0.5, ease: 'power3.in', stagger: 0.04 }, 0)
      .to(line, { scaleX: 0, transformOrigin: '100% 50%', duration: 0.4, ease: 'power3.in' }, 0)
      .set(content, { opacity: 1 }, 0.1)
      // El navy sale primero y el acento lo sigue pegado: se ve solo como un filo de color.
      .to([...panels].reverse(), { xPercent: 130, duration: 0.9, ease: EASE, stagger: 0.025 }, 0.1);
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
    // Hacia una página del menú, la cortina muestra siempre su nombre (no el texto del botón: "Escribime" → "Contacto").
    const navName = [...document.querySelectorAll<HTMLAnchorElement>('.nav__links a[href], .menu__links a[href]')]
      .find((l) => new URL(l.href, location.href).pathname === dest.pathname)?.textContent;
    const name = (a.dataset.curtain ?? navName ?? a.textContent ?? '').replace(/[→↗←]/g, '').replace(/^\s*\d{2}\s*/, '').replace(/\s+/g, ' ').trim();
    text.textContent = name && name.length < 40 ? name : 'Lucaslyo';
    const toHome = /\/(es|en)\/?$/.test(dest.pathname) || a.classList.contains('nav__brand');
    curtain.classList.toggle('curtain--home', toHome);
    // La capa de acento toma el color de la página de destino.
    const to = /\/(trabajos|work)\//.test(dest.pathname) ? 'work' : /\/(sobre-mi|about)\//.test(dest.pathname) ? 'about' : /\/(contacto|contact)\//.test(dest.pathname) ? 'contact' : 'home';
    curtain.dataset.to = to;
    try { sessionStorage.setItem('lb-transition', '1'); } catch { /* sin storage */ }
    curtain.classList.add('is-active');
    gsap.set(title, { opacity: 1 });

    const tl = gsap.timeline({ onComplete: () => { location.href = dest.href; } });
    // Si el menú está abierto, primero se retira su contenido para que nada se cruce con el título.
    const menuItems = root.classList.contains('menu-open')
      ? document.querySelectorAll<HTMLElement>('.menu__label, .menu__links a, .menu__lang')
      : null;
    if (menuItems) tl.to(menuItems, { opacity: 0, x: -24, duration: 0.3, ease: 'power2.in', stagger: 0.025 });
    tl.to(page(), { y: -50, opacity: 0.4, duration: 0.85, ease: EASE }, menuItems ? '-=0.1' : 0)
      .fromTo(panels, { xPercent: -130 }, { xPercent: 0, duration: 0.85, ease: EASE, stagger: 0.05 }, '<')
      // El título entra recién con la pantalla casi tapada: entero, con un fundido corto.
      .fromTo(text, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: EASE_OUT }, '>-0.2')
      .to(line, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.6, ease: 'power3.inOut' }, '<0.05')
      .to(logoLayers, { x: 0, y: 0, opacity: 1, duration: 0.7, ease: EASE_OUT, stagger: 0.07 }, '<-0.05');
  });

  // Volver con "atrás" (bfcache): la cortina no debe quedar tapando.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false;
    curtain.classList.remove('is-active');
    gsap.set(title, { opacity: 0 });
    gsap.set(text, { clearProps: 'opacity,transform' });
    gsap.set(panels, { xPercent: -130 });
    gsap.set(line, { scaleX: 0 });
    gsap.set(logoLayers, { x: -120, y: 120, opacity: 0 });
    gsap.set(page(), { clearProps: 'transform,opacity' });
    document.querySelectorAll<HTMLElement>('.menu__label, .menu__links a, .menu__lang').forEach((el) => gsap.set(el, { clearProps: 'transform,opacity' }));
  });
}

/* ---------- Cambio de textura del isotipo ----------
   La textura nueva entra en cada L con un barrido diagonal, de la L grande a la chica. */
function swapTexture(ba: Element, next: number, duration = 1.3) {
  const layers = ba.querySelectorAll<HTMLElement>('.ba__l');
  layers.forEach((layer, i) => {
    const texs = layer.querySelectorAll<HTMLElement>('.ba__t');
    const from = layer.querySelector<HTMLElement>('.ba__t.is-on');
    const to = texs[next % texs.length];
    if (!to || to === from) return;
    if (ba.hasAttribute('data-swap-fade')) {
      // Fundido: las tres L cambian juntas, la textura nueva aparece encima con un zoom muy leve.
      // "soft" (Contacto): más lento y sin zoom.
      const soft = ba.getAttribute('data-swap-fade') === 'soft';
      to.classList.add('is-in');
      gsap.fromTo(to, { opacity: 0, scale: soft ? 1 : 1.04 }, {
        opacity: 1, scale: 1, duration: soft ? 3 : 1.8, ease: soft ? 'sine.inOut' : 'power2.inOut',
        onComplete: () => {
          from?.classList.remove('is-on');
          to.classList.replace('is-in', 'is-on');
          gsap.set(to, { clearProps: 'opacity,scale,transform' });
        },
      });
      return;
    }
    const edge = { p: 0 };
    const clip = () => {
      const bottom = edge.p * 175 - 45;
      to.style.clipPath = `polygon(-45% 0%, ${bottom + 35}% 0%, ${bottom}% 100%, -45% 100%)`;
    };
    to.classList.add('is-in');
    clip();
    gsap.fromTo(to, { scale: 1.12 }, { scale: 1, duration: duration + 0.4, ease: EASE_OUT, delay: i * 0.12 });
    gsap.to(edge, {
      p: 1, duration, ease: EASE, delay: i * 0.12, onUpdate: clip,
      onComplete: () => {
        from?.classList.remove('is-on');
        to.classList.replace('is-in', 'is-on');
        to.style.clipPath = '';
      },
    });
  });
}

/* ---------- Entrada del hero y sus escenas ----------
   Cuatro escenas que se alternan cada 6 s mientras el hero está a la vista. El isotipo queda entero y
   quieto: solo cambia su textura (fundido suave, las tres L juntas) y la luz de fondo toma el color de
   la escena: 0) azul · 1) naranja · 2) foil, luz verde · 3) acrílico, luz cálida. */
function initHero(delay = 0) {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const words = hero.querySelectorAll<HTMLElement>('[data-hero-word]');
  const items = hero.querySelectorAll<HTMLElement>('[data-hero-in]');
  const bars = hero.querySelectorAll<HTMLElement>('.hero__bar');
  const lines = hero.querySelectorAll<HTMLElement>('.hero__line');
  const glow = hero.querySelector<HTMLElement>('.hero__glow')!;
  const mark = hero.querySelector<HTMLElement>('.hero__mark');
  const art = hero.querySelector<HTMLElement>('.hero__ba')!;
  const ghost = hero.querySelector<SVGElement>('.ba__ghost');
  const ls = [...hero.querySelectorAll<HTMLElement>('.ba__l')];
  const dots = hero.querySelectorAll<HTMLElement>('.hero__dots li');
  gsap.set([mark, words, items, hero.querySelector('.hero__dots')], { visibility: 'visible' });
  dots[0]?.classList.add('is-on');

  gsap.timeline({ delay })
    // Las tres L entran escalonadas en diagonal, de la grande a la chica.
    .from(ls, { xPercent: -6, yPercent: 8, opacity: 0, duration: 1.6, ease: EASE_OUT, stagger: 0.14 })
    .from(ghost, { xPercent: -3, yPercent: 4, opacity: 0, duration: 1.4, ease: EASE_OUT }, 0.6)
    .from(glow, { opacity: 0, duration: 1.6, ease: 'power2.out' }, 0.2)
    .from(bars, { xPercent: 120, opacity: 0, duration: 1.6, ease: EASE_OUT, stagger: 0.12 }, 0.6)
    .from(lines, { opacity: 0, duration: 1.2, ease: 'power2.out', stagger: 0.1 }, 0.4)
    .from(words, { yPercent: 110, duration: 1.3, ease: EASE_OUT, stagger: 0.12 }, 0.35)
    .from(items, { y: 30, opacity: 0, duration: 1.1, ease: EASE_OUT, stagger: 0.08 }, 0.2)
    .add(() => startScenes(), '+=0.6');

  // Luz de fondo de cada escena (sin violeta, regla del DS).
  const glows = ['rgba(1, 117, 164, 0.3)', 'rgba(220, 82, 0, 0.26)', 'rgba(69, 187, 137, 0.2)', 'rgba(244, 164, 79, 0.18)'];
  art.setAttribute('data-swap-fade', '');
  let current = 0;
  let timer = 0;
  let visible = true;
  const show = (i: number) => {
    current = i;
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    swapTexture(art, i);
    gsap.to(glow, { '--glow': glows[i], duration: 1.8, ease: 'power2.inOut', overwrite: 'auto' });
  };
  function startScenes() {
    clearInterval(timer);
    timer = window.setInterval(() => { if (visible && !document.hidden) show((current + 1) % glows.length); }, 6000);
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);

}

/* ---------- Encabezados de páginas internas ----------
   El título entra palabra por palabra (cada una sube desde su línea con un giro leve), el eyebrow
   dibuja su línea y el isotipo entra con sus L escalonadas. Después alterna sus texturas cada 7 s. */
function initPageHead(delay = 0) {
  const head = document.querySelector<HTMLElement>('[data-head-section]');
  if (!head) return;
  const frame = head.querySelector<HTMLElement>('[data-head-art]');
  const ba = head.querySelector<HTMLElement>('.ba');
  const ls = head.querySelectorAll<HTMLElement>('.ba__l');
  const ghost = head.querySelector<SVGElement>('.ba__ghost');
  const bars = head.querySelectorAll<HTMLElement>('.head-art__bar');
  const rule = head.querySelector<HTMLElement>('.sh__eyebrow .rule');
  const eyebrowText = head.querySelectorAll<HTMLElement>('.sh__eyebrow > span:not(.rule)');
  const lead = head.querySelector<HTMLElement>('.sh__lead');
  const title = head.querySelector<HTMLElement>('.sh__title');
  gsap.set([frame, title], { visibility: 'visible' });

  const tl = gsap.timeline({ delay });
  if (title) {
    const split = SplitText.create(title, { type: 'lines,words', mask: 'lines', linesClass: 'rl' });
    tl.from(split.words, { yPercent: 120, rotate: 5, duration: 1.2, ease: EASE_OUT, stagger: 0.045, transformOrigin: '0% 100%' }, 0.1);
  }
  if (rule) tl.from(rule, { scaleX: 0, transformOrigin: '0% 50%', duration: 0.9, ease: EASE }, 0);
  tl.from(eyebrowText, { opacity: 0, x: -12, duration: 0.8, ease: EASE_OUT }, 0.2);
  if (lead) tl.from(lead, { opacity: 0, y: 24, duration: 1, ease: EASE_OUT }, 0.55);
  tl.from(ls, { xPercent: -7, yPercent: 9, opacity: 0, duration: 1.5, ease: EASE_OUT, stagger: 0.12 }, 0.05)
    .from(ghost, { opacity: 0, xPercent: -3, yPercent: 4, duration: 1.3, ease: EASE_OUT }, 0.5)
    .from(bars, { xPercent: 140, opacity: 0, duration: 1.4, ease: EASE_OUT, stagger: 0.1 }, 0.3);

  if (ba && ba.querySelectorAll('.ba__l1 .ba__t').length > 1) {
    // En Contacto las texturas se funden en lugar de entrar con el barrido.
    const soft = head.classList.contains('head-art--contact');
    if (soft) ba.setAttribute('data-swap-fade', 'soft');
    let i = 0;
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(head);
    window.setInterval(() => { if (visible && !document.hidden) swapTexture(ba, ++i); }, soft ? 9000 : 7000);
  }
}

/* ---------- Encabezado de un caso ----------
   Las imágenes del proyecto se alternan con un fundido lento y un acercamiento apenas visible. */
function initCaseHero() {
  const box = document.querySelector<HTMLElement>('[data-case-slides]');
  if (!box) return;
  const zoom = (el: HTMLElement) => gsap.fromTo(el, { scale: 1 }, { scale: 1.06, duration: 9, ease: 'sine.out', overwrite: 'auto' });
  zoom(box.querySelector<HTMLElement>('.case-hero__slide')!);
  // Las imágenes que siguen se bajan recién con la página cargada: no compiten con la portada.
  const more = () => {
    document.querySelectorAll<HTMLTemplateElement>('[data-case-more]').forEach((t) => t.replaceWith(t.content.cloneNode(true)));
    const imgs = [...box.querySelectorAll('img')];
    Promise.all(imgs.map((i) => i.decode().catch(() => {}))).then(() => rotateCaseHero(box, zoom));
  };
  if (document.readyState === 'complete') more();
  else window.addEventListener('load', more, { once: true });
}
function rotateCaseHero(box: HTMLElement, zoom: (el: HTMLElement) => void) {
  const slides = [...box.querySelectorAll<HTMLElement>('.case-hero__slide')];
  // Las copias desenfocadas del filtro azul cambian junto con la imagen.
  const tints = [...document.querySelectorAll<HTMLElement>('.case-hero__filter .case-hero__slide')];
  if (slides.length < 2) return;
  let current = 0;
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(box);
  window.setInterval(() => {
    if (!visible || document.hidden) return;
    const from = [slides[current], tints[current]];
    current = (current + 1) % slides.length;
    const to = [slides[current], tints[current]];
    // La que entra va arriba; la anterior se apaga recién cuando quedó tapada.
    [...slides, ...tints].forEach((s) => gsap.set(s, { zIndex: to.includes(s) ? 2 : from.includes(s) ? 1 : 0 }));
    zoom(slides[current]);
    gsap.fromTo(to, { opacity: 0 }, { opacity: 1, duration: 2, ease: 'sine.inOut', onComplete: () => { gsap.set(from, { opacity: 0 }); } });
  }, 6000);
}

/* ---------- Textos por línea, barridos, bandas y stats ---------- */
function initReveal() {
  // Cada línea sube dentro de su máscara.
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.closest('[data-head-section]')) return;
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'rl', autoSplit: true,
      // Los párrafos no admiten aria-label: se leen por sus líneas. Los títulos sí lo llevan.
      aria: /^H[1-6]$/.test(el.tagName) ? 'auto' : 'none',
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

  // Fotos con [data-drift]: la imagen se desplaza apenas dentro de su marco mientras se hace scroll.
  document.querySelectorAll<HTMLElement>('[data-drift]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -4 }, {
      yPercent: 4, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
    });
  });

  // Contornos [data-offset]: salen de detrás de la foto y se corren hasta su lugar.
  document.querySelectorAll<HTMLElement>('[data-offset]').forEach((el) => {
    gsap.from(el, {
      x: -18, y: -18, opacity: 0, duration: 1.4, ease: EASE_OUT, delay: 0.6,
      scrollTrigger: { trigger: el.parentElement, start: 'top 85%', once: true },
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
initBrand();
initMenu();
initCurtain();

// Texturas del isotipo: al principio solo baja la visible; las demás, cuando la página terminó de cargar
// y el navegador está libre (así no compiten con lo que se ve primero, clave en conexiones móviles).
const warmTextures = () => {
  const run = () => document.querySelectorAll('.ba').forEach((ba) => ba.classList.add('is-warm'));
  if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 3000 });
  else setTimeout(run, 1200);
};
if (document.readyState === 'complete') warmTextures();
else window.addEventListener('load', warmTextures, { once: true });

if (reduced) {
  root.classList.remove('has-loader');
} else {
  initMagnetic();
  initHoverList();
  // Si llega desde otra página, los encabezados entran cuando la cortina empieza a salir.
  const arriving = root.classList.contains('is-arriving');
  // Las capas destapan primero la izquierda (donde están los títulos) a los ~0.5 s.
  const enterDelay = arriving ? 0.4 : 0.1;
  Promise.all([initLoader(), document.fonts.ready]).then(() => {
    initHero(arriving ? 0.35 : 0);
    initPageHead(enterDelay);
  });
  document.fonts.ready.then(() => {
    initReveal();
    initCaseHero();
    ScrollTrigger.refresh();
  });
}
