/**
 * Smooth Scrolling and Navigation Effects
 * Provides smooth scrolling for anchor links and dynamic navigation styling
 */

/**
 * Initialize smooth scrolling for navigation links
 */
function initializeSmoothScrolling() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.getElementById(href.slice(1));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Initialize scroll effects for navigation
 */
function initializeScrollEffects() {
    const nav = document.querySelector('.header-nav');
    if (!nav) return;
    const update = () => nav.classList.toggle('header-nav--scrolled', window.scrollY > 100);
    update();
    window.addEventListener('scroll', update, { passive: true });
}

/**
 * Main initialization function
 */
function initializeNavigation() {
    initializeSmoothScrolling();
    initializeScrollEffects();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeNavigation);

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeNavigation,
        initializeSmoothScrolling,
        initializeScrollEffects
    };
}
