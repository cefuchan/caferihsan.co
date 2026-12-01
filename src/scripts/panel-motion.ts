/** A panel completes once per page load, even when motion preferences change. */
export function initPanelMotion(panels: HTMLElement[], motion: MediaQueryList, Observer: typeof IntersectionObserver | undefined) {
  if (!panels.length) return;
  const complete = (panel: HTMLElement) => { panel.dataset.panelState = 'complete'; };
  if (motion.matches || !Observer) {
    panels.forEach(complete);
    return;
  }
  panels.forEach(panel => { panel.dataset.panelState = 'pending'; });
  const observer = new Observer(entries => {
    for (const entry of entries) {
      const panel = entry.target as HTMLElement;
      if (!entry.isIntersecting || panel.dataset.panelState !== 'pending') continue;
      observer.unobserve(panel);
      panel.dataset.panelState = 'playing';
      // Reading animations flushes the newly applied CSS state. Cancellation
      // (including reduced motion) also settles these promises.
      void Promise.allSettled(panel.getAnimations({ subtree: true }).map(animation => animation.finished)).then(() => complete(panel));
    }
  }, { threshold: .25 });
  panels.forEach(panel => observer.observe(panel));
  motion.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    panels.forEach(complete);
  }, { once: true });
}
