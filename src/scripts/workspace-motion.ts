export {};
// Headings retain their accessible name; whitespace and deliberate line breaks survive.
const headings = [...document.querySelectorAll<HTMLElement>('main h2:not(.sr-only)')];
const headingNames = headings.map(heading => heading.innerText.replace(/\s+/g, ' ').trim());
for (const [headingIndex, heading] of headings.entries()) {
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const text: Text[] = []; let node;
  while ((node = walker.nextNode())) if (node.textContent?.trim()) text.push(node as Text);
  const words: HTMLElement[] = [];
  heading.setAttribute('aria-label', headingNames[headingIndex]);
  for (const leaf of text) {
    const fragment = document.createDocumentFragment();
    for (const part of leaf.data.split(/(\s+)/)) {
      if (!part.trim()) { fragment.append(document.createTextNode(part)); continue; }
      const shell = document.createElement('span'); shell.className = 'word-shell'; shell.setAttribute('aria-hidden', 'true');
      shell.innerHTML = '<span class="word-mask"><span class="word-ink"></span></span>';
      shell.querySelector('.word-ink')!.textContent = part;
      shell.style.setProperty('--word-delay', `${words.length * 60}ms`);
      words.push(shell); fragment.append(shell);
    }
    leaf.replaceWith(fragment);
  }
  const last = words.at(-1);
  if (last) {
    last.innerHTML += '<span class="word-frame"><span class="frame-edge"></span><span class="frame-edge"></span><span class="frame-edge"></span><span class="frame-edge"></span><span class="selection-corners"><span></span></span></span>';
    heading.style.setProperty('--word-last', `${(words.length - 1) * 60}ms`);
    heading.classList.add('word-heading');
  }
}

const preference = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width: 1024px)');
const section = document.querySelector<HTMLElement>('.discipline-workspace');
const stage = section?.querySelector<HTMLElement>('.discipline-grid');
const items = [...(section?.querySelectorAll<HTMLElement>('.discipline-item') ?? [])];
const frame = section?.querySelector<HTMLElement>('.workspace-selector');
const controls = section?.querySelector<HTMLElement>('.workspace-controls');
const buttons = [...(controls?.querySelectorAll<HTMLButtonElement>('button') ?? [])];
const travel = () => Math.max(1, section!.offsetHeight - section!.querySelector<HTMLElement>('.workspace-sticky')!.offsetHeight);
const mini = [...document.querySelectorAll<HTMLElement>('.hero-mini')];
const collage = document.querySelector<HTMLElement>('.hero-collage');
let active = -1, enabled = false, queued = false, pointerX = 0, pointerY = 0;
let flip: Animation | undefined;
const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
function locate(animate = false) {
  if (!frame || !stage || active < 0) return;
  const previous = frame.getBoundingClientRect(), box = stage.getBoundingClientRect();
  const item = items[active], panel = item.querySelector<HTMLElement>('.panel')!;
  flip?.cancel();
  const x = item.offsetLeft, y = item.offsetTop;
  frame.style.left = `${x}px`; frame.style.top = `${y}px`;
  frame.style.width = `${panel.offsetWidth}px`; frame.style.height = `${panel.offsetHeight}px`;
  if (animate && previous.width) flip = frame.animate([
    { transform: `translate(${previous.left - box.left - x}px,${previous.top - box.top - y}px) scale(${previous.width / panel.offsetWidth},${previous.height / panel.offsetHeight})` },
    { transform: 'none' },
  ], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' });
}
function select(index: number) {
  if (index === active) return;
  active = index;
  items.forEach((item, i) => {
    item.classList.toggle('workspace-current', i === index);
    item.inert = enabled && i !== index;
    if (enabled && i !== index) item.setAttribute('aria-hidden', 'true'); else item.removeAttribute('aria-hidden');
    item.style.zIndex = i === index ? '10' : String(6 - Math.abs(i - index));
    buttons[i]?.setAttribute('aria-pressed', String(i === index));
  });
  section!.querySelector('[data-active-name]')!.textContent = items[index].dataset.workspaceName!;
  section!.querySelector('[data-active-description]')!.textContent = items[index].dataset.workspaceDescription!;
  const deliveries = items[index].dataset.workspaceDeliveries!.split('|');
  section!.querySelectorAll('[data-active-deliveries] li').forEach((li,i)=>{ li.textContent=deliveries[i]; });
  locate(true);
  items[index].dispatchEvent(new Event('workspace:active'));
}
function update() {
  queued = false;
  if (preference.matches) return;
  if (enabled && section) {
    const progress = clamp((104 - section.getBoundingClientRect().top) / travel(), 0, 1);
    select(Math.min(items.length - 1, Math.floor(progress * items.length)));
  }
  if (collage) {
    const box = collage.getBoundingClientRect();
    if (box.bottom > 0 && box.top < innerHeight) mini.forEach((el, i) => {
      let x = pointerX * 12, y = pointerY * 7 + clamp(-scrollY * .025, -8, 8);
      const length = Math.hypot(x, y); if (length > 12) { x *= 12 / length; y *= 12 / length; }
      const factor = [.4, .7, 1][i] ?? 1;
      el.style.transform = `translate3d(${x * factor}px,${y * factor}px,0)`;
    });
  }
}
function schedule() { if (!queued && !preference.matches) { queued = true; requestAnimationFrame(update); } }
function mode() {
  enabled = desktop.matches && !preference.matches && !!section;
  section?.classList.toggle('workspace-on', enabled);
  if (controls) controls.hidden = !enabled;
  if (frame) frame.hidden = !enabled;
  if (!enabled) {
    flip?.cancel(); active = -1;
    items.forEach(item => { item.inert = false; item.removeAttribute('aria-hidden'); item.classList.remove('workspace-current'); item.style.removeProperty('z-index'); item.dispatchEvent(new Event('workspace:active')); });
  }
  if (preference.matches) mini.forEach(el => el.style.removeProperty('transform'));
  schedule();
}
buttons.forEach((button, i) => button.addEventListener('click', () => {
  if (!enabled || !section) return;
  scrollTo({ top: scrollY + section.getBoundingClientRect().top - 104 + (i + .35) / items.length * travel(), behavior: 'instant' });
  select(i);
}));
addEventListener('scroll', schedule, { passive: true });
addEventListener('pointermove', event => { pointerX = clamp(event.clientX / innerWidth * 2 - 1, -1, 1); pointerY = clamp(event.clientY / innerHeight * 2 - 1, -1, 1); schedule(); }, { passive: true });
addEventListener('resize', () => { if (enabled) locate(); schedule(); }, { passive: true });
desktop.addEventListener('change', mode); preference.addEventListener('change', mode);
mode();

if ('IntersectionObserver' in window && !preference.matches) {
  const targets = new Map<HTMLElement, { value: string; raf: number }>();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      const el = entry.target as HTMLElement, state = targets.get(el)!;
      observer.unobserve(el);
      el.dataset.countState = 'running'; el.textContent = '0';
      const started = performance.now(), end = Number(state.value);
      const tick = (now: number) => {
        const t = clamp((now - started) / 900, 0, 1);
        el.textContent = String(Math.round(end * (1 - (1 - t) ** 3)));
        if (t < 1 && !preference.matches) state.raf = requestAnimationFrame(tick);
        else { el.textContent = state.value; el.dataset.countState = 'complete'; }
      };
      state.raf = requestAnimationFrame(tick);
    }
  }, { threshold: .15 });
  document.querySelectorAll<HTMLElement>('.numbers-grid [data-count-target]').forEach(el => {
    const value = el.textContent!.trim(); el.setAttribute('aria-label', value);
    el.dataset.countState = 'waiting'; targets.set(el, { value, raf: 0 }); observer.observe(el);
  });
  preference.addEventListener('change', () => { observer.disconnect(); targets.forEach((state, el) => { cancelAnimationFrame(state.raf); el.textContent = state.value; el.dataset.countState = 'complete'; }); }, { once: true });
}
