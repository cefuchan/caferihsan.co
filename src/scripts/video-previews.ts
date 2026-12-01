const clips=[...document.querySelectorAll<HTMLVideoElement>('[data-video-preview]')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const visible=new Set<HTMLVideoElement>();
const sync=()=>clips.forEach(clip=>{if(!reduce.matches&&visible.has(clip)){clip.muted=true;void clip.play().catch(()=>{});}else clip.pause();});
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{const clip=entry.target as HTMLVideoElement;if(entry.isIntersecting)visible.add(clip);else visible.delete(clip);});sync();},{threshold:.15});
  clips.forEach(clip=>{observer.observe(clip);clip.addEventListener('loadeddata',()=>clip.classList.add('has-frame'));clip.addEventListener('error',()=>clip.classList.remove('has-frame'));});
  reduce.addEventListener('change',sync);
}
export {};
