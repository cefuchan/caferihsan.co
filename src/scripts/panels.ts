import { initPanelMotion } from './panel-motion';
const panels = [...document.querySelectorAll<HTMLElement>('[data-panel-animate]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
// Coordinate the single phosphor accent even on an unusually tall viewport.
const managedVideos = [...document.querySelectorAll<HTMLElement>('[data-home-highlights] .video-managed')];
if (managedVideos.length && 'IntersectionObserver' in window) {
  const visibility = new Map<Element, number>();
  const highlights = new IntersectionObserver(entries => {
    entries.forEach(entry => visibility.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0));
    const active = managedVideos.reduce((best, panel) => (visibility.get(panel) ?? 0) > (visibility.get(best) ?? 0) ? panel : best);
    managedVideos.forEach(panel => panel.classList.toggle('has-highlight', panel === active));
  }, { threshold: [0, .25, .5, .75, 1] });
  managedVideos.forEach(panel => highlights.observe(panel));
}
const start = () => initPanelMotion(panels, reducedMotion, 'IntersectionObserver' in window ? IntersectionObserver : undefined);
if (document.documentElement.dataset.motionReady !== undefined) start();
else document.addEventListener('motion:ready', start, { once: true });
