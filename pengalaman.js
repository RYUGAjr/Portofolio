document.addEventListener("DOMContentLoaded", () => {
    // 1. Filter Kategori Pengalaman
    const filterBtns = document.querySelectorAll("#exp-filters .filter-btn");
    const timelineItems = document.querySelectorAll(".timeline-item");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const target = btn.getAttribute("data-filter");
            timelineItems.forEach((item) => {
                if (target === "all" || item.getAttribute("data-category") === target) {
                    item.classList.remove("hidden");
                } else {
                    item.classList.add("hidden");
                }
            });
        });
    });

    // 2. Modal Pratinjau Gambar saat Diklik
    const expModal = document.getElementById("exp-modal");
    const expModalImg = document.getElementById("exp-modal-img");
    const expModalTitle = document.getElementById("exp-modal-title");
    const expModalClose = document.getElementById("exp-modal-close");

    document.querySelectorAll(".media-frame").forEach((frame) => {
        frame.addEventListener("click", () => {
            const imgEl = frame.querySelector("img");
            if (!imgEl || imgEl.style.display === "none" || !imgEl.getAttribute("src")) return;

            expModalImg.src = imgEl.src;
            expModalTitle.textContent = frame.getAttribute("data-preview-title") || "Pratinjau Dokumentasi";
            expModal.classList.add("open");
        });
    });

    if (expModalClose) {
        expModalClose.addEventListener("click", () => expModal.classList.remove("open"));
    }

    if (expModal) {
        expModal.addEventListener("click", (e) => {
            if (e.target === expModal) expModal.classList.remove("open");
        });
    }
});