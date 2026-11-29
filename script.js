const STORAGE_KEY = "imam_portfolio_multipage_v1";
const THEME_KEY = "imam_portfolio_theme";
let savedImages = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

function saveImage(key, dataUrl) {
    try {
        savedImages[key] = dataUrl;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedImages));
    } catch (e) {
        alert("Ukuran file gambar terlalu besar untuk browser. Gunakan file di bawah 1MB atau simpan langsung ke folder img/ di VS Code.");
    }
}

function getImage(key, fallback) {
    return savedImages[key] || fallback;
}

// ================= TEMA GELAP / TERANG =================
const themeBtn = document.getElementById('theme-btn');
if (localStorage.getItem(THEME_KEY) === 'dark') {
    document.body.classList.add('dark');
    if (themeBtn) themeBtn.innerHTML = '<i class="ph ph-sun"></i>';
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
        themeBtn.innerHTML = isDark ? '<i class="ph ph-sun"></i>' : '<i class="ph ph-moon"></i>';
    });
}

// ================= RESET PENYIMPANAN GAMBAR =================
const resetBtn = document.getElementById('reset-storage-btn');
if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        if (confirm("Kembalikan semua gambar ke pengaturan folder img/ di VS Code?")) {
            localStorage.removeItem(STORAGE_KEY);
            location.reload();
        }
    });
}

// ================= KHUSUS HALAMAN HOME (BANNER BESAR) =================
const bannerImg = document.getElementById('home-banner-img');
const bannerFallback = document.getElementById('banner-fallback');
const inputHomeBanner = document.getElementById('input-home-banner');

if (bannerImg && savedImages['home-banner']) {
    bannerImg.src = savedImages['home-banner'];
    bannerImg.style.display = 'block';
    if (bannerFallback) bannerFallback.style.display = 'none';
}

if (inputHomeBanner) {
    inputHomeBanner.addEventListener('change', function () {
        const file = this.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (e) {
            bannerImg.src = e.target.result;
            bannerImg.style.display = 'block';
            if (bannerFallback) bannerFallback.style.display = 'none';
            saveImage('home-banner', e.target.result);
        };
        reader.readAsDataURL(file);
    });
}

// ================= SALIN TEKS KONTAK =================
function copyValue(id, btn) {
    navigator.clipboard.writeText(document.getElementById(id).textContent);
    const prev = btn.textContent;
    btn.textContent = "Tersalin";
    setTimeout(() => btn.textContent = prev, 1500);
}