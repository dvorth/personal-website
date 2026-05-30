/**
 * Animations Logic
 * Handles GSAP ScrollTrigger reveals and general animations.
 */

class Animations {
  constructor() {
    // Only init if user doesn't prefer reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      this.init();
    }
  }

  init() {
    this.heroSequence();
    this.scrollReveals();
  }

  heroSequence() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Ensure elements are invisible initially
    gsap.set('.hero-badge, .hero-headline, .hero-sub, .hero-ctas, .hero-scroll-hint', { 
      y: 30, 
      autoAlpha: 0 
    });

    tl.to('.hero-badge', { y: 0, autoAlpha: 1, duration: 0.8, delay: 0.2 })
      .to('.hero-headline', { y: 0, autoAlpha: 1, duration: 1 }, "-=0.6")
      .to('.hero-sub', { y: 0, autoAlpha: 1, duration: 0.8 }, "-=0.6")
      .to('.hero-ctas', { y: 0, autoAlpha: 1, duration: 0.8 }, "-=0.6")
      .to('.hero-scroll-hint', { y: 0, autoAlpha: 1, duration: 0.8 }, "-=0.4");
  }

  scrollReveals() {
    // Setup general reveal-up elements
    const revealElements = document.querySelectorAll('.reveal-up');
    
    revealElements.forEach((el) => {
      // Don't setup scroll trigger for hero elements as they have their own sequence
      if (!el.closest('#hero')) {
        gsap.to(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: 'power3.out'
        });
      }
    });

    // Timeline specific animation (line drawing)
    const timelineLine = document.getElementById('timeline-line');
    if (timelineLine) {
      gsap.fromTo(timelineLine, 
        { scaleY: 0 },
        {
          scrollTrigger: {
            trigger: '.timeline-wrap',
            start: 'top 70%',
            end: 'bottom 50%',
            scrub: 1,
          },
          scaleY: 1,
          ease: 'none'
        }
      );
    }
  }
}

export default Animations;
