document.addEventListener("DOMContentLoaded", () => {
    const copyToast = document.getElementById("copy-toast");

    function showToast(msg) {
        if (!copyToast) return;
        copyToast.textContent = msg;
        copyToast.classList.add("show");
        setTimeout(() => copyToast.classList.remove("show"), 2200);
    }

    document.querySelectorAll(".copy-mini-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-copy-target");
            const targetEl = document.getElementById(targetId);
            if (!targetEl) return;

            const textToCopy = targetEl.textContent.trim();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast("Disalin: " + textToCopy);
                });
            }
        });
    });
});