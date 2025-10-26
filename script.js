document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    function onScroll() {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Check if section is in viewport (with a 60% margin)
            // This threshold helps select the section that is most 'in view'
            if (pageYOffset >= (sectionTop - sectionHeight * 0.6)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Set the 'Home' link as active by default on page load
    const homeLink = document.querySelector('a[href="#home"]');
    if (homeLink) {
        homeLink.classList.add('active');
    }

    // Listen for scroll events to update the active link
    window.addEventListener('scroll', onScroll);
    
        // Mobile nav toggle
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');

        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                // Toggle visibility (hidden class) on small screens
                if (navMenu.classList.contains('hidden')) {
                    navMenu.classList.remove('hidden');
                    navToggle.setAttribute('aria-expanded', 'true');
                } else {
                    navMenu.classList.add('hidden');
                    navToggle.setAttribute('aria-expanded', 'false');
                }
            });

            // Close mobile menu when a navigation link is clicked (small screens)
            const mobileLinks = navMenu.querySelectorAll('a');
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    if (window.innerWidth < 768) {
                        navMenu.classList.add('hidden');
                        navToggle.setAttribute('aria-expanded', 'false');
                    }
                });
            });
        }
});
