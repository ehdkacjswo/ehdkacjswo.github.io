/*
  Home-page data motion on GSAP + ScrollTrigger (assets/gsap/, loaded with defer before this module).
  - IRID charts (.mrr): bars grow from zero and their numbers tick up, one row after another, once the
    dark band's line has uncovered the chart.
  - Latency card (.lat): the "After" bar shrinks from the 15 s width to 6 s, then the causes appear.
  The markup already holds the final state, so no JS, reduced motion, <html data-motion="off"> and
  headless screenshots (unless data-motion="live") all show the finished charts.
*/
const { gsap, ScrollTrigger } = window;
const html = document.documentElement;
const shot = /HeadlessChrome/.test(navigator.userAgent) && html.dataset.motion !== 'live';

// Rewrite the first number in el's text to v, keeping its decimals and the text around it.
function setNum(el, text, v) {
  el.textContent = text.replace(/\d+(?:\.(\d+))?/, (m, d) => v.toFixed(d ? d.length : 0));
}

const ticked = [];   // [element, final text], restored if the media query stops matching mid-tick

// Every number goes to its start value as soon as its timeline is built, in step with the bars that
// .from() has already drawn at their start, so a chart waiting to play never pairs empty bars with final numbers.
let pending = [];
const start = () => pending.splice(0).forEach(f => f());

function tick(el, from, to, vars) {
  const text = el.textContent;
  const o = { v: from };
  ticked.push([el, text]);
  pending.push(() => setNum(el, text, from));
  return gsap.to(o, { v: to, ...vars, onUpdate: () => setNum(el, text, o.v), onComplete: () => { el.textContent = text; } });
}

// fn runs once el can be seen: at once, or when the line-carries-colour band around it (#research) has
// faded in el's block (the moment clears its inline opacity) or opened. Started on scroll alone, the chart
// played out under the cover; waiting for .is-open alone left the empty bars on screen until the section's
// top neared the top of the screen.
function whenUncovered(el, fn) {
  const band = el.closest('.mo-lc.is-live');
  const block = el.closest('.frame');
  const shown = () => band.classList.contains('is-open') || (block && !block.style.opacity);
  if (!band || shown()) return fn();
  const mo = new MutationObserver(() => { if (shown()) { mo.disconnect(); fn(); } });
  mo.observe(band, { attributes: true, attributeFilter: ['class'] });
  if (block) mo.observe(block, { attributes: true, attributeFilter: ['style'] });
}

function mrr(chart) {
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  ScrollTrigger.create({ trigger: chart, start: 'top 75%', once: true, onEnter: () => whenUncovered(chart, () => tl.play()) });
  let t = 0, inRows = false;
  for (const el of chart.children) {
    if (el.classList.contains('mrr__row')) {
      const num = el.querySelector('b');
      tl.from(el.querySelector('.mrr__bar i'), { scaleX: 0, transformOrigin: '0 50%', duration: 1 }, t);
      tl.add(tick(num, 0, parseFloat(num.textContent), { duration: 1, ease: 'power3.out' }), t);
      t += 0.15;
      inRows = true;
    } else {
      if (inRows) t = tl.duration() - 0.3;   // the next chart starts as the one above settles
      inRows = false;
      tl.from(el, { opacity: 0, y: 8, duration: 0.4 }, t);
    }
  }
  start();
}

function latency(panel) {
  const after = panel.querySelector('.lat__row.is-on');
  const bar = after.querySelector('.lat__bar i'), num = after.querySelector('b');
  const before = parseFloat(panel.querySelector('.lat__row:not(.is-on) b').textContent);
  const now = parseFloat(num.textContent);
  const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: 'top 75%', once: true } });
  tl.from(bar, { scaleX: before / now, transformOrigin: '0 50%', duration: 1.2, ease: 'power2.inOut' }, 0.3)
    .add(tick(num, before, now, { duration: 1.2, ease: 'power2.inOut' }), 0.3)
    .from(panel.querySelectorAll('.lat__list li'), { opacity: 0, y: 6, duration: 0.4, stagger: 0.15, ease: 'power2.out' }, '-=0.3');
  start();
}

if (gsap && ScrollTrigger && html.dataset.motion !== 'off' && !shot) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    // created top to bottom: the latency card sits above the research section
    document.querySelectorAll('.lat').forEach(latency);
    document.querySelectorAll('.mrr').forEach(mrr);
    return () => ticked.splice(0).forEach(([el, text]) => { el.textContent = text; });
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
