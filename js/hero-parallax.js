/* ─── HERO: animación al cargar + parallax con GSAP / ScrollTrigger ─
 * Al load: fade-in + scale 0.95→1 + y-lift con elastic.out.
 * Parallax: fondo o foto se mueve más lento al hacer scroll (scrub).
 */

(function () {
    "use strict";

    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const heroContent = document.querySelector(".hero-content");
    const heroVisual = document.querySelector(".hero-visual");
    const heroBg = document.querySelector(".hero-bg");
    if (!heroContent && !heroVisual) return;

    if (prefersReducedMotion) {
        gsap.set([heroContent, heroVisual], { opacity: 1, y: 0, scale: 1, clearProps: "all" });
        return;
    }

    // Estado inicial: contenido y foto ocultos y ligeramente abajo/escalados
    gsap.set([heroContent, heroVisual], {
        opacity: 0,
        y: 24,
        scale: 0.95,
        force3D: true
    });

    // Timeline al cargar: entrada con sensación spring (elastic.out)
    function runHeroEnter() {
        const tl = gsap.timeline({ defaults: { ease: "elastic.out(1, 0.65)", force3D: true } });
        tl.to(heroContent, { opacity: 1, y: 0, scale: 1, duration: 0.55 }, 0);
        tl.to(heroVisual, { opacity: 1, y: 0, scale: 1, duration: 0.55 }, 0.05);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", runHeroEnter);
    } else {
        runHeroEnter();
    }

    // Parallax leve: el fondo se mueve más lento que el scroll (scrub)
    if (heroBg) {
        gsap.to(heroBg, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
                trigger: "#inicio",
                start: "top top",
                end: "bottom top",
                scrub: 1
            },
            force3D: true
        });
    }
})();
