import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function initLuxuryAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // 1. Lenis Smooth Scroll (lightweight & mobile-friendly)
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.1,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // 2. Antique Gold SVG Divider & Heritage Filigree Stroke-Dashoffset Draw
  const svgGroups = document.querySelectorAll<SVGElement>('[data-svg-draw-group]');
  svgGroups.forEach((group) => {
    const strokes = group.querySelectorAll<SVGGeometryElement>('[data-svg-draw]');
    if (strokes.length === 0) return;

    strokes.forEach((el) => {
      try {
        const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 280;
        el.style.strokeDasharray = `${len}`;
        el.style.strokeDashoffset = `${len}`;
      } catch {
        // Fallback if SVG element has no length
      }
    });

    gsap.to(strokes, {
      strokeDashoffset: 0,
      duration: 1.2,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: group,
        start: 'top 90%',
        once: true,
      },
    });
  });

  // 3. Hero Frame Gentle Expand on Scroll
  const heroExpandEl = document.querySelector<HTMLElement>('[data-hero-expand]');
  if (heroExpandEl) {
    gsap.fromTo(
      heroExpandEl,
      { scale: 0.96 },
      {
        scale: 1.03,
        ease: 'none',
        scrollTrigger: {
          trigger: heroExpandEl,
          start: 'top 75%',
          end: 'bottom 15%',
          scrub: 0.7,
        },
      }
    );
  }

  // 4. Velvet-Box Reveal for Collection & Showcase Cards (Batched for mobile performance)
  const velvetCards = document.querySelectorAll<HTMLElement>('[data-velvet-reveal]');
  if (velvetCards.length > 0) {
    gsap.set(velvetCards, {
      opacity: 0,
      y: 26,
      scale: 0.97,
      clipPath: 'inset(10% 3% 10% 3%)',
    });

    ScrollTrigger.batch(velvetCards, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.85,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,clipPath',
        });
      },
    });
  }

  // 5. Smooth Fade-Up Reveals (.reveal-up)
  const revealEls = document.querySelectorAll<HTMLElement>('.reveal-up');
  if (revealEls.length > 0) {
    gsap.set(revealEls, { opacity: 0, y: 20 });

    ScrollTrigger.batch(revealEls, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
        });
      },
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLuxuryAnimations);
} else {
  initLuxuryAnimations();
}
