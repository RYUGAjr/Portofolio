const EDU_BANNER_KEY = "imam_edu_banner_v2";
const EDU_TEXT_KEY = "imam_edu_card_text_v2";

const eduBannerImg = document.getElementById("edu-banner-img");
const eduBannerInput = document.getElementById("input-edu-banner");
const eduResetBtn = document.getElementById("edu-reset-btn");
const eduEditableCard = document.getElementById("edu-editable-card");

// Muat gambar banner jika pernah diganti lewat browser
const savedEduBanner = localStorage.getItem(EDU_BANNER_KEY);
if (savedEduBanner && eduBannerImg) {
    eduBannerImg.src = savedEduBanner;
}

// Muat teks kartu jika pernah diedit langsung
const savedEduText = localStorage.getItem(EDU_TEXT_KEY);
if (savedEduText && eduEditableCard) {
    eduEditableCard.innerHTML = savedEduText;
}

// Simpan otomatis setiap kali teks di dalam kartu diedit
if (eduEditableCard) {
    eduEditableCard.addEventListener("input", () => {
        localStorage.setItem(EDU_TEXT_KEY, eduEditableCard.innerHTML);
    });
}

// Ganti foto gedung UNPAM dari tombol navbar
if (eduBannerInput) {
    eduBannerInput.addEventListener("change", function () {
        const file = this.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (e) {
            try {
                eduBannerImg.src = e.target.result;
                localStorage.setItem(EDU_BANNER_KEY, e.target.result);
            } catch (err) {
                alert("Ukuran file gambar terlalu besar untuk browser. Gunakan gambar di bawah 1MB atau simpan ke folder img/banner-edukasi.jpeg.");
            }
        };
        reader.readAsDataURL(file);
    });
}

// Reset foto & teks kembali ke default
if (eduResetBtn) {
    eduResetBtn.addEventListener("click", () => {
        if (confirm("Kembalikan foto dan tulisan ke pengaturan awal?")) {
            localStorage.removeItem(EDU_BANNER_KEY);
            localStorage.removeItem(EDU_TEXT_KEY);
            location.reload();
        }
    });
}