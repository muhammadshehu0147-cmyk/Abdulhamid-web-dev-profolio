/**
 * Abdulhamid WebDev Portfolio - Main JavaScript
 * Premium interactive functionality
 */

(function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    const skillFills = document.querySelectorAll('.skill-fill[data-width]');
    const faqItems = document.querySelectorAll('.faq-item');
    const portfolioTabs = document.querySelectorAll('.portfolio-tab');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const contactForm = document.getElementById('contactForm');

    // ============================================
    // Navbar Scroll Behavior
    // ============================================
    let lastScrollY = 0;

    function handleNavbarScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScrollY = scrollY;
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });

    // ============================================
    // Mobile Navigation Toggle
    // ============================================
    navToggle.addEventListener('click', function() {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');

        // Animate hamburger
        const lines = navToggle.querySelectorAll('.hamburger-line');
        if (!isExpanded) {
            lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            lines[1].style.opacity = '0';
            lines[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
        }
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            const lines = navToggle.querySelectorAll('.hamburger-line');
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
        });
    });

    // ============================================
    // Scroll Reveal Animation (Intersection Observer)
    // ============================================
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after revealing to keep animations one-time
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Hero elements - reveal immediately with slight delay
    document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, 200 + i * 150);
    });

    // ============================================
    // Counter Animation
    // ============================================
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'), 10);
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out quad
                    const eased = 1 - (1 - progress) * (1 - progress);
                    const current = Math.round(eased * target);
                    counter.textContent = current;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }

                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(counter => counterObserver.observe(counter));

    // ============================================
    // Skill Bar Animation
    // ============================================
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                const width = fill.getAttribute('data-width');
                fill.style.setProperty('--target-width', width + '%');
                fill.classList.add('animate');
                skillObserver.unobserve(fill);
            }
        });
    }, { threshold: 0.3 });

    skillFills.forEach(fill => skillObserver.observe(fill));

    // ============================================
    // FAQ Accordion
    // ============================================
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            const ariaExpanded = question.getAttribute('aria-expanded') === 'true';

            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
            question.setAttribute('aria-expanded', !ariaExpanded);
        });
    });

    // ============================================
    // Portfolio Filtering
    // ============================================
    portfolioTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            portfolioTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            const filter = tab.getAttribute('data-tab');

            // Filter items
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeInUp 0.5s ease-out forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // ============================================
    // Contact Form Handling
    // ============================================
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = '<span>Sending...</span>';
            submitBtn.disabled = true;

            // Formspree handles the actual submission
            // This just adds UX feedback
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 3000);
        });
    }

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Performance: Lazy loading for images (if any)
    // ============================================
    if ('loading' in HTMLImageElement.prototype) {
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            img.loading = 'lazy';
        });
    }

    // ============================================
    // Active Section Highlighting in Nav
    // ============================================
    const sections = document.querySelectorAll('section[id]');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0
    });

    sections.forEach(section => sectionObserver.observe(section));

    // ============================================
    // Mouse parallax effect on hero orbs (subtle)
    // ============================================
    const heroSection = document.querySelector('.hero');
    const orbs = document.querySelectorAll('.hero-gradient-orb');

    if (heroSection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let ticking = false;

        heroSection.addEventListener('mousemove', function(e) {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const { clientX, clientY } = e;
                    const { innerWidth, innerHeight } = window;
                    const xPos = (clientX / innerWidth - 0.5) * 2;
                    const yPos = (clientY / innerHeight - 0.5) * 2;

                    orbs.forEach((orb, i) => {
                        const intensity = (i + 1) * 10;
                        orb.style.transform = `translate(${xPos * intensity}px, ${yPos * intensity}px)`;
                    });

                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // ============================================
    // Initialize
    // ============================================
    handleNavbarScroll();

    console.log('%c Abdulhamid WebDev Portfolio ', 'background: linear-gradient(135deg, #00a8ff, #0066cc); color: #fff; padding: 8px 16px; border-radius: 8px; font-weight: bold;');
    console.log('%c Built with precision, passion, and purpose. ', 'color: #a0a0a0; font-style: italic;');
})();