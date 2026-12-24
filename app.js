(() => {
  const money = n => '$' + n.toFixed(2);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('wag-saved') || '[]'); if (!Array.isArray(saved)) saved = []; } catch {}
  const card = (p, i) => `<article class="product-card"><a class="product-visual ${p.color}" href="product.html?item=${p.id}" aria-label="Explore West Paw ${p.name}"><span class="product-label">${p.label}</span><span class="placeholder-outline" aria-hidden="true"></span><span class="image-placeholder-text">PHOTO COMING SOON</span><span class="product-arrow" aria-hidden="true">↗</span></a><button class="save ${saved.includes(p.id)?'saved':''}" data-save="${p.id}" aria-label="Save ${p.name}" aria-pressed="${saved.includes(p.id)}">${saved.includes(p.id)?'♥':'♡'}</button><div class="brand">WEST PAW / ${String(i+1).padStart(2,'0')}</div><a href="product.html?item=${p.id}"><div class="product-meta"><h3>${p.name}</h3><span class="price"><small>from</small> ${money(p.price)}</span></div><p class="product-line">${p.line}</p></a></article>`;
  const grid = document.getElementById('products');
  if(grid) {
    const render = filter => { const list = toys.filter(p => filter === 'all' || p.category.includes(filter)); grid.innerHTML = list.map(p=>card(p,toys.indexOf(p))).join(''); document.getElementById('result-count').textContent = `${list.length} ${list.length===1?'toy':'toys'} to explore`; };
    render('all');
    document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});render(button.dataset.filter);}));
  }
  const detail = document.getElementById('product-detail');
  if(detail) {
    const itemId = new URLSearchParams(location.search).get('item');
    const p = toys.find(t=>t.id===itemId);
    if(!p){document.getElementById('crumb').textContent='Not found';detail.innerHTML='<div class="error-state"><h1>This toy wandered off.</h1><p>Let’s head back to the toy box.</p><a class="button orange" href="index.html#shop">Explore all toys ↗</a></div>';document.querySelector('.related').hidden=true;}
    else {
      document.title=`West Paw ${p.name} | Wag & Wonder`;
      document.getElementById('crumb').textContent=p.name;
      detail.innerHTML=`<div class="detail-layout"><div><div class="detail-visual ${p.color}" role="img" aria-label="Blank image space for West Paw ${p.name}"><span class="product-label">${p.label}</span><span class="placeholder-outline" aria-hidden="true"></span><span class="image-placeholder-text">PHOTO COMING SOON</span></div><section class="under-image"><h2>A little about ${p.name}.</h2><p>${p.description}</p></section></div><div class="detail-info"><div class="eyebrow">WEST PAW / THE TOY BOX</div><h1>${p.name}<span style="color:var(--orange)">.</span></h1><p class="detail-line">${p.line}</p><div class="detail-price"><span>from</span> ${money(p.price)} <span>USD</span></div><p class="price-note">${p.priceNote}</p><a class="button orange" href="${p.url}" target="_blank" rel="noopener noreferrer">Choose size at West Paw <span>↗</span></a><button class="save-detail" data-save="${p.id}" aria-pressed="${saved.includes(p.id)}">${saved.includes(p.id)?'♥ Saved to your favorites':'♡ Save for a rainy day'}</button><p class="purchase-note">Complete your purchase with West Paw. Check their listing for current pricing, shipping and availability.</p><ul class="detail-facts">${p.facts.map(f=>`<li>${f}</li>`).join('')}</ul><div class="tip"><strong>A LITTLE PLAYTIME TIP ↗</strong><p>${p.tip}</p></div><p class="purchase-note">Always supervise play and remove damaged toys.</p></div></div>`;
      document.getElementById('related-products').innerHTML=toys.filter(t=>t.id!==p.id).map(t=>card(t,toys.indexOf(t))).join('');
    }
  }
  document.addEventListener('click',e=>{const button=e.target.closest('[data-save]');if(!button)return;const id=button.dataset.save;const exists=saved.includes(id);saved=exists?saved.filter(s=>s!==id):[...saved,id];try{localStorage.setItem('wag-saved',JSON.stringify(saved));}catch{}document.querySelectorAll(`[data-save="${id}"]`).forEach(b=>{b.setAttribute('aria-pressed',String(!exists));b.classList.toggle('saved',!exists);b.textContent=b.classList.contains('save-detail')?(!exists?'♥ Saved to your favorites':'♡ Save for a rainy day'):(!exists?'♥':'♡');});notify(exists?'Removed from favorites':'A good choice. Saved for later ♡');});
  let timer;
  function notify(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2400);}
  const pet = document.getElementById('pet-dog');
  if(pet)pet.addEventListener('click',()=>{const scene=document.querySelector('.dog-scene');scene.classList.remove('loved');void scene.offsetWidth;scene.classList.add('loved');pet.textContent='Best. Human. Ever. ♥';for(let i=0;i<5;i++){const heart=document.createElement('span');heart.className='love-heart';heart.textContent='♥';heart.style.marginLeft=(i*17-40)+'px';heart.style.animationDelay=i*.1+'s';scene.appendChild(heart);setTimeout(()=>heart.remove(),2200);}clearTimeout(timer);timer=setTimeout(()=>{scene.classList.remove('loved');pet.textContent='Give a little love ♡';},2600);});
  document.getElementById('year').textContent=new Date().getFullYear();
  if(!reduced && 'IntersectionObserver' in window){document.documentElement.classList.add('js-motion');const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;entry.target.classList.add('visible');const counter=entry.target.querySelector('[data-count]');if(counter){const end=Number(counter.dataset.count),start=performance.now();function tick(now){const progress=Math.min((now-start)/1100,1);counter.textContent=Math.round(end*(1-Math.pow(1-progress,3)));if(progress<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);}observer.unobserve(entry.target);});},{threshold:.15});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}
})();
