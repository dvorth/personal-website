/**
 * Navigation Logic
 * Handles scroll spy, active link state, and smooth scrolling for the taskbar.
 */

class Navigation {
  constructor() {
    this.navLinks = document.querySelectorAll('.nav-link');
    this.sections = document.querySelectorAll('section');
    this.init();
  }

  init() {
    this.setupScrollSpy();
    this.setupSmoothScroll();
  }

  setupScrollSpy() {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          this.updateActiveLink(id);
        }
      });
    }, observerOptions);

    this.sections.forEach(section => {
      observer.observe(section);
    });
  }

  updateActiveLink(id) {
    this.navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === id) {
        link.classList.add('active');
      }
    });
  }

  setupSmoothScroll() {
    // Note: lenis handles the actual smooth scrolling, but this ensures
    // anchors still update the URL without jumping abruptly if Lenis isn't loaded
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        // Only prevent default if it's not a generic "#" link
        if (this.getAttribute('href') !== '#') {
          e.preventDefault();
          const targetId = this.getAttribute('href').substring(1);
          const targetElement = document.getElementById(targetId);
          
          if (targetElement) {
            // Check if Lenis is available globally
            if (window.lenis) {
              window.lenis.scrollTo(targetElement);
            } else {
              targetElement.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Update URL hash without jumping
            history.pushState(null, null, `#${targetId}`);
          }
        }
      });
    });
  }
}

export default Navigation;
