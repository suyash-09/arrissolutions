
/* ===== Header scroll state ===== */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, {passive:true});

/* ===== Mobile nav ===== */
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open'); mobileNav.classList.remove('open');
}));

/* ===== Scroll reveal ===== */
const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, {threshold:.15, rootMargin:'0px 0px -60px 0px'});
revealEls.forEach(el => io.observe(el));

/* ===== Cursor glow ===== */
const glow = document.getElementById('cursor-glow');
let gx=0, gy=0, cx=0, cy=0;
window.addEventListener('mousemove', e => { gx = e.clientX; gy = e.clientY; glow.style.opacity = 1; });
window.addEventListener('mouseleave', () => glow.style.opacity = 0);
function animGlow(){
  cx += (gx-cx)*0.12; cy += (gy-cy)*0.12;
  glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
  requestAnimationFrame(animGlow);
}
animGlow();

/* ===== Magnetic buttons ===== */
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    btn.style.transform = `translate(${x*0.25}px, ${y*0.35}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
});

/* ===== Counters ===== */
const counters = document.querySelectorAll('.count');
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffixEl = el.querySelector('.suffix');
      const suffix = suffixEl ? suffixEl.outerHTML : '';
      let cur = 0;
      const duration = 1800;
      const start = performance.now();
      function tick(now){
        const p = Math.min((now-start)/duration, 1);
        const eased = 1 - Math.pow(1-p, 3);
        cur = Math.floor(eased * target);
        el.innerHTML = cur + suffix;
        if(p < 1) requestAnimationFrame(tick);
        else el.innerHTML = target + suffix;
      }
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    }
  });
}, {threshold:.6});
counters.forEach(c => counterIO.observe(c));

/* ===== Active nav link on scroll ===== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 140;
    if(window.scrollY >= top) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#'+current);
  });
}, {passive:true});

/* ===== Upload labels ===== */
document.getElementById('resumeFile').addEventListener('change', function(){
  document.getElementById('resumeLabel').textContent = this.files[0] ? this.files[0].name : 'Upload Resume';
});
document.getElementById('portfolioFile').addEventListener('change', function(){
  document.getElementById('portfolioLabel').textContent = this.files[0] ? this.files[0].name : 'Upload Portfolio';
});

/* ===== Form submit (demo) ===== */
const form = document.getElementById('applyForm');
const toast = document.getElementById('toast');
form.addEventListener('submit', function(e){
  e.preventDefault();
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3600);
  form.reset();
  document.getElementById('resumeLabel').textContent = 'Upload Resume';
  document.getElementById('portfolioLabel').textContent = 'Upload Portfolio';
});

/* ===== Hero parallax on mouse ===== */
const heroBg = document.querySelector('.hero-art');
if(heroBg){
  document.querySelector('.hero').addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    heroBg.style.transform = `translate(${x}px, ${y}px)`;
  });
}
