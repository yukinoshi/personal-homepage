const root = document.documentElement;
const english = root.lang === 'en';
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
      statusMessage.textContent = english ? 'Email address copied' : '邮箱已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusMessage.textContent = english ? 'Address selected. Copy it manually.' : '已选中邮箱，请手动复制';
    }
    clearTimeout(resetStatus);
    resetStatus = setTimeout(() => { statusMessage.textContent = ''; }, 2500);
  });
}

// Near the bottom the last sections can share a viewport. Keep the clicked anchor active.
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
const header = document.querySelector('.site-header');
const language = document.querySelector('.language');
if (location.protocol === 'file:') language.href += 'index.html';
function updateLocation() {
  const offset = header.offsetHeight + 42;
  const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  const target = document.getElementById(location.hash.slice(1));
  const targetTop = target?.getBoundingClientRect().top;
  const targetVisible = targetTop >= header.offsetHeight - 1 && targetTop < window.innerHeight;
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= offset) active = i;
  });
  if (atBottom) {
    const requested = sections.findIndex((section, i) => i > 0 && section.contains(target));
    if (requested > 0 && targetVisible) {
      active = requested;
    } else if (window.scrollY > 0) {
      active = links.length - 1;
    }
  }
  const current = links[active];
  if (!current.hasAttribute('aria-current')) {
    for (const link of links) link.removeAttribute('aria-current');
    current.setAttribute('aria-current', 'location');
  }
  const keepAnchor = targetVisible && sections[active].contains(target);
  const section = active ? (keepAnchor ? location.hash : current.hash) : '';
  if (language.hash !== section) language.hash = section;
}
window.addEventListener('scroll', updateLocation, { passive: true });
window.addEventListener('resize', updateLocation);
window.addEventListener('hashchange', updateLocation);
updateLocation();

// Keep the same example when the reader switches languages in this tab.
const demo = document.querySelector('.demo');
const roles = [...demo.querySelectorAll('input[name="role"]')];
const shorten = demo.querySelector('#shorten');
try {
  const saved = roles.find(role => role.id === sessionStorage.getItem('example-role'));
  if (saved) saved.checked = true;
  shorten.checked = sessionStorage.getItem('short-example') === 'true';
} catch {}
demo.addEventListener('change', () => {
  try {
    sessionStorage.setItem('example-role', demo.querySelector('input[name="role"]:checked').id);
    sessionStorage.setItem('short-example', String(shorten.checked));
  } catch {}
});

const clock = document.querySelector('.clock');
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit'
});
function showTime() {
  clock.textContent = localTime.format();
  setTimeout(showTime, 60000 - Date.now() % 60000);
}
showTime();

const cat = document.querySelector('.cat');
const petLink = document.querySelector('.pet-link');
const petNote = document.querySelector('.pet-note');
let petTimer;
cat.hidden = false;
petNote.hidden = false;
function petCat() {
  cat.classList.add('petted');
  for (const animation of cat.getAnimations({ subtree: true })) animation.currentTime = 0;
  clearTimeout(petTimer);
  petTimer = setTimeout(() => cat.classList.remove('petted'), 900);
}
cat.addEventListener('click', petCat);
petLink.addEventListener('click', petCat);

const sky = document.querySelector('.sky');
const stars = [[54, 19], [61, 7], [64, 26], [71, 16], [78, 8], [82, 26], [91, 11], [96, 22]];
stars.forEach(([x, y], i) => {
  const star = document.createElement('i');
  star.className = 'spark';
  star.style.left = x + '%';
  star.style.top = y + '%';
  star.style.animationDelay = -i * 1.3 + 's';
  sky.append(star);
});
