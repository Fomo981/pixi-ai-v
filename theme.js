/* Applies saved settings before first paint so the page never flashes the wrong theme. */
    (function () {
        try {
            var s = JSON.parse(localStorage.getItem('pixiSettings') || '{}');
            var r = document.documentElement;
            r.dataset.theme  = s.theme  || 'light';
            r.dataset.bubble = s.bubble || 'glass';
            r.dataset.accent = s.accent || 'blue';
            r.lang           = s.language || 'en';
        } catch (e) {}
    })();

/* Font picker: apply the saved font early, then listen for changes. */
(function () {
    var root = document.documentElement;
    var font = 'cormorant';
    try { font = localStorage.getItem('pixiFont') || font; } catch (e) {}
    root.dataset.font = font;

    document.addEventListener('DOMContentLoaded', function () {
        var select = document.getElementById('fontSelect');
        if (!select) return;
        select.value = font;
        select.addEventListener('change', function () {
            root.dataset.font = select.value;
            try { localStorage.setItem('pixiFont', select.value); } catch (e) {}
        });
    });
})();
