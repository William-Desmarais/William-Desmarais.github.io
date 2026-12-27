// Without JavaScript, all navigation links remain visible.
const menu = document.querySelector('.menu');
const nav = document.getElementById('navigation');
const compact = window.matchMedia('(max-width: 760px)');

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = compact.matches && !open;
}

function layoutMenu() {
  menu.hidden = !compact.matches;
  toggleMenu(false);
}

layoutMenu();
compact.addEventListener('change', layoutMenu);
menu.addEventListener('click', () => toggleMenu(nav.hidden));
nav.addEventListener('click', () => toggleMenu(false));
document.addEventListener('click', event => {
  if (!event.target.closest('.bar')) toggleMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.bar')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !nav.hidden) {
    toggleMenu(false);
    menu.focus();
  }
});

const copyButton = document.getElementById('copy-email');
if (copyButton && navigator.clipboard) {
  const status = document.getElementById('copy-status');
  const address = document.querySelector('.connect a[href^="mailto:"]');
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Select the email address to copy it manually.';
    }
  });
}
