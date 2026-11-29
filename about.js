const ABOUT_PHOTO_KEY = "imam_about_profile_photo_v1";

const profileImg = document.getElementById("about-profile-img");
const photoInput = document.getElementById("input-about-photo");
const resetPhotoBtn = document.getElementById("about-reset-btn");

const savedPhoto = localStorage.getItem(ABOUT_PHOTO_KEY);
if (savedPhoto && profileImg) {
    profileImg.src = savedPhoto;
}

if (photoInput) {
    photoInput.addEventListener("change", function () {
        const file = this.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (e) {
            try {
                profileImg.src = e.target.result;
                localStorage.setItem(ABOUT_PHOTO_KEY, e.target.result);
            } catch (err) {
                alert("Ukuran foto terlalu besar untuk disimpan di browser. Gunakan foto di bawah 1MB atau simpan langsung ke folder img/profil.jpg di VS Code.");
            }
        };
        reader.readAsDataURL(file);
    });
}

if (resetPhotoBtn) {
    resetPhotoBtn.addEventListener("click", () => {
        if (confirm("Kembalikan foto profil ke file default (img/profil.jpg)?")) {
            localStorage.removeItem(ABOUT_PHOTO_KEY);
            location.reload();
        }
    });
}