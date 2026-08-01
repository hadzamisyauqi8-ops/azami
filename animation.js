document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    AOS.init({
      duration: 800,
      once: true,
      offset: 70,
      easing: 'ease-out-cubic'
    });

    gsap.registerPlugin(ScrollTrigger);

    const hero = document.querySelector('.hero');
    const heroCopy = document.querySelector('.hero-copy');
    const heroCard = document.querySelector('.hero-card');

    if (hero) {
      const heroOverlay = document.createElement('div');
      heroOverlay.className = 'hero-tech-layer';
      hero.appendChild(heroOverlay);

      const symbols = ['01', '10', '◦', '◌', '∿', '⟡', '⧉', '◼'];
      Array.from({ length: 16 }, (_, index) => {
        const symbol = document.createElement('span');
        symbol.className = 'tech-symbol';
        symbol.textContent = symbols[index % symbols.length];
        symbol.style.left = `${8 + (index % 4) * 22}%`;
        symbol.style.top = `${12 + Math.floor(index / 4) * 20}%`;
        symbol.style.animationDelay = `${index * 0.12}s`;
        heroOverlay.appendChild(symbol);
      });
    }

    if (heroCopy) {
      gsap.fromTo(
        heroCopy.querySelector('.hero-brand-card'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.1, ease: 'power3.out' }
      );
      gsap.fromTo(
        heroCopy.querySelector('.eyebrow'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: 'power3.out' }
      );
      gsap.fromTo(
        heroCopy.querySelector('h1'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, delay: 0.3, ease: 'power3.out' }
      );
      gsap.fromTo(
        heroCopy.querySelector('.hero-text'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, delay: 0.4, ease: 'power3.out' }
      );
      gsap.fromTo(
        heroCopy.querySelector('.hero-actions'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.5, ease: 'power3.out' }
      );
      gsap.fromTo(
        heroCopy.querySelector('.hero-profile-strip'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, delay: 0.6, ease: 'power3.out' }
      );
    }

    if (heroCard) {
      gsap.fromTo(
        heroCard,
        { y: 30, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 1, delay: 0.25, ease: 'power3.out' }
      );
    }

    gsap.utils.toArray('.reveal').forEach((item) => {
      gsap.fromTo(
        item,
        { y: 40, opacity: 0, scale: 0.98, filter: 'blur(8px)' },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 88%'
          }
        }
      );
    });

    const animatedCards = gsap.utils.toArray('.service-card, .why-card, .price-card, .portfolio-card, .blog-card, .process-step, .testimonial-card, .vision-card');
    animatedCards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 28, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          delay: index * 0.04,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%'
          }
        }
      );
    });

    const interactiveCards = document.querySelectorAll('.service-card, .why-card, .price-card, .portfolio-card, .blog-card, .testimonial-card, .process-step, .contact-card, .hero-card, .vision-card');
    interactiveCards.forEach((card) => {
      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
        card.style.setProperty('--tilt-x', `${-y}deg`);
        card.style.setProperty('--tilt-y', `${x}deg`);
        card.classList.add('is-tilted');
      });

      card.addEventListener('mouseleave', () => {
        card.classList.remove('is-tilted');
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    });

    const heroWrap = document.querySelector('.hero-visual');
    if (heroWrap) {
      heroWrap.addEventListener('mousemove', (event) => {
        const rect = heroWrap.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
        gsap.to(heroWrap, {
          rotateY: x,
          rotateX: -y,
          transformPerspective: 1000,
          duration: 0.45,
          ease: 'power2.out'
        });
      });

      heroWrap.addEventListener('mouseleave', () => {
        gsap.to(heroWrap, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power2.out' });
      });
    }
  }
});
