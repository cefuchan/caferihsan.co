const motion = matchMedia('(prefers-reduced-motion: reduce)');
const hero = [...document.querySelectorAll<HTMLElement>('.hero-eyebrow,.hero-first-line,.hero-copy h1>.sel,.hero-description,.hero-actions')];
const nodes = [...document.querySelectorAll<HTMLElement>('main h2:not(.sr-only),.project-card,.discipline-panel,.numbers-grid>div,.family-card,.process-card'), ...hero];
if (!motion.matches && 'IntersectionObserver' in window) {
  const groupSelector = '.project-grid,.discipline-grid,.numbers-grid,.family-grid,.process-grid';
  const top = (el: HTMLElement) => { let y = 0; for (let p: HTMLElement | null = el; p; p = p.offsetParent as HTMLElement | null) y += p.offsetTop; return y; };
  const finish = (el: HTMLElement) => {
    el.classList.remove('reveal-pending', 'reveal-run');
    el.dataset.revealed = '';
    el.dispatchEvent(new Event('reveal:done'));
  };
  const observer = new IntersectionObserver(entries => {
    const plans = entries.filter(entry => entry.isIntersecting).map(entry => {
      const el = entry.target as HTMLElement;
      const h = hero.indexOf(el), group = el.closest(groupSelector);
      const index = group ? nodes.filter(other => other.closest(groupSelector) === group && top(other) === top(el)).indexOf(el) : 0;
      return { el, delay: h < 0 ? index < 6 ? index * 80 : 0 : h * 100 };
    });
    plans.forEach(({ el, delay }) => show(el, delay));
  }, { threshold: .15 });
  function show(el: HTMLElement, delay: number) {
    observer.unobserve(el);
    if (el.classList.contains('reveal-run') || el.hasAttribute('data-revealed')) return;
    el.style.setProperty('--reveal-delay', `${delay}ms`);
    el.classList.add('reveal-run');
    const end = (event: AnimationEvent) => {
      if (event.animationName !== (el.classList.contains('word-heading') ? 'frame-handles' : el.classList.contains('process-card') ? 'process-in' : el.matches('.hero-copy h1>.sel') ? 'reveal-handles' : 'reveal-once')) return;
      el.removeEventListener('animationend', end);
      finish(el);
    };
    el.addEventListener('animationend', end);
  }
  try {
    nodes.forEach(el => { el.dataset.reveal = ''; el.classList.add('reveal-pending'); observer.observe(el); });
    motion.addEventListener('change', () => { observer.disconnect(); nodes.forEach(finish); }, { once: true });
    document.addEventListener('focusin', event => {
      const el = (event.target as HTMLElement).closest<HTMLElement>('.reveal-pending');
      if (el) { observer.unobserve(el); finish(el); }
    });
  } catch { observer.disconnect(); nodes.forEach(finish); }
}
document.documentElement.dataset.motionReady = '';
document.dispatchEvent(new Event('motion:ready'));
