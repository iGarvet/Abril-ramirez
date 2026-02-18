/* ─── SCROLL ANIMATIONS CON GSAP + SCROLLTRIGGER ───────────────────
 * Reemplaza fade-up/stagger CSS con animaciones controladas por GSAP.
 * Respeta prefers-reduced-motion. Performance: GPU-friendly (transform, opacity).
 */

(function () {
    "use strict";

    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    // Respeta preferencia de movimiento reducido (accesibilidad)
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
        gsap.set(".fade-up, .service-card", { opacity: 1, y: 0, clearProps: "all" });
        return; // No animar: contenido visible sin animación
    }

    const springEase = "elastic.out(1, 0.3)";
    const smoothEase = "power3.out";
    const shadowSm = "0 2px 8px rgba(26, 58, 92, .08)";
    const shadowXl = "0 24px 64px rgba(26, 58, 92, .22)";
    const blueBright = "#4A90E2";
    const focusGlow = "0 0 0 3px rgba(74, 144, 226, .25)";

    // ─── Estado inicial para elementos que se revelan al scroll ───
    gsap.set(".fade-up", { opacity: 0, y: 32, force3D: true });
    gsap.set(".service-card", { opacity: 0, y: 20, force3D: true });

    // scrub: animación ligada al scroll (avance según velocidad de scroll)
    const scrubSmooth = 0.25;

    // ─── Reveal genérico .fade-up: progreso = scroll en el rango (top bottom → top 78%) ───
    gsap.utils.toArray(".fade-up").forEach(function (el) {
        if (el.classList.contains("service-card") && el.closest(".services-grid")) return;
        if (el.closest("#sobre-mi .about-content")) return;
        if (el.closest("#servicios .services-header")) return;
        if (el.closest("#publico .publico-header") || (el.classList.contains("publico-card") && el.closest("#publico"))) return;
        gsap.fromTo(el, { opacity: 0, y: 32, force3D: true }, {
            opacity: 1,
            y: 0,
            ease: "none",
            force3D: true,
            scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "top 78%",
                scrub: scrubSmooth
            }
        });
    });

    // ─── Servicios: aparición secuencial (header label → título → desc → card 1 → card 2 → card 3) ───
    const serviceCards = gsap.utils.toArray(".service-card");
    const servicesHeaderEls = gsap.utils.toArray("#servicios .services-header .section-label, #servicios .services-header .section-title, #servicios .services-header .section-desc");
    const serviciosSequence = servicesHeaderEls.concat(serviceCards);
    if (serviciosSequence.length) {
        const tlServicios = gsap.timeline({
            scrollTrigger: {
                trigger: "#servicios",
                start: "top bottom",
                end: "top 50%",
                scrub: scrubSmooth
            }
        });
        serviciosSequence.forEach(function (el, i) {
            const fromY = el.classList.contains("service-card") ? 20 : 32;
            tlServicios.fromTo(el, { opacity: 0, y: fromY, force3D: true }, { opacity: 1, y: 0, ease: "none", force3D: true, duration: 1 }, i);
        });
    }

    // ─── Público: aparición secuencial (header → card 1 → card 2 → card 3) ───
    const publicoHeaderEls = gsap.utils.toArray("#publico .publico-header .section-label, #publico .publico-header .section-title, #publico .publico-header .section-desc");
    const publicoCards = gsap.utils.toArray("#publico .publico-card");
    const publicoSequence = publicoHeaderEls.concat(publicoCards);
    if (publicoSequence.length) {
        gsap.set(publicoCards, { opacity: 0, y: 20, force3D: true });
        const tlPublico = gsap.timeline({
            scrollTrigger: {
                trigger: "#publico",
                start: "top bottom",
                end: "top 55%",
                scrub: scrubSmooth
            }
        });
        publicoSequence.forEach(function (el, i) {
            const fromY = el.classList.contains("publico-card") ? 20 : 32;
            tlPublico.fromTo(el, { opacity: 0, y: fromY, force3D: true }, { opacity: 1, y: 0, ease: "none", force3D: true, duration: 1 }, i);
        });
    }

    // ─── Hover premium en service-card (scale, lift, shadow, border) ───
    serviceCards.forEach(function (card) {
        card.addEventListener("mouseenter", function () {
            gsap.to(card, {
                scale: 1.04,
                y: -12,
                boxShadow: shadowXl,
                borderColor: blueBright,
                duration: 0.4,
                ease: springEase,
                overwrite: true,
                force3D: true
            });
        });
        card.addEventListener("mouseleave", function () {
            gsap.to(card, {
                scale: 1,
                y: 0,
                boxShadow: shadowSm,
                borderColor: "rgba(74, 144, 226, 0.1)",
                duration: 0.35,
                ease: smoothEase,
                overwrite: true,
                force3D: true
            });
        });
    });

    // ─── Sobre mí: aparición secuencial; el timeline (contenedor + ítems) solo después del blockquote ───
    gsap.set("#sobre-mi .about-content .timeline", { opacity: 0, y: 24, force3D: true });
    const aboutFadeUps = gsap.utils.toArray("#sobre-mi .about-content .section-label, #sobre-mi .about-content .section-title, #sobre-mi .about-content .section-desc, #sobre-mi .about-content blockquote, #sobre-mi .about-content .timeline, #sobre-mi .about-content .timeline-item");
    if (aboutFadeUps.length) {
        const tlAbout = gsap.timeline({
            scrollTrigger: {
                trigger: "#sobre-mi .about-content",
                start: "top bottom",
                end: "top 55%",
                scrub: scrubSmooth
            }
        });
        aboutFadeUps.forEach(function (el, i) {
            tlAbout.fromTo(el, { opacity: 0, y: 24, force3D: true }, { opacity: 1, y: 0, ease: "none", force3D: true, duration: 1 }, i);
        });
    }

    // ─── Botones .btn-primary y .btn-outline: hover + tap ───
    const primaryBtns = document.querySelectorAll(".btn-primary, .btn-outline");
    primaryBtns.forEach(function (btn) {
        btn.addEventListener("mouseenter", function () {
            gsap.to(btn, {
                scale: 1.05,
                y: -3,
                boxShadow: "0 8px 28px rgba(74, 144, 226, .4)",
                duration: 0.35,
                ease: springEase,
                overwrite: true,
                force3D: true
            });
        });
        btn.addEventListener("mouseleave", function () {
            gsap.to(btn, {
                scale: 1,
                y: 0,
                boxShadow: "none",
                duration: 0.3,
                ease: smoothEase,
                overwrite: true,
                force3D: true
            });
        });
        btn.addEventListener("mousedown", function () {
            gsap.to(btn, { scale: 0.97, duration: 0.1, overwrite: true, force3D: true });
        });
        btn.addEventListener("mouseup", function () {
            gsap.to(btn, { scale: 1, duration: 0.2, ease: springEase, overwrite: true, force3D: true });
        });
    });

    // ─── Contacto: form fields — border glow al focus ───
    const formInputs = document.querySelectorAll("#contacto input, #contacto textarea");
    formInputs.forEach(function (input) {
        input.addEventListener("focus", function () {
            gsap.to(input, {
                boxShadow: focusGlow,
                borderColor: blueBright,
                duration: 0.25,
                ease: "power2.out",
                overwrite: true
            });
        });
        input.addEventListener("blur", function () {
            gsap.to(input, {
                boxShadow: "none",
                borderColor: "rgba(90, 122, 154, .25)",
                duration: 0.2,
                overwrite: true
            });
        });
    });

    // ─── Botón WhatsApp (contacto): hover con spring lift ───
    const whatsappBtn = document.querySelector(".btn-whatsapp");
    if (whatsappBtn) {
        whatsappBtn.addEventListener("mouseenter", function () {
            gsap.to(whatsappBtn, {
                y: -4,
                boxShadow: "0 8px 24px rgba(37, 211, 102, .4)",
                duration: 0.35,
                ease: springEase,
                overwrite: true,
                force3D: true
            });
        });
        whatsappBtn.addEventListener("mouseleave", function () {
            gsap.to(whatsappBtn, {
                y: 0,
                boxShadow: "0 8px 24px rgba(37, 211, 102, .35)",
                duration: 0.3,
                ease: smoothEase,
                overwrite: true,
                force3D: true
            });
        });
    }
})();
