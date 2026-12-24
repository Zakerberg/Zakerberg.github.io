(function () {
    const dialog = document.getElementById('image-download');
    if (!dialog || !dialog.showModal) return;

    const save = dialog.querySelector('a[download]');
    const skip = dialog.querySelector('input');
    const key = 'cherry.download.skipDate';
    const today = () => new Date().toDateString();
    let sessionDate;

    function skippedToday() {
        if (sessionDate === today()) return true;
        try {
            return localStorage.getItem(key) === today();
        } catch {
            return false;
        }
    }

    // LightGallery rebuilds the toolbar on open and updates its link on each slide.
    $('#articleContent, #myGallery').on('onAfterOpen.lg', function () {
        const link = document.getElementById('lg-download');
        if (!link) return;
        link.title = '下载原图';
        link.setAttribute('aria-label', link.title);
        link.addEventListener('click', function (event) {
            if (skippedToday()) return;
            event.preventDefault();
            save.href = link.href;
            skip.checked = false;
            dialog.showModal();
        });
    });

    save.addEventListener('click', function () {
        if (skip.checked) {
            sessionDate = today();
            try {
                localStorage.setItem(key, sessionDate);
            } catch {
                // Storage may be disabled. Keep the preference for this page.
            }
        }
        dialog.close();
    });

    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.addEventListener('click', function (event) {
        if (event.target !== dialog) return;
        const box = dialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    // Keep Escape and arrow keys from also controlling the gallery underneath.
    for (const type of ['keydown', 'keyup']) {
        dialog.addEventListener(type, event => event.stopPropagation());
    }
})();
