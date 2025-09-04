const hamburger = document.getElementById('hamburger');
const desktopNav = document.getElementById('mainNav');
hamburger.addEventListener('click', ()=>{
  const open = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', String(!open));
  desktopNav.classList.toggle('open');
  if (desktopNav.classList.contains('open')) {
    desktopNav.style.position='absolute';
    desktopNav.style.top='64px';
    desktopNav.style.right='16px';
    desktopNav.style.background='var(--glass)';
    desktopNav.style.padding='12px';
    desktopNav.style.borderRadius='12px';
    desktopNav.style.display='flex';
    desktopNav.style.flexDirection='column';
  } else {
    desktopNav.style.display=''; desktopNav.style.position='';
  }
});

/* ===== CONTACT FORM ===== */
const form = document.getElementById('contactForm');
const alertBox = document.getElementById('formAlert');
form.addEventListener('submit', (ev)=>{
  ev.preventDefault();
  const fd = new FormData(form);
  const name = fd.get('name') || 'there';
  alertBox.style.display = 'block';
  alertBox.textContent = `Thanks ${name}! We received your request — we'll reply within 1–2 business days.`;
  setTimeout(()=> { alertBox.style.display = 'none'; }, 6000);
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();