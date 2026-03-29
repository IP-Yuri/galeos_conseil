/* ═══════════════════════════════════════════════════════════
   GALEOS CONSEIL — JavaScript
   Vanilla JS: Sticky Nav + Mobile Menu + Smooth Scroll
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── Element References ───
    const navbar    = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');

    // ─── 1. Sticky Navbar Scroll Effect ───
    // Adds a "scrolled" class when user scrolls past 60px,
    // which triggers the blur + solid background in CSS.
    const SCROLL_THRESHOLD = 60;

    const handleScroll = () => {
        if (window.scrollY > SCROLL_THRESHOLD) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Run once on load in case page is already scrolled
    handleScroll();

    // ─── 2. Mobile Hamburger Toggle ───
    hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');

        // Update ARIA state for accessibility
        hamburger.setAttribute('aria-expanded', isOpen);

        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // ─── 3. Close Mobile Menu on Link Click ───
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // ─── 4. Smooth Scroll for Anchor Links ───
    // Offset by navbar height so sections aren't hidden behind it
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return; // skip bare "#" links

            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();

            const navHeight = navbar.offsetHeight;
            const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;

            window.scrollTo({
                top: targetPos,
                behavior: 'smooth'
            });
        });
    });

});
