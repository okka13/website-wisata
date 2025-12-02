/* ========= CORE HELPERS & DATA ========= */
const $ = id => document.getElementById(id);

/* slider images + titles (ganti URL jika mau pakai screenshot sendiri) */
const slides = [
  {
    title: "WISATA SEJARAH",
    bg: "toraja.jpg"
  },
  {
    title: "RAJA AMPAT",
    bg: "rja.jpg"
  },
  {
    title: "ENJOY BALI",
    bg: "bali.jpg"
  }
];

/* ==== existing dataWisata (kamu punya) ==== */
/* (keep same array you provided earlier) */
const dataWisata = [
  {nama:"🏖️ Pantai Kuta", lokasi:"Bali", kategori:"Pantai", deskripsi:"Pantai Kuta adalah ikon wisata Bali yang terkenal dengan garis pantai berpasir putihnya yang luas, ombaknya yang ideal untuk berselancar dari pemula hingga profesional, dan pemandangan matahari terbenam yang memukau. Terletak strategis dekat bandara dan memiliki fasilitas akomodasi, restoran, serta pusat perbelanjaan yang lengkap, pantai ini menawarkan berbagai aktivitas mulai dari berselancar, berjemur, hingga menikmati kehidupan malam. Pantai ini juga dikenal sebagai tempat untuk melihat penyu yang dilindungi. ", gambar:"https://i.pinimg.com/originals/3f/fa/f2/3ffaf224c54390069ee8922fa3dd8bac.jpg"},
  {nama:"⛰️ Gunung Bromo", lokasi:"Jawa Timur", kategori:"Gunung", deskripsi:"Gunung Bromo adalah destinasi wisata ikonik di Jawa Timur yang terkenal dengan pemandangan matahari terbit yang spektakuler, lautan pasirnya yang luas, dan kawahnya yang masih aktif. Terletak di Taman Nasional Bromo Tengger Semeru, gunung berapi setinggi 2.329 mdpl ini menawarkan keindahan alam pegunungan yang memukau serta keunikan budaya Suku Tengger yang menyelimutinya. Selain Bromo, kawasan ini juga dikelilingi oleh gunung-gunung lain seperti Batok, Semeru, dan Gunung Widodaren. ", gambar:"https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=1742"},
  {nama:"🛕 Candi Borobudur", lokasi:"Magelang", kategori:"Sejarah", deskripsi:"Candi Borobudur adalah candi Buddha Mahayana terbesar di dunia dan situs Warisan Dunia UNESCO yang terletak di Magelang, Jawa Tengah, Indonesia. Candi megah ini dibangun pada abad ke-9 Masehi dan menjadi salah satu destinasi wisata paling populer di Asia Tenggara. Pengunjung dapat menjelajahi struktur piramida yang terdiri dari sembilan tingkat dengan total lebih dari 2.600 relief dan 504 arca Buddha. Pengalaman wisata di Borobudur tidak hanya sebatas sejarah, tetapi juga mencakup spiritualitas, seperti menyaksikan matahari terbit yang magis atau mengikuti upacara Waisak. ", gambar:"https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&q=80&w=1740"},
  {nama:"🪵 Tana Toraja", lokasi:"Sulawesi Selatan", kategori:"Budaya", deskripsi:"Tana Toraja adalah destinasi wisata eksotis di Sulawesi Selatan yang memukau dengan perpaduan unik antara keindahan alam pegunungan yang mempesona dan kekayaan budaya yang masih lestari. Pengunjung dapat menjelajahi situs-situs unik seperti kuburan batu di Lemo dan Londa, upacara adat Rambu Solo', serta arsitektur rumah adat Toraja yang khas, Tongkonan. Selain itu, Tana Toraja menawarkan pemandangan alam yang spektakuler, mulai dari Negeri di Atas Awan di Bukit Lolai hingga keindahan kopi Toraja yang terkenal di dunia. ", gambar:"https://images.unsplash.com/photo-1582426007790-f5a2e2392dd3?auto=format&fit=crop&q=80&w=1374"},
  {nama:"🏞️ Danau Toba", lokasi:"Sumatera Utara", kategori:"Gunung", deskripsi:"Danau Toba adalah danau vulkanik terbesar di dunia yang menawarkan keindahan alam memukau dan kekayaan budaya Batak di Sumatera Utara. Pengunjung dapat menikmati pemandangan air jernih yang luas, menjelajahi Pulau Samosir dengan desa tradisionalnya, serta melakukan berbagai aktivitas seperti berlayar, trekking, atau menikmati seni dan kuliner lokal. Keberadaan Pulau Samosir di tengah danau menjadi salah satu daya tarik utama, menjadikannya destinasi yang cocok untuk petualangan alam dan pengalaman budaya yang tak terlupakan. ", gambar:"https://images.unsplash.com/photo-1601058497548-f247dfe349d6?auto=format&fit=crop&q=80&w=1740"},
  {nama:"🏖️ Pantai Parangtritis", lokasi:"Yogyakarta", kategori:"Pantai", deskripsi:"Pantai Parangtritis adalah destinasi wisata populer di Yogyakarta yang menawarkan keindahan alam memukau dengan pasir hitam legam, tebing tinggi, dan pemandangan matahari terbenam yang romantis. Selain menikmati panorama alam, wisatawan dapat melakukan berbagai aktivitas seperti menyewa ATV atau bendi, bermain paralayang, atau sekadar bersantai sambil menikmati kuliner. Pantai ini juga kaya akan legenda mistis yang menambah nilai uniknya. ", gambar:"https://images.unsplash.com/photo-1667829654559-ebb27f87f3a7?auto=format&fit=crop&q=80&w=1736"}
];

/* ========= DOM references ========= */
const heroSlider = $("heroSlider");
const prevBtn = $("prevBtn");
const nextBtn = $("nextBtn");
const homeSection = $("homeSection");
const aboutSection = $("aboutSection");
const kontakSection = $("kontakSection");
const menuHome = $("menuHome");
const menuAbout = $("menuAbout");
const menuKontak = $("menuKontak");

/* ========== build slides into DOM ========== */
let slideNodes = [];
function buildSlides() {
  slides.forEach((s, i) => {
    const slide = document.createElement("div");
    slide.className = "slide";
    slide.style.backgroundImage = `url('${s.bg}')`;
    slide.setAttribute("data-index", i);

    const title = document.createElement("div");
    title.className = "slide-title";
    title.textContent = s.title;

    slide.appendChild(title);
    // insert before nav buttons and fog
    heroSlider.insertBefore(slide, prevBtn);
    slideNodes.push(slide);
  });
  // activate first
  if (slideNodes[0]) slideNodes[0].classList.add("active");
}
buildSlides();

/* ========= SLIDER LOGIC ========= */
let current = 0;
let sliderInterval = null;
const SLIDE_DELAY = 1000;

function showSlide(idx) {
  slideNodes.forEach((n, i) => {
    n.classList.toggle("active", i === idx);
  });
  current = idx;
}
function nextSlide() {
  const nx = (current + 1) % slideNodes.length;
  showSlide(nx);
}
function prevSlide() {
  const p = (current - 1 + slideNodes.length) % slideNodes.length;
  showSlide(p);
}
nextBtn.addEventListener("click", () => { nextSlide(); resetAuto(); });
prevBtn.addEventListener("click", () => { prevSlide(); resetAuto(); });

function startAuto() {
  stopAuto();
  sliderInterval = setInterval(nextSlide, SLIDE_DELAY);
}
function stopAuto() { if (sliderInterval) clearInterval(sliderInterval); sliderInterval = null; }
function resetAuto() { startAuto(); }

/* start autoplay after DOM ready */
startAuto();

/* pause on hover for better UX */
heroSlider.addEventListener("mouseenter", stopAuto);
heroSlider.addEventListener("mouseleave", startAuto);

/* ========= INTEGRATE EXISTING FEATURES (ABOUT / CONTACT / WISATA) ========= */

/* DOM refs for wisata app */
const W = $("wisataContainer"), F = $("favoriteContainer"), M = $("detailModal"), C = $("detailContent"),
      S = $("searchInput"), form = $("kontakForm"), notif = $("notifikasi");

let fav = JSON.parse(localStorage.getItem("favorites")) || [];
let currentCategory = "all";
let currentSearch = "";

const applyFilters = () => {
  let filtered = dataWisata;
  if (currentCategory !== "all") {
    filtered = filtered.filter(w => w.kategori === currentCategory);
  }
  if (currentSearch) {
    filtered = filtered.filter(w => w.nama.toLowerCase().includes(currentSearch.toLowerCase()));
  }
  tampil(filtered);
};

/* tampilkan wisata (render) */
const tampil = arr => {
  W.style.opacity = "0";
  setTimeout(() => {
    W.innerHTML = arr.length
      ? arr.map((w,i)=>`
        <div class="card" data-index="${dataWisata.indexOf(w)}">
          <img src="${w.gambar}" alt="${w.nama}">
          <h3>${w.nama}</h3>
          <p>${w.lokasi}</p>
          <div class="card-actions">
            <button class="detail-btn" data-i="${dataWisata.indexOf(w)}">Detail</button>
            <button class="fav-btn" data-i="${dataWisata.indexOf(w)}">${fav.some(f=>f.nama==w.nama)?"★":"♡"} Favorite</button>
          </div>
        </div>`).join('')
      : "<p style='text-align:center;padding:24px;'>Wisata tidak ditemukan.</p>";
    W.style.opacity = "1";
  }, 120);
};

/* detail modal */
const detail = idx => {
  const w = dataWisata[idx];
  C.innerHTML = `
    <h2 style="text-align:center;">${w.nama}</h2>
    <img src="${w.gambar}" style="width:100%;border-radius:8px;margin:10px 0;">
    <h4>📍 Lokasi: ${w.lokasi}</h4>
    <p><b>Kategori:</b> ${w.kategori}</p>
    <p>${w.deskripsi}</p>
  `;
  M.classList.remove("hidden");
};

/* modal close */
$("closeModal").onclick = () => M.classList.add("hidden");
M.onclick = e => e.target === M && M.classList.add("hidden");

/* favorite toggle */
const favToggle = idx => {
  const w = dataWisata[idx];
  const i = fav.findIndex(f=>f.nama==w.nama);
  if (i >= 0) fav.splice(i,1);
  else fav.push(w);
  localStorage.setItem("favorites", JSON.stringify(fav));
  applyFilters();
  favShow();
};
const favShow = () => {
  F.innerHTML = fav.length ? fav.map((f,i)=>`
    <div class="card">
      <img src="${f.gambar}" alt="${f.nama}">
      <h4 style="padding:8px 12px;margin:0;">${f.nama}</h4>
      <p style="padding:0 12px 12px;margin:0;color:#666;">${f.lokasi}</p>
    </div>`).join('') : "<p style='text-align:center;padding:12px;color:#666'>Belum ada favorite</p>";
};

/* search & kategori */
S.oninput = e => {
  currentSearch = e.target.value;
  applyFilters();
};
document.querySelectorAll(".kategori-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelector(".kategori-btn.active")?.classList.remove("active");
    btn.classList.add("active");
    currentCategory = btn.dataset.kategori;
    applyFilters();
  };
});

/* event delegation for detail & fav buttons */
W.addEventListener("click", e => {
  if (e.target.classList.contains("detail-btn")) detail(Number(e.target.dataset.i));
  if (e.target.classList.contains("fav-btn")) favToggle(Number(e.target.dataset.i));
});

/* NAVIGATION (Home / About / Contact) */
function showPage(page) {
  if (page === "home") {
    homeSection.classList.remove("hidden");
    aboutSection.classList.add("hidden");
    kontakSection.classList.add("hidden");
    menuHome.classList.add("active"); menuAbout.classList.remove("active"); menuKontak.classList.remove("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (page === "about") {
    homeSection.classList.add("hidden");
    aboutSection.classList.remove("hidden");
    kontakSection.classList.add("hidden");
    menuAbout.classList.add("active"); menuHome.classList.remove("active"); menuKontak.classList.remove("active");
    tampil(dataWisata); favShow();
  } else if (page === "contact") {
    homeSection.classList.add("hidden");
    aboutSection.classList.add("hidden");
    kontakSection.classList.remove("hidden");
    menuKontak.classList.add("active"); menuHome.classList.remove("active"); menuAbout.classList.remove("active");
  }
}
menuHome.addEventListener("click", () => showPage("home"));
menuAbout.addEventListener("click", () => showPage("about"));
menuKontak.addEventListener("click", () => showPage("contact"));

/* kontak form */
form.onsubmit = e => {
  e.preventDefault();
  sessionStorage.setItem("kontakData", JSON.stringify({
    nama: $("nama").value, email: $("email").value, pesan: $("pesan").value
  }));
  notif.textContent = "Terima kasih atas saran Anda!";
  notif.classList.remove("hidden");
  form.reset();
};

/* init */
tampil(dataWisata);
favShow();

/* accessibility: keyboard left/right for slides */
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") nextSlide();
  if (e.key === "ArrowLeft") prevSlide();
});
