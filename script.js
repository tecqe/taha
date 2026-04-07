// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initSidebar();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navOverlay = document.querySelector('.nav-overlay');
    const navClose = document.querySelector('.nav-close');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Open navigation
    hamburger.addEventListener('click', () => {
        navOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close navigation
    navClose.addEventListener('click', closeNav);

    // Close on link click
    navLinks.forEach(link => {
        link.addEventListener('click', closeNav);
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navOverlay.classList.contains('active')) {
            closeNav();
        }
    });

    function closeNav() {
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Sidebar visibility and active section tracking
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const topHeader = document.getElementById('top-header'); // <--- Added this
    const sidebarLinks = document.querySelectorAll('.sidebar-links a');
    const sections = ['intro', 'projects', 'resume', 'contact'];
    const landingHeight = window.innerHeight;

    // Show/hide navigation based on scroll position
    function updateSidebarVisibility() {
        const scrollY = window.scrollY;
        
        // Show navigation after scrolling past 75% of landing page
        if (scrollY > landingHeight * 0.75) {
            if (sidebar) sidebar.classList.add('visible');
            if (topHeader) topHeader.classList.add('visible');
        } else {
            if (sidebar) sidebar.classList.remove('visible');
            if (topHeader) topHeader.classList.remove('visible');
        }
    }

    // Update active section based on scroll position
    function updateActiveSection() {
        const scrollY = window.scrollY + window.innerHeight / 3;
        
        let currentSection = '';
        
        for (const sectionId of sections) {
            const section = document.getElementById(sectionId);
            if (section) {
                const rect = section.getBoundingClientRect();
                const sectionTop = rect.top + window.scrollY;
                const sectionBottom = sectionTop + rect.height;
                
                if (scrollY >= sectionTop && scrollY < sectionBottom) {
                    currentSection = sectionId;
                    break;
                }
            }
        }
        
        // Update active class on sidebar links
        sidebarLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === currentSection) {
                link.classList.add('active');
            }
        });
    }

    // Combine scroll handlers
    function handleScroll() {
        updateSidebarVisibility();
        updateActiveSection();
    }

    // Initial call
    handleScroll();

    // Listen for scroll events
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Smooth scroll for sidebar links
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
