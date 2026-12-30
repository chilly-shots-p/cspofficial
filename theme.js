(()=>{const root=document.documentElement;let theme='light';try{if(localStorage.getItem('csp-theme')==='dark')theme='dark'}catch(e){}root.dataset.theme=theme;document.addEventListener('DOMContentLoaded',()=>{const b=document.querySelector('.theme-toggle');if(!b)return;function update(){const dark=root.dataset.theme==='dark';b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');b.children[0].textContent=dark?'☀':'☾';b.children[1].textContent=dark?'Light mode':'Dark mode'}update();b.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('csp-theme',root.dataset.theme)}catch(e){}update()})})})();

/* Register CSP's personalised offline page from the shared website script. */
(function () {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  const current = document.currentScript;
  if (!current || !current.src) return;
  const worker = new URL('sw.js', current.src);
  const register = () => navigator.serviceWorker.register(worker.href).catch(error => {
    console.warn('CSP offline page could not be enabled:', error);
  });
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, {once: true});
})();

/* CSP New Year celebration: homepage only, 29 December 2026 – 7 January 2027 (SAST). */
(function () {
  if (!['/', '/index.html'].includes(location.pathname)) return;
  const start = Date.parse('2026-12-29T00:00:00+02:00');
  const end = Date.parse('2027-01-08T00:00:00+02:00');
  if (Date.now() < start || Date.now() >= end) return;

  function celebrate() {
    const brand = document.querySelector('header nav .brand');
    if (!brand || !brand.querySelector('img') || brand.querySelector('.csp-newyear')) return;
    const styles = document.createElement('style');
    styles.textContent = `
      .csp-newyear-anchor{position:relative;isolation:isolate}
      .csp-newyear{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:visible;}
      .csp-newyear-burst{position:absolute;top:var(--y);left:var(--x);width:1px;height:1px;pointer-events:none}
      .csp-newyear-burst::before{content:"";position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:var(--color);opacity:0;animation:csp-newyear-flash .45s ease-out var(--delay) both}
      .csp-newyear-spark{position:absolute;left:0;top:0;width:3px;height:8px;background:var(--color);border-radius:4px;box-shadow:0 0 5px var(--color);opacity:0;transform:rotate(var(--angle)) translateY(0);animation:csp-newyear-spark .8s cubic-bezier(.12,.65,.38,1) var(--delay) both}
      @keyframes csp-newyear-spark{0%{opacity:0;transform:rotate(var(--angle)) translateY(0) scale(.2)}14%{opacity:1}70%{opacity:1;transform:rotate(var(--angle)) translateY(calc(0px - var(--radius))) scale(.85)}100%{opacity:0;transform:rotate(var(--angle)) translateY(calc(-7px - var(--radius))) scale(.15)}}
      @keyframes csp-newyear-flash{0%{opacity:0;transform:scale(.2)}25%{opacity:1;transform:scale(1.5)}100%{opacity:0;transform:scale(4)}}
      .csp-newyear-year{position:absolute;bottom:-5px;right:-3px;display:flex;align-items:center;gap:1px;padding:3px 7px;background:#123d30;color:#ffdf91;border:1px solid #eac064;border-radius:8px;font:900 17px/1.1 system-ui,sans-serif;letter-spacing:.035em;text-shadow:0 1px 2px #0006;box-shadow:0 2px 5px #0003;opacity:0;animation:csp-newyear-reveal .35s ease-out 2.64s both}
      .csp-newyear-year span{display:inline-block;opacity:0;animation:csp-newyear-digit .24s ease-out both;animation-delay:calc(2.77s + var(--i)*.16s)}
      @keyframes csp-newyear-reveal{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}}
      @keyframes csp-newyear-digit{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
      @media(prefers-reduced-motion:reduce){.csp-newyear-burst{display:none}.csp-newyear-year,.csp-newyear-year span{animation:none;opacity:1;transform:none}}
    `;
    document.head.append(styles);
    brand.classList.add('csp-newyear-anchor');
    const layer = document.createElement('span');
    layer.className = 'csp-newyear';
    layer.setAttribute('aria-hidden', 'true');
    const bursts = [
      {x:'24%',y:'27%',delay:'.20s',colors:['#f6bd50','#ee7e2e','#c98616']},
      {x:'76%',y:'24%',delay:'1.00s',colors:['#0cae86','#64d6b2','#e3b94f']},
      {x:'59%',y:'69%',delay:'1.80s',colors:['#ef8e38','#ffd46d','#d44747']}
    ];
    for (const config of bursts) {
      const burst = document.createElement('span');
      burst.className = 'csp-newyear-burst';
      for (const [name,value] of Object.entries({'--x':config.x,'--y':config.y,'--delay':config.delay,'--color':config.colors[0]})) burst.style.setProperty(name,value);
      for (let i=0; i<14; i++) {
        const spark = document.createElement('i');
        spark.className = 'csp-newyear-spark';
        spark.style.setProperty('--angle', (360*i/14)+'deg');
        spark.style.setProperty('--radius', (i%2===0?28:19)+'px');
        spark.style.setProperty('--color', config.colors[i%config.colors.length]);
        burst.append(spark);
      }
      layer.append(burst);
    }
    const year = document.createElement('span');
    year.className = 'csp-newyear-year';
    [...'2027'].forEach((digit,i) => {
      const part = document.createElement('span');
      part.textContent = digit;
      part.style.setProperty('--i', i);
      year.append(part);
    });
    layer.append(year);
    brand.append(layer);
    // Clean up the finished firework particles; the year remains beside the logo.
    setTimeout(() => layer.querySelectorAll('.csp-newyear-burst').forEach(burst => burst.remove()), 3000);
    setTimeout(() => { layer.remove(); brand.classList.remove('csp-newyear-anchor'); styles.remove(); }, Math.max(0,end-Date.now()));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', celebrate, {once:true});
  else celebrate();
})();
