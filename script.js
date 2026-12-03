/* ====== DATA (edit di sini) ====== */
const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
const skills = [
  { name: 'HTML',       cat: 'frontend', logo: D + 'html5/html5-original.svg',           level: 90, desc: 'Struktur halaman web yang rapi dan semantik.' },
  { name: 'CSS',        cat: 'frontend', logo: D + 'css3/css3-original.svg',             level: 85, desc: 'Tata letak responsif, animasi, dan tema.' },
  { name: 'JavaScript', cat: 'frontend', logo: D + 'javascript/javascript-original.svg', level: 70, desc: 'Interaksi dan logika di sisi browser.' },
  { name: 'Bootstrap',  cat: 'frontend', logo: D + 'bootstrap/bootstrap-original.svg',   level: 85, desc: 'Membangun layout responsif dengan cepat.' },
  { name: 'PHP',        cat: 'backend',  logo: D + 'php/php-original.svg',               level: 70, desc: 'Logika server untuk aplikasi web dinamis.' },
  { name: 'MySQL',      cat: 'backend',  logo: D + 'mysql/mysql-original.svg',           level: 75, desc: 'Merancang tabel dan query basis data.' },
  { name: 'UI/UX Design', cat: 'desain', logo: D + 'figma/figma-original.svg',           level: 75, desc: 'Wireframe, prototipe, dan desain antarmuka.' },
  { name: 'Microsoft Office', cat: 'desain', icon: 'bi-microsoft', color: '#00a4ef',      level: 90, desc: 'Word, Excel, dan PowerPoint untuk dokumen dan laporan.' }
];

const projects = [
  { title: 'Website Portofolio Pribadi', img: 'portfolio', tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'], link: 'https://github.com/mochilhamhaikal7305-sys',
    desc: 'Website portofolio responsif dengan mode gelap dan terang, animasi scroll, dan tampilan yang ringan.' },
  { title: 'Sistem Informasi Penjualan', img: 'penjualan', tags: ['PHP', 'MySQL', 'Bootstrap'], link: 'https://github.com/mochilhamhaikal7305-sys',
    desc: 'Aplikasi pencatatan produk, transaksi, stok, dan laporan penjualan agar pengelolaan toko lebih tertata.' },
  { title: 'Sistem Informasi Laundry', img: 'laundry', tags: ['PHP', 'MySQL', 'Dashboard'], link: 'https://github.com/mochilhamhaikal7305-sys',
    desc: 'Sistem untuk mencatat pesanan, status cucian, pembayaran, dan riwayat pelanggan laundry.' },
  { title: 'Desain UI/UX Aplikasi', img: 'uiux', tags: ['Figma', 'Wireframe', 'Prototype'], link: 'https://github.com/mochilhamhaikal7305-sys',
    desc: 'Perancangan antarmuka aplikasi mulai dari riset pengguna, wireframe, hingga prototipe interaktif.' },
  { title: 'Website Company Profile', img: 'company', tags: ['HTML', 'CSS', 'Bootstrap'], link: 'https://github.com/mochilhamhaikal7305-sys',
    desc: 'Website profil perusahaan yang menampilkan layanan, tim, dan informasi kontak secara profesional.' }
];
/* Ganti link: 'https://github.com/mochilhamhaikal7305-sys' dengan tautan GitHub / demo proyek Anda */

/* ====== Render kemampuan ====== */
document.getElementById('skillList').innerHTML = skills.map((s, i) => `
  <div class="col-md-6 col-lg-3 skill-col" data-cat="${s.cat}" data-aos="fade-up" data-aos-delay="${(i % 4) * 80}">
    <div class="skill-card">
      <div class="skill-logo">${s.logo ? `<img src="${s.logo}" alt="Logo ${s.name}" loading="lazy" onerror="this.style.display='none'">` : `<i class="bi ${s.icon}" style="color:${s.color}"></i>`}</div>
      <div class="d-flex justify-content-between align-items-baseline mb-1"><h3 class="h6 mb-0">${s.name}</h3><span class="pct">${s.level}%</span></div>
      <p class="skill-desc">${s.desc}</p>
      <div class="bar" role="progressbar" aria-label="${s.name}" aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100"><div class="bar-fill" data-level="${s.level}"></div></div>
    </div>
  </div>`).join('');
document.querySelectorAll('.pill').forEach(p => p.addEventListener('click', () => {
  document.querySelectorAll('.pill').forEach(x => x.classList.toggle('active', x === p));
  document.querySelectorAll('.skill-col').forEach(c => c.classList.toggle('d-none', p.dataset.filter !== 'all' && c.dataset.cat !== p.dataset.filter));
}));

/* ====== Render proyek ====== */
document.getElementById('projectList').innerHTML = projects.map((p, i) => `
  <div class="col-md-6 col-lg-4" data-aos="zoom-in-up" data-aos-delay="${(i % 3) * 100}">
    <article class="project-card">
      <div class="project-thumb"><img src="assets/img/${p.img}.jpg" alt="Thumbnail ${p.title}" loading="lazy"></div>
      <div class="project-body">
        <div class="d-flex flex-wrap gap-2 mb-3">${p.tags.slice(0, 2).map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <small class="p-no">Project 0${i + 1}</small>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <button type="button" class="btn btn-detail mt-2" data-index="${i}">Detail Proyek &#8599;</button>
      </div>
    </article>
  </div>`).join('');

/* ====== Modal detail proyek ====== */
const modal = new bootstrap.Modal(document.getElementById('projectModal'));
document.getElementById('projectList').addEventListener('click', e => {
  const btn = e.target.closest('.btn-detail');
  if (!btn) return;
  const p = projects[btn.dataset.index];
  document.getElementById('pmImg').src = `assets/img/${p.img}.jpg`;
  document.getElementById('pmImg').alt = `Thumbnail ${p.title}`;
  document.getElementById('projectModalTitle').textContent = p.title;
  document.getElementById('pmDesc').textContent = p.desc;
  document.getElementById('pmTags').innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join('');
  const link = document.getElementById('pmLink');
  link.href = p.link;
  link.style.display = 'inline-block';
  modal.show();
});

/* ====== Animasi scroll (AOS) ====== */
AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });

/* ====== Progress bar terisi saat terlihat ====== */
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.style.width = en.target.dataset.level + '%'; barObserver.unobserve(en.target); }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.bar-fill').forEach(b => barObserver.observe(b));

/* ====== Toggle tema ====== */
const root = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
function applyTheme(t) {
  root.setAttribute('data-bs-theme', t);
  themeBtn.innerHTML = t === 'dark' ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
  themeBtn.setAttribute('aria-label', t === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
  try { localStorage.setItem('theme', t); } catch (e) {}
}
applyTheme(root.getAttribute('data-bs-theme') || 'dark');
themeBtn.addEventListener('click', () => applyTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark'));

/* ====== Animasi teks berganti ====== */
const words = ['pemrograman web.', 'desain UI/UX.', 'basis data.', 'sistem informasi.'];
const typedEl = document.getElementById('typed');
let w = 0, c = 0, deleting = false;
(function type() {
  const word = words[w];
  typedEl.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; setTimeout(type, 90); }
  else if (!deleting) { deleting = true; setTimeout(type, 1400); }
  else if (c > 0) { c--; setTimeout(type, 45); }
  else { deleting = false; w = (w + 1) % words.length; setTimeout(type, 300); }
})();

/* ====== Navbar, back-to-top, tutup menu mobile ====== */
const nav = document.getElementById('mainNav');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  toTop.classList.toggle('show', window.scrollY > 500);
}, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.querySelectorAll('#navMenu .nav-link').forEach(l => l.addEventListener('click', () => {
  const menu = bootstrap.Collapse.getInstance(document.getElementById('navMenu'));
  if (menu) menu.hide();
}));

/* ====== Formulir kontak (membuka aplikasi email) ====== */
const EMAIL_TUJUAN = 'mochilhamhaikal7305@gmail.com';   // ganti dengan email Anda
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
form.addEventListener('submit', e => {
  e.preventDefault();
  form.classList.add('was-validated');
  if (!form.checkValidity()) { statusEl.textContent = ''; return; }
  const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim();
  const body = `Nama: ${name}\nEmail: ${email}\n\n${msg}`;
  window.location.href = `mailto:${EMAIL_TUJUAN}?subject=${encodeURIComponent('Pesan dari ' + name)}&body=${encodeURIComponent(body)}`;
  statusEl.style.color = 'var(--pink)';
  statusEl.textContent = 'Aplikasi email Anda akan terbuka. Tekan kirim di sana untuk menyelesaikan.';
  form.reset(); form.classList.remove('was-validated');
});

document.getElementById('year').textContent = new Date().getFullYear();


/* ====== Sertifikat ====== */
const certs = [
  { title: 'Seminar Nasional: AI-Driven Digital Transformation', file: 'sertifikat-2026', date: '26 November 2026',
    desc: 'Peserta seminar nasional tentang sistem informasi cerdas dan transformasi digital berkelanjutan. UNPAM Kampus Serang.' },
  { title: 'Seminar Nasional: Unlocking Digital Potential', file: 'sertifikat-2025', date: '13 Desember 2025',
    desc: 'Peserta seminar nasional tentang Big Data dan AI sebagai inti transformasi cerdas. UNPAM Kampus Serang.' }
];
document.getElementById('certList').innerHTML = certs.map((c, i) => `
  <div class="col-md-6" data-aos="fade-up" data-aos-delay="${i * 100}">
    <article class="project-card">
      <div class="project-thumb"><img src="assets/img/${c.file}.jpg" alt="Sertifikat ${c.title}" loading="lazy"></div>
      <div class="project-body">
        <span class="tag align-self-start mb-3">${c.date}</span>
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <button type="button" class="btn btn-detail mt-2" data-cert="${i}">Lihat Sertifikat</button>
      </div>
    </article>
  </div>`).join('');
const certModal = new bootstrap.Modal(document.getElementById('certModal'));
document.getElementById('certList').addEventListener('click', e => {
  const b = e.target.closest('[data-cert]'); if (!b) return;
  const c = certs[b.dataset.cert];
  document.getElementById('certImg').src = `assets/img/${c.file}.jpg`;
  document.getElementById('certImg').alt = `Sertifikat ${c.title}`;
  document.getElementById('certModalTitle').textContent = c.title;
  certModal.show();
});
