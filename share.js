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

// Keep content visible without JavaScript and when motion is reduced.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!entry.target.matches(':focus-within')) entry.target.classList.add('enter');
    }
  });
  document.querySelectorAll('[data-reveal]').forEach(section => {
    observer.observe(section);
    section.addEventListener('focusin', () => {
      observer.unobserve(section);
      section.classList.remove('enter');
    }, {once:true});
  });
}
