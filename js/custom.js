// Get current year for footer - optimized
function getYear() {
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector("#displayYear");
    if (yearElement) {
        yearElement.textContent = currentYear;
    }
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', getYear);
} else {
    getYear();
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'auto',
                    block: 'start'
                });
            }
        }
    });
});

// Hero Carousel initialization
$(document).ready(function() {
    $('#heroCarousel').carousel({
        interval: 5000,
        pause: 'hover',
        wrap: true,
        keyboard: true
    });
    
    // Prevent scroll jump when clicking carousel controls
    $('.carousel-control-prev, .carousel-control-next').on('click', function(e) {
        e.preventDefault();
        var target = $(this).attr('data-slide');
        $('#heroCarousel').carousel(target);
    });
});


// Language dropdown toggle
document.addEventListener('DOMContentLoaded', function() {
    const langDropdown = document.querySelector('.language-dropdown');
    const langButton = document.getElementById('langDropdown');
    
    if (langButton) {
        langButton.addEventListener('click', function(e) {
            e.stopPropagation();
            langDropdown.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            langDropdown.classList.remove('active');
        });
    }

    // Professional Mobile Menu Functionality
    const mobileMenuToggle = document.querySelector('.navbar-toggler');
    const mobileMenu = document.querySelector('.navbar-collapse');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const body = document.body;

    if (mobileMenuToggle && mobileMenu) {
        // Create overlay if it doesn't exist
        if (!mobileMenuOverlay) {
            const overlay = document.createElement('div');
            overlay.className = 'mobile-menu-overlay';
            document.body.appendChild(overlay);
        }

        const overlay = document.querySelector('.mobile-menu-overlay');

        // Toggle mobile menu
        function toggleMobileMenu() {
            const isOpen = mobileMenu.classList.contains('show');

            if (isOpen) {
                // Close menu
                mobileMenu.classList.remove('show');
                mobileMenuToggle.classList.remove('active');
                overlay.classList.remove('show');
                body.style.overflow = '';
            } else {
                // Open menu
                mobileMenu.classList.add('show');
                mobileMenuToggle.classList.add('active');
                overlay.classList.add('show');
                body.style.overflow = 'hidden';
            }
        }

        // Menu toggle button click
        mobileMenuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMobileMenu();
        });

        // Close menu when clicking overlay
        if (overlay) {
            overlay.addEventListener('click', toggleMobileMenu);
        }

        // Close menu when clicking menu links
        mobileMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                setTimeout(toggleMobileMenu, 300); // Delay to show navigation effect
            });
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('show')) {
                toggleMobileMenu();
            }
        });

        // Prevent body scroll when menu is open
        mobileMenu.addEventListener('touchmove', function(e) {
            if (mobileMenu.classList.contains('show')) {
                e.preventDefault();
            }
        });
    }

    // Enhanced Touch Interactions for Mobile
    if ('ontouchstart' in window) {
        // Add touch feedback to interactive elements
        document.querySelectorAll('a, button, .service_section .box, .client-card').forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });

            element.addEventListener('touchend', function() {
                this.style.transform = '';
            });
        });
    }
    
    // Scroll-triggered animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Professional Loading States
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function() {
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
            }
        });
    });
});

// Add active class to navigation on scroll (both desktop and mobile)
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const desktopNavLinks = document.querySelectorAll('.main-nav a');
    const mobileNavLinks = document.querySelectorAll('.navbar-collapse .nav-link');
    
    const scrollPosition = window.scrollY + 150; // Offset for header height
    
    let current = 'index'; // Default to home/index
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        // Check if scroll position is within this section
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = sectionId;
        }
    });

    // Update desktop navigation
    desktopNavLinks.forEach(link => {
        link.parentElement.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === '#' + current || (href === '#index' && current === 'index')) {
            link.parentElement.classList.add('active');
        }
    });

    // Update mobile navigation
    mobileNavLinks.forEach(link => {
        link.parentElement.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === '#' + current || (href === '#index' && current === 'index')) {
            link.parentElement.classList.add('active');
        }
    });
});

// Performance monitoring
function measurePerformance() {
    if ('performance' in window && 'getEntriesByType' in performance) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = performance.getEntriesByType('navigation')[0];
                if (perfData) {
                    console.log('Page Load Performance:', {
                        'DNS Lookup': Math.round(perfData.domainLookupEnd - perfData.domainLookupStart),
                        'TCP Connection': Math.round(perfData.connectEnd - perfData.connectStart),
                        'Server Response': Math.round(perfData.responseEnd - perfData.requestStart),
                        'DOM Processing': Math.round(perfData.domContentLoadedEventEnd - perfData.responseEnd),
                        'Total Load Time': Math.round(perfData.loadEventEnd - perfData.navigationStart)
                    });
                }
            }, 0);
        });
    }
}

// Initialize performance monitoring
measurePerformance();