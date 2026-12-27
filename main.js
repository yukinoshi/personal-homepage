const root = document.documentElement;
const mode = document.querySelector('.mode');
mode.hidden = false;
mode.setAttribute('aria-pressed', root.dataset.theme === 'dark');
mode.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  mode.setAttribute('aria-pressed', dark);
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {}
});

const copy = document.querySelector('.copy');
const address = document.querySelector('.address a');
const statusMessage = document.querySelector('.address [role="status"]');
let resetStatus;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent);
      statusMessage.textContent = '邮箱已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusMessage.textContent = '已选中邮箱，请手动复制';
    }
    clearTimeout(resetStatus);
    resetStatus = setTimeout(() => { statusMessage.textContent = ''; }, 2500);
  });
}

// Near the bottom the last sections can share a viewport. Keep the clicked anchor active.
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
const header = document.querySelector('.site-header');
function updateLocation() {
  const offset = header.offsetHeight + 42;
  const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= offset) active = i;
  });
  if (atBottom) {
    const requested = links.findIndex(link => link.hash === location.hash);
    if (requested > 0 && sections[requested].getBoundingClientRect().top >= header.offsetHeight) {
      active = requested;
    } else if (window.scrollY > 0) {
      active = links.length - 1;
    }
  }
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateLocation, { passive: true });
window.addEventListener('resize', updateLocation);
window.addEventListener('hashchange', updateLocation);
updateLocation();
