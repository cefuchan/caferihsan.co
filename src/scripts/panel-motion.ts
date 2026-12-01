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
      const play = () => {
        if (panel.dataset.panelState !== 'pending') return;
        panel.dataset.panelState = 'playing';
        // Flush once after the outer reveal; cancellation settles this too.
        void Promise.allSettled(panel.getAnimations({ subtree: true }).map(animation => animation.finished)).then(() => complete(panel));
      };
      const begin = () => {
        const reveal = panel.closest('[data-reveal]');
        if (reveal && !reveal.hasAttribute('data-revealed')) reveal.addEventListener('reveal:done', play, { once: true });
        else play();
      };
      const item = panel.closest('.discipline-item');
      if (item?.closest('.workspace-on') && !item.classList.contains('workspace-current')) item.addEventListener('workspace:active', begin, { once: true });
      else begin();
    }
  }, { threshold: .15 });
  panels.forEach(panel => observer.observe(panel));
  motion.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    panels.forEach(complete);
  }, { once: true });
}
