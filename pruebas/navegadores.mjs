// Prueba de humo en Firefox y WebKit (motor de Safari), también con pantalla de iPhone.
// Uso: node pruebas/navegadores.mjs <url> <ff|wk|ip|se> <carpeta de capturas>. Corre sola en .github/workflows/navegadores.yml.
import {firefox,webkit,devices} from 'playwright';
const B=process.argv[2],only=process.argv[3],O=process.argv[4];
const P=['es/','en/','es/trabajos/','es/sobre-mi/','es/contacto/','en/work/','en/about/','en/contact/','es/trabajos/crackme/','es/trabajos/citizen/','en/work/tixo-complex/','es/trabajos/picadito/','es/trabajos/trivia-deluxe/','en/work/the-bike-gallery/','es/trabajos/isola/','en/work/laboratorio-victoria/','no-existe/'];
const cfg={ff:[firefox,{viewport:{width:1440,height:900}}],wk:[webkit,{viewport:{width:1440,height:900}}],ip:[webkit,{...devices['iPhone 14']}],se:[webkit,{...devices['iPhone SE']}]}[only];
const br=await cfg[0].launch();const ctx=await br.newContext(cfg[1]);const pg=await ctx.newPage();let errs=[];
pg.on('console',m=>{if(m.type()=='error')errs.push(m.text().slice(0,220))});pg.on('pageerror',e=>errs.push('EXC '+e.message.slice(0,200)));
let bad=0;const chk=(n,ok,x='')=>{if(!ok)bad++;console.log(only,ok?'ok ':'MAL',n,x)};
for(const p of P){errs=[];const r=await pg.goto(B+p,{waitUntil:'load'});await pg.waitForTimeout(p=='es/'?3800:1500);
 const d=await pg.evaluate(async()=>{const H=document.body.scrollHeight;for(let y=0;y<H;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,90))}await new Promise(r=>setTimeout(r,900));
  const e=document.documentElement;const imgs=[...document.images].filter(i=>i.getAttribute('src')&&i.complete&&!i.naturalWidth).length;const hid=[...document.querySelectorAll('h1,h2,main p')].filter(x=>getComputedStyle(x).visibility=='hidden').length;return{ov:e.scrollWidth-e.clientWidth,ready:e.classList.contains('js-ready'),imgs,hid,mich:document.fonts.check('16px Rajdhani')}});
 const real=errs.filter(e=>!(p=='no-existe/'&&/404/.test(e)));chk(p,d.ov<=0&&d.ready&&!d.imgs&&!d.hid&&!real.length,JSON.stringify(d)+' '+real.join(' | '));
 if(['es/','es/sobre-mi/','es/contacto/'].includes(p)){await pg.evaluate(()=>scrollTo(0,0));await pg.waitForTimeout(500);await pg.screenshot({path:`${O}/${only}-${p.split('/').slice(0,2).join('_')}.png`})}}
// menú y navegación con cortina
errs=[];await pg.goto(B+'es/');await pg.waitForTimeout(3000);
const mob=only=='ip'||only=='se';
if(mob){await pg.locator('button[aria-expanded]:visible').first().tap();await pg.waitForTimeout(1300);await pg.screenshot({path:`${O}/${only}-menu.png`});await pg.locator('.menu__links a[href*="contacto"]').tap()}else await pg.locator('header a[href*="contacto"]:visible').first().click();
await pg.waitForURL('**/contacto/',{timeout:9000});await pg.waitForTimeout(2500);chk('navegación a Contacto',(await pg.locator('h1').innerText()).replace(/\s+/g,' ').includes('próxima idea'));
await pg.locator('button[type=submit]').click();chk('formulario vacío avisa',await pg.locator('.form__error').isVisible());
chk('sin errores al navegar',!errs.length,errs.join(' | '));
// Logo: sigue a la vista al bajar y cambia de color según el fondo
await pg.goto(B+'es/');await pg.waitForTimeout(3000);
const logo=async sel=>{await pg.evaluate(s=>{const e=document.querySelector(s);scrollTo({top:e.getBoundingClientRect().top+scrollY+60,behavior:'instant'})},sel);await pg.waitForTimeout(1200);return pg.evaluate(()=>{const b=document.querySelector('[data-brand]'),r=b.getBoundingClientRect();return{y:r.top>=0&&r.top<40,claro:b.classList.contains('is-on-light')}})};
const l1=await logo('.recent'),l2=await logo('.hero');chk('logo fijo y con color según el fondo',l1.y&&l2.y&&l1.claro&&!l2.claro,JSON.stringify([l1,l2]));
// Trabajos: grilla o lista, y filtros
await pg.goto(B+'es/trabajos/');await pg.waitForTimeout(2500);
const vis=()=>pg.evaluate(()=>[...document.querySelectorAll('[data-view-panel]')].filter(e=>e.offsetHeight>0).map(e=>e.dataset.viewPanel).join());
if(await pg.locator('.work__views').isVisible()){const v=[await vis()];for(const k of ['list','grid']){await pg.locator(`[data-view=${k}]`).click();v.push(await vis())}
chk('vista grilla/lista',v.join('>')=='grid>list>grid',v.join('>'))}else chk('celular: solo tarjetas, sin selector',await vis()=='grid',await vis());
await pg.locator('[data-filter=game-design]').click();chk('filtro',await pg.evaluate(()=>[...document.querySelectorAll('.work__grid > li')].every(e=>(e.offsetHeight>0)==e.dataset.categories.includes('game-design'))));
// texturas: que cambien con fundido
const on=()=>pg.evaluate(()=>[...document.querySelectorAll('.ba__l1 .ba__t')].findIndex(t=>t.classList.contains('is-on')));
await pg.goto(B+'es/contacto/');await pg.waitForTimeout(1500);const a=await on();await pg.waitForTimeout(12500);const b=await on();chk('textura cambia',a!=b,a+'→'+b);
await pg.goto(B);await pg.waitForURL(/\/(es|en)\/$/);chk('raíz redirige',true,pg.url());
// inyección bloqueada
await pg.waitForTimeout(500);chk('CSP bloquea script ajeno',await pg.evaluate(async()=>{const s=document.createElement('script');s.textContent='window.__x=1';document.body.append(s);await 0;return !window.__x}));
console.log(only,bad?`FALLAS ${bad}`:'TODO OK');await br.close();process.exit(bad?1:0);
