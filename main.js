/* =========================================================
   RYAN COSTA — portfólio
   Scroll suave (Lenis) + animações de entrada e parallax (GSAP)
   ========================================================= */

const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger);

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Scroll suave ---------- */
let lenis = null;
if (!reduceMotion && window.Lenis) {
  lenis = new window.Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  const id = link.getAttribute('href');
  if (id.length < 2) return;
  link.addEventListener('click', (e) => {
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });
});

/* ---------- Textos aparecendo ao rolar ---------- */
if (!reduceMotion) {
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } });
  });
  gsap.utils.toArray('.big, .contact__title').forEach((el) => {
    gsap.from(el, { yPercent: 18, opacity: 0, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
}

/* ---------- "PORTFÓLIO" de ponta a ponta da moldura, em qualquer tela ---------- */
const word = document.querySelector('.hero__word');
const measureCtx = document.createElement('canvas').getContext('2d');
function fitWord() {
  const frame = document.querySelector('.hero__frame');
  const pad = parseFloat(getComputedStyle(document.querySelector('.hero__top')).left) || 40;
  const available = frame.clientWidth - pad * 2;
  // mede a palavra direto com a fonte (não depende do CSS da página)
  measureCtx.font = '400 100px Anton, Impact, sans-serif';
  const w100 = measureCtx.measureText(word.textContent.trim()).width;
  const size = (100 * available) / w100;
  word.style.fontSize = `${Math.min(size, window.innerHeight * 0.78).toFixed(1)}px`;
}
fitWord();
// mede de novo quando a fonte Anton terminar de carregar (a largura muda)
document.fonts?.load('400 100px Anton').then(fitWord).catch(() => {});
document.fonts?.addEventListener?.('loadingdone', fitWord);
window.addEventListener('load', fitWord);
window.addEventListener('resize', fitWord);

/* ---------- Parallax no início: a palavra desce e a foto sobe ao rolar ---------- */
gsap.to('.hero__word', { yPercent: 25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
gsap.to('.hero__photo img', { y: 50, scale: 1.04, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

/* ---------- Menu ---------- */
const nav = document.querySelector('.nav');
const navLinks = [...document.querySelectorAll('.nav__links a')];
document.querySelectorAll('main > section').forEach((sec) => {
  ScrollTrigger.create({
    trigger: sec, start: 'top center', end: 'bottom center',
    onToggle: (self) => {
      if (!self.isActive) return;
      navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${sec.id}`));
    },
  });
});
ScrollTrigger.create({ start: 40, end: 'max', onToggle: (self) => nav.classList.toggle('is-scrolled', self.isActive) });

/* ---------- Início ---------- */
function start() { document.body.classList.add('is-ready'); }
const img = document.querySelector('.hero__photo img');
if (img.complete) start();
else { img.addEventListener('load', start, { once: true }); img.addEventListener('error', start, { once: true }); }
setTimeout(start, 3000);
