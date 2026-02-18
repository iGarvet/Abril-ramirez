/* ─── NAVBAR: scroll + menú móvil ────────────────────────────────── */
(function () {
    const navbar = document.getElementById('navbar');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobilePanel = document.getElementById('mobilePanel');

    if (!navbar) return;

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });

    function toggleMenu(open) {
        if (hamburgerBtn) hamburgerBtn.classList.toggle('open', open);
        if (mobileOverlay) mobileOverlay.classList.toggle('open', open);
        if (mobilePanel) mobilePanel.classList.toggle('open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', () => toggleMenu(!mobilePanel.classList.contains('open')));
    if (mobileOverlay) mobileOverlay.addEventListener('click', () => toggleMenu(false));
    const closeBtn = document.getElementById('mobilePanelClose');
    if (closeBtn) closeBtn.addEventListener('click', () => toggleMenu(false));
    document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => toggleMenu(false)));
})();
