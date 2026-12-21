/* COMPROVA landing — JavaScript ringan tanpa dependensi. */

/* ====== UBAH DI SINI: kontak yang dipakai tombol "Hubungi kami" ====== */
const CONTACT = {
  whatsapp: '628123456789',          // nomor WhatsApp, format internasional tanpa + (mis. 6281234567890)
  email: 'hello@comprova.id',        // alamat email
  waMessage: 'Halo, saya tertarik dengan Comprova dan ingin minta demo.',
  mailSubject: 'Minta demo Comprova',
};

(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* kontak */
  $$('[data-wa]').forEach(a => { a.href = 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(CONTACT.waMessage); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-mail]').forEach(a => { a.href = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent(CONTACT.mailSubject); });
  $('#yr').textContent = new Date().getFullYear();

  /* navbar */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 30);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  $('#navToggle').addEventListener('click', () => nav.classList.toggle('open'));
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

  /* marquee */
  const items = [
    ['bi-palette2', 'Beragam tema'], ['bi-diagram-3', 'Menu & sub menu'], ['bi-layers', 'Bagian halaman'],
    ['bi-box-seam', 'Produk'], ['bi-tools', 'Jasa'], ['bi-calendar-event', 'Kegiatan'], ['bi-briefcase', 'Proyek'],
    ['bi-envelope-paper', 'Pesan masuk'], ['bi-translate', 'Multi bahasa'], ['bi-moon-stars', 'Mode gelap'],
    ['bi-phone', 'Responsif'], ['bi-shield-lock', 'Hak akses'],
  ];
  const html = items.map(([i, t]) => `<span><i class="bi ${i}"></i>${t}</span>`).join('');
  $('#marquee').innerHTML = html + html;

  /* galeri tema */
  const themes = [
    ['classic', 'Klasik', 'Rapi dan tegas untuk perusahaan umum'],
    ['corporate', 'Korporat', 'Bilah informasi, hero dua kolom'],
    ['minimal', 'Minimalis Elegan', 'Huruf serif, banyak ruang kosong'],
    ['vibrant', 'Modern Berani', 'Warna gradasi dan sudut membulat'],
    ['nature', 'Hangat Natural', 'Nuansa hijau yang menenangkan'],
    ['midnight', 'Malam Digital', 'Gelap futuristik untuk teknologi'],
    ['soft', 'Segar Lembut', 'Ringan, ramah, dan bersih'],
    ['bold', 'Neo Tegas', 'Garis tebal dan kontras tinggi'],
    ['sidebar', 'Panel Samping', 'Menu vertikal tetap di kiri'],
    ['retro', 'Mono Retro', 'Huruf mono ala terminal'],
  ];
  $('#themeGrid').innerHTML = themes.map(([k, n, d], i) =>
    `<figure class="t-card rv d${i % 4}" style="margin:0"><img src="assets/img/theme-${k}.webp" alt="Tema ${n}" loading="lazy" data-zoom><b>${n}</b><span>${d}</span></figure>`).join('');

  /* jenis bagian */
  const types = [
    ['bi-images', 'Banner utama (slide)'], ['bi-type-h1', 'Judul halaman'], ['bi-fonts', 'Teks'],
    ['bi-layout-text-sidebar-reverse', 'Gambar + teks'], ['bi-grid-3x3-gap', 'Kartu'], ['bi-collection', 'Kartu dinamis'],
    ['bi-bar-chart', 'Angka & statistik'], ['bi-chat-quote', 'Testimoni'], ['bi-people', 'Tim'],
    ['bi-award', 'Logo klien / mitra'], ['bi-card-image', 'Galeri foto'], ['bi-question-circle', 'Tanya jawab (FAQ)'],
    ['bi-megaphone', 'Ajakan bertindak'], ['bi-envelope', 'Kontak & formulir'], ['bi-play-btn', 'Video / Peta'],
  ];
  $('#chips').innerHTML = types.map(([i, t]) => `<span class="chip"><i class="bi ${i}"></i>${t}</span>`).join('');

  /* animasi muncul */
  const rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(el => io.observe(el));
  } else rv.forEach(el => el.classList.add('in'));

  /* lightbox */
  const lb = $('#lb'), lbImg = $('img', lb);
  document.addEventListener('click', e => {
    const img = e.target.closest('img[data-zoom]');
    if (img) { lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt; lb.classList.add('on'); return; }
    if (lb.classList.contains('on')) lb.classList.remove('on');
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('on'); });
})();
