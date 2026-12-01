import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
const source = ts.transpileModule(await readFile('src/scripts/scroll-motion.ts','utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
class Element {
  dataset={}; listeners=new Map(); offsetTop=100; offsetParent=null; delay='';
  constructor(group=null,frame=false){this.group=group;this.frame=frame;const values=new Set();this.classList={add:(...v)=>v.forEach(x=>values.add(x)),remove:(...v)=>v.forEach(x=>values.delete(x)),contains:v=>values.has(v)};this.style={setProperty:(_,value)=>{this.delay=value}};}
  closest(selector){return selector==='.reveal-pending' ? this.classList.contains('reveal-pending') ? this : null : this.group;}
  matches(){return this.frame;}
  hasAttribute(name){return name==='data-revealed' && Object.hasOwn(this.dataset,'revealed');}
  addEventListener(name,fn){this.listeners.set(name,fn);}
  removeEventListener(name){this.listeners.delete(name);}
  dispatchEvent(event){this.listeners.get(event.type)?.(event);return true;}
}
function setup(reduce=false,supported=true){
  const group={}, cards=Array.from({length:8},()=>new Element(group)),hero=Array.from({length:5},(_,i)=>new Element(null,i===2));
  let observer; const observed=new Set(),motion={matches:reduce,addEventListener:(_,fn)=>{motion.change=fn}};
  class Observer {constructor(callback,options){this.callback=callback;this.options=options;observer=this;}observe(el){observed.add(el)}unobserve(el){observed.delete(el)}disconnect(){observed.clear()}}
  const document={documentElement:{dataset:{}},querySelectorAll:selector=>selector.startsWith('.hero-eyebrow')?hero:cards,addEventListener(name,fn){this[name]=fn},dispatchEvent(){}};
  runInNewContext(source,{document,matchMedia:()=>motion,window:supported?{IntersectionObserver:Observer}:{},IntersectionObserver:Observer,Event:class{constructor(type){this.type=type}}});
  return {cards,hero,observer,observed,motion,document};
}
const normal=setup();
assert.equal(normal.observer.options.threshold,.15);
assert(normal.cards.every(el=>el.classList.contains('reveal-pending')));
normal.observer.callback([...normal.cards,...normal.hero].map(target=>({target,isIntersecting:true})));
assert.deepEqual(normal.cards.map(el=>el.delay),['0ms','80ms','160ms','240ms','320ms','400ms','0ms','0ms']);
assert.deepEqual(normal.hero.map(el=>el.delay),['0ms','100ms','200ms','300ms','400ms']);
assert.equal(normal.observed.size,0);
const frame=normal.hero[2]; frame.dispatchEvent({type:'animationend',animationName:'reveal-once'});assert(!frame.hasAttribute('data-revealed'));
frame.dispatchEvent({type:'animationend',animationName:'reveal-handles'});assert(frame.hasAttribute('data-revealed'));
normal.cards[0].dispatchEvent({type:'animationend',animationName:'reveal-once'});
assert(!normal.cards[0].classList.contains('reveal-pending'));
const oldDelay=normal.cards[0].delay;normal.observer.callback([{target:normal.cards[0],isIntersecting:true}]);assert.equal(normal.cards[0].delay,oldDelay);
normal.motion.change({matches:true});assert([...normal.cards,...normal.hero].every(el=>el.hasAttribute('data-revealed')));
for(const test of [setup(true),setup(false,false)])assert(test.cards.every(el=>!el.classList.contains('reveal-pending')));
const focus=setup();focus.document.focusin({target:focus.cards[0]});assert(focus.cards[0].hasAttribute('data-revealed'));
const css=await readFile('src/styles/global.css','utf8');
assert(css.includes('600ms cubic-bezier(.2,.7,.2,1)'));
assert(/@keyframes reveal-once \{ from \{ opacity: 0; transform: translateY\(24px\)/.test(css));
assert(/@media \(prefers-reduced-motion: reduce\)[\s\S]*\.reveal-pending/.test(css));
const html=await readFile('dist/index.html','utf8');assert(!/<[^>]+class="[^"]*reveal-pending/.test(html),'HTML gizleme sınıfıyla gönderilmemeli.');
console.log('Başarılı: 0.15 Observer, satır içi 80ms/en fazla 6 gecikme, hero 100ms sırası, çerçeve/tutamak sonlanması, tek sefer, reduced-motion/Observer yedeği ve klavye görünürlüğü.');
