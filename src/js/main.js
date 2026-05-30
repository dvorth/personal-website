/**
 * Main Application Entry
 * Initializes smooth scrolling, navigation, animations, and other interactive elements.
 */

// If using ES modules in a server environment:
// import Navigation from './navigation.js';
// import Animations from './animations.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lenis Smooth Scrolling
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Make lenis accessible globally for navigation anchor clicks
    window.lenis = lenis;

    // Connect GSAP and Lenis
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  // 2. Initialize Navigation (ScrollSpy)
  // Check if Navigation is available on window (if not using modules) or assume it's imported
  if (typeof Navigation !== 'undefined') {
    new Navigation();
  }

  // 3. Initialize Animations
  if (typeof Animations !== 'undefined') {
    new Animations();
  }

  // 4. Portfolio Filtering Logic
  setupPortfolioFiltering();

  // 5. Contact Form Stub
  setupContactForm();
});

function setupPortfolioFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      // Filter cards
      projectCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-cat') === filterValue) {
          card.classList.remove('hidden');
          // Brief animation to show them
          if (window.gsap) {
            gsap.fromTo(card, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 });
          }
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

function setupContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');

  if (form && submitBtn) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic simulation of form submission
      submitBtn.classList.add('loading');

      setTimeout(() => {
        submitBtn.classList.remove('loading');
        // Change text temporarily to show success
        const btnText = submitBtn.querySelector('.btn-text');
        const originalText = btnText.textContent;

        btnText.textContent = 'Message Sent!';
        form.reset();

        setTimeout(() => {
          btnText.textContent = originalText;
        }, 3000);
      }, 1500);
    });
  }
}
