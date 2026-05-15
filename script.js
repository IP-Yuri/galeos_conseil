/* ═══════════════════════════════════════════════════════════
   GALEOS — INTERACTIVE ENGINE (Seamless Premium Edition)
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── Navbar Scroll Effect ───
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);

    // ─── Intersection Observer for Reveal Animations ───
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // ─── Smooth Scroll for Anchors ───
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId.startsWith('#')) return;

            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ─── Hamburger Menu Logic ───
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinksContainer = document.querySelector('.nav-links');

    if (hamburgerBtn && navLinksContainer) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
            document.body.style.overflow = navLinksContainer.classList.contains('active') ? 'hidden' : 'auto';
        });

        // Close menu on link click
        navLinksContainer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', (e) => {
                const isDropdownToggle = link.parentElement.classList.contains('dropdown');
                
                if (window.innerWidth <= 1024 && isDropdownToggle) {
                    e.preventDefault();
                    const dropdownContent = link.nextElementSibling;
                    if (dropdownContent) {
                        dropdownContent.classList.toggle('active');
                    }
                } else {
                    hamburgerBtn.classList.remove('active');
                    navLinksContainer.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        });
    }

    // ─── Contact Form Submission Simulation ───
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'TRANSMISSION...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.5';

            // Simulate API logic
            setTimeout(() => {
                submitBtn.textContent = 'TRANSMIS';
                submitBtn.style.background = 'var(--gold-dim)';

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.background = 'transparent';
                    contactForm.reset();
                }, 3000);
            }, 1500);
        });
    }

});
