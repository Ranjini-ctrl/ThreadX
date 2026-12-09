(() => {
  const videos = [...document.querySelectorAll('.hero-video__media, .brand-film video')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.querySelector('.scroll-progress span');
  const backToTop = document.querySelector('.back-to-top');
  let scrollFrame = 0;

  const updateScrollUI = () => {
    scrollFrame = 0;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
    backToTop?.classList.toggle('is-visible', window.scrollY > window.innerHeight * .65);
  };
  const onScroll = () => {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollUI);
  };
  window.addEventListener('scroll', onScroll, {passive: true});
  window.addEventListener('resize', onScroll, {passive: true});
  updateScrollUI();
  window.addEventListener('pagehide', () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
  }, {once: true});

  // The hero starts immediately; the brand film loads and plays only near view.
  videos.forEach(video => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
  });
  const heroVideo = document.querySelector('.hero-video__media');
  heroVideo?.play().catch(() => {});

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({target, isIntersecting}) => {
        if (target.classList.contains('hero-video__media')) return;
        if (isIntersecting) target.play().catch(() => {});
        else target.pause();
      });
    }, {threshold: 0.15});
    videos.filter(video => !video.classList.contains('hero-video__media')).forEach(video => observer.observe(video));
    window.addEventListener('pagehide', () => observer.disconnect(), {once: true});
  } else {
    videos.filter(video => !video.classList.contains('hero-video__media')).forEach(video => video.play().catch(() => {}));
  }

  if (!window.gsap || !window.ScrollTrigger || reducedMotion) return;
  gsap.registerPlugin(ScrollTrigger);

  const context = gsap.context(() => {
    gsap.from('.hero-video__copy > *', {
      y: 22, opacity: 0, duration: .9, stagger: .12, ease: 'power2.out', delay: .15
    });

    gsap.utils.toArray('.media-frame').forEach(frame => {
      gsap.fromTo(frame, {y: 28, opacity: .45}, {
        y: 0, opacity: 1, duration: .85, ease: 'power2.out',
        scrollTrigger: {trigger: frame, start: 'top 82%', once: true}
      });
    });

    gsap.utils.toArray('.manifesto h2,.values-intro,.value-row,.quality h2,.quality-copy,.closing h2,.closing>p,.cta-button').forEach(el => {
      gsap.from(el, {
        y: 24, opacity: 0, duration: .75, ease: 'power2.out',
        scrollTrigger: {trigger: el, start: 'top 86%', once: true}
      });
    });
  });

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', refresh, {once: true});
  videos.forEach(video => video.addEventListener('loadedmetadata', refresh, {once: true}));
  window.addEventListener('resize', refresh, {passive: true});
  window.addEventListener('pagehide', () => {
    context.revert();
    window.removeEventListener('resize', refresh);
  }, {once: true});
})();
