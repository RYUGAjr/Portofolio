document.addEventListener("DOMContentLoaded", () => {
    // 1. Filter Kategori Project
    const projFilterBtns = document.querySelectorAll("#proj-filters .filter-btn");
    const projCards = document.querySelectorAll(".proj-card");

    projFilterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            projFilterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const target = btn.getAttribute("data-filter");
            projCards.forEach((card) => {
                if (target === "all" || card.getAttribute("data-category") === target) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

    // 2. Modal Pratinjau Gambar Project
    const projModal = document.getElementById("proj-modal");
    const projModalImg = document.getElementById("proj-modal-img");
    const projModalTitle = document.getElementById("proj-modal-title");
    const projModalClose = document.getElementById("proj-modal-close");

    document.querySelectorAll(".media-frame").forEach((frame) => {
        frame.addEventListener("click", () => {
            const imgEl = frame.querySelector("img");
            if (!imgEl || imgEl.style.display === "none" || !imgEl.getAttribute("src")) return;

            projModalImg.src = imgEl.src;
            projModalTitle.textContent = frame.getAttribute("data-preview-title") || "Pratinjau Project";
            projModal.classList.add("open");
        });
    });

    if (projModalClose) {
        projModalClose.addEventListener("click", () => projModal.classList.remove("open"));
    }

    if (projModal) {
        projModal.addEventListener("click", (e) => {
            if (e.target === projModal) projModal.classList.remove("open");
        });
    }
});