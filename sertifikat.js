document.addEventListener("DOMContentLoaded", () => {
    // 1. Filter Kategori Sertifikat
    const certFilterBtns = document.querySelectorAll("#cert-filters .filter-btn");
    const certCards = document.querySelectorAll(".cert-card");

    certFilterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            certFilterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const target = btn.getAttribute("data-filter");
            certCards.forEach((card) => {
                if (target === "all" || card.getAttribute("data-category") === target) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

    // 2. Modal Pratinjau Sertifikat Ukuran Penuh
    const certModal = document.getElementById("cert-modal");
    const certModalImg = document.getElementById("cert-modal-img");
    const certModalTitle = document.getElementById("cert-modal-title");
    const certModalClose = document.getElementById("cert-modal-close");

    document.querySelectorAll(".cert-img-box").forEach((box) => {
        box.addEventListener("click", () => {
            const imgEl = box.querySelector("img");
            if (!imgEl || imgEl.style.display === "none" || !imgEl.getAttribute("src")) return;

            certModalImg.src = imgEl.src;
            certModalTitle.textContent = box.getAttribute("data-preview-title") || "Pratinjau Sertifikat";
            certModal.classList.add("open");
        });
    });

    if (certModalClose) {
        certModalClose.addEventListener("click", () => certModal.classList.remove("open"));
    }

    if (certModal) {
        certModal.addEventListener("click", (e) => {
            if (e.target === certModal) certModal.classList.remove("open");
        });
    }
});