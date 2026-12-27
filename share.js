const menu = document.querySelector('.menu');
const nav = document.getElementById('navigation');
const masthead = document.querySelector('.masthead');
const dialog = document.querySelector('dialog');
const address = dialog.querySelector('input');
const copy = document.querySelector('#copy');
const message = dialog.querySelector('[role=status]');

menu.hidden = false;
function toggleMenu(open, focusFirst = false) {
  menu.setAttribute('aria-expanded', String(open));
  if (open && focusFirst) nav.querySelector('a').focus({preventScroll:true});
}
menu.addEventListener('click', event => {
  toggleMenu(menu.getAttribute('aria-expanded') !== 'true', event.detail === 0);
});
// Let the link's native action handle the fragment, smooth scroll and Back.
nav.addEventListener('click', event => {
  if (event.target.closest('a[href^="#"]')) toggleMenu(false);
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && !nav.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
// A touch can blur the focused link before click, with no relatedTarget.
// Only dismiss on a confirmed focus move outside the header.
document.addEventListener('focusin', event => {
  if (!masthead.contains(event.target)) toggleMenu(false);
});
matchMedia('(max-width:800px)').addEventListener('change', () => toggleMenu(false));

document.querySelectorAll('.share').forEach(button => {
  button.hidden = false;
  button.addEventListener('click', () => {
    const link = new URL(location.href);
    link.hash = '';
    link.search = '';
    link.pathname = link.pathname.replace(/\/index\.html$/, '/');
    address.value = link.href;
    message.textContent = '';
    dialog.showModal();
  });
});
address.addEventListener('focus', () => address.select());
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.value);
    message.textContent = 'Link copied';
  } catch {
    address.focus();
    address.select();
    message.textContent = 'Select and copy the link above.';
  }
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

// Scroll and pointer effects are optional. Content is visible before enhancement.
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const finePointer = matchMedia('(pointer: fine) and (hover: hover)');
const hero = document.querySelector('.hero');
const stage = hero.querySelector('.stage');
const sculpture = hero.querySelector('.sculpture');
const fragments = hero.querySelector('.stones');
const dust = hero.querySelector('.dust');
const title = hero.querySelector('.hero-content');
const portrait = document.querySelector('.portrait');

function addDust() {
  if (dust.childElementCount) return;
  const count = finePointer.matches ? 56 : 20;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('i');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 82 + '%';
    particle.style.opacity = Math.random() * .65;
    particle.style.transform = 'scale(' + (.3 + Math.random() * .7) + ')';
    dust.append(particle);
  }
}

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!entry.target.matches(':focus-within')) entry.target.classList.add('revealed');
      reveal.unobserve(entry.target);
    }
  }, {rootMargin: '0px 0px -4%'});
  document.querySelectorAll('[data-reveal]').forEach(section => {
    reveal.observe(section);
    // Finish the entrance permanently if keyboard focus arrives early.
    section.addEventListener('focusin', () => {
      reveal.unobserve(section);
      section.classList.remove('revealed');
    }, {once:true});
  });
}

// Fade the title, then carry the sculpture down toward the artist column.
let frame;
let height;
let offset;
let lastProgress;
const clamp = value => Math.max(0, Math.min(1, value));
function paintScroll() {
  frame = null;
  const progress = clamp(window.scrollY / height);
  if (progress === lastProgress) return;
  lastProgress = progress;
  const fade = clamp((progress - .15) / .72);
  hero.classList.toggle('offscreen', progress === 1);
  const opacity = 1 - clamp(progress * 2.5);
  title.style.opacity = opacity;
  title.classList.toggle('faded', opacity === 0);
  stage.style.opacity = 1 - fade;
  stage.style.transform = 'translate3d(' + offset * fade + 'px,' + height * progress * .54 + 'px,0) scale(' + (1 - fade * .22) + ')';
}
function requestPaint() {
  if (!frame) frame = requestAnimationFrame(paintScroll);
}
function measure() {
  height = hero.offsetHeight;
  const bounds = portrait.getBoundingClientRect();
  offset = bounds.x + bounds.width / 2 - hero.clientWidth / 2;
  lastProgress = null;
  requestPaint();
}

let pointerFrame;
let pointerX, pointerY;
function parallax(event) {
  pointerX = event.clientX;
  pointerY = event.clientY;
  if (!pointerFrame) pointerFrame = requestAnimationFrame(paintDepth);
}
function paintDepth() {
  pointerFrame = null;
  const x = 2 * pointerX / hero.clientWidth - 1;
  const y = 2 * pointerY / height - 1;
  for (const [layer,depth] of [[sculpture,8],[fragments,-15],[dust,12]]) {
    layer.style.transform = 'translate3d(' + x*depth + 'px,' + y*depth + 'px,0)';
  }
}
function magnet(event) {
  const button = event.currentTarget;
  const x = event.offsetX / button.offsetWidth - .5;
  const y = event.offsetY / button.offsetHeight - .5;
  button.style.transform = 'translate(' + x*9 + 'px,' + y*6 + 'px)';
}
function resetButton(event) {
  event.currentTarget.style.transform = '';
}
function resetDepth() {
  cancelAnimationFrame(pointerFrame);
  pointerFrame = null;
  for (const layer of [sculpture,fragments,dust]) layer.style.transform = '';
}
function configureEffects() {
  const pointer = motion.matches && finePointer.matches;
  const listen = pointer ? 'addEventListener' : 'removeEventListener';
  hero[listen]('pointermove', parallax);
  hero[listen]('pointerleave', resetDepth);
  hero.querySelectorAll('.action').forEach(button => {
    button[listen]('pointermove', magnet);
    button[listen]('pointerleave', resetButton);
    button.style.transform = '';
  });
  resetDepth();
  if (motion.matches) {
    addDust();
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', requestPaint, {passive:true});
  } else {
    window.removeEventListener('resize', measure);
    window.removeEventListener('scroll', requestPaint);
    cancelAnimationFrame(frame);
    frame = null;
    stage.style.transform = '';
    stage.style.opacity = '';
    title.style.opacity = '';
    title.classList.remove('faded');
    dust.replaceChildren();
  }
}
configureEffects();
motion.addEventListener('change', configureEffects);
finePointer.addEventListener('change', configureEffects);
