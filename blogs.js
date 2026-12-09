/* ════════════ SHARED DEV.TO FEED ════════════
   window.fetchPosts()                 → Promise<{tech:[], personal:[]}>  (sorted: most liked first)
   window.renderRegister(host, opts)   → renders the "drawing register" list
        opts: { limit:number|null, peek:HTMLElement (floating cover preview) }
   Source: dev.to RSS (list + tags), enriched per article (cover, read time, reactions). */
(function(){
  const USERNAME = 'anubhav_verma_c15696e7d7b';
  // Tags that route a post into "Off the clock" (personal)
  const PERSONAL_TAGS = ['life','personal','writing','thoughts','musings','poetry','love','she','beauty','story','relationships','nontech','offtopic','philosophy','mentalhealth','creativewriting','watercooler','discuss','motivation'];

  const esc = s => (s||'').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const fmtDate = iso => { try { return new Date(String(iso).replace(' ','T')).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}); } catch(e){ return ''; } };
  const slugOf = u => { try { return u.split('?')[0].replace(/\/$/,'').split('/').pop(); } catch(e){ return u; } };
  const readTime = html => { const t=(html||'').replace(/<[^>]+>/g,' ').trim(); const w=t?t.split(/\s+/).length:0; return Math.max(1,Math.round(w/200)); };

  let cache = null;
  window.fetchPosts = function(){
    if(cache) return cache;
    const rssUrl = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(`https://dev.to/feed/${USERNAME}`);
    const apiList = `https://dev.to/api/articles?username=${USERNAME}&per_page=30`;
    const enrich = posts => Promise.all(posts.map(p =>
      fetch(`https://dev.to/api/articles/${USERNAME}/${p.slug}`).then(r => r.ok ? r.json() : null)
        .then(a => { if(a){ p.cover=a.cover_image||''; p.read=a.reading_time_minutes||p.read; p.likes=a.public_reactions_count||0; } return p; })
        .catch(() => p)));
    cache = fetch(rssUrl).then(r => r.json()).then(rss => {
      if(rss && rss.status === 'ok' && Array.isArray(rss.items) && rss.items.length){
        return enrich(rss.items.map(it => ({
          title: it.title, url: it.link, date: it.pubDate,
          desc: (it.description || it.content || '').replace(/<[^>]+>/g,'').trim(),
          tags: (it.categories || []).map(t => t.toLowerCase()),
          slug: slugOf(it.link), cover:'', read: readTime(it.content || it.description), likes: 0 })));
      }
      return fetch(apiList).then(r => r.json()).then(api => Array.isArray(api) ? api.map(a => ({
        title:a.title, url:a.url, date:a.published_at||a.published_timestamp, desc:a.description||'',
        tags:(a.tag_list||[]).map(t=>t.toLowerCase()), cover:a.cover_image||'', read:a.reading_time_minutes, likes:a.public_reactions_count||0 })) : []);
    }).catch(() => fetch(apiList).then(r=>r.json()).then(api => Array.isArray(api)?api.map(a=>({title:a.title,url:a.url,date:a.published_at,desc:a.description||'',tags:(a.tag_list||[]).map(t=>t.toLowerCase()),cover:a.cover_image||'',read:a.reading_time_minutes,likes:a.public_reactions_count||0})):[]).catch(()=>[]))
    .then(posts => {
      const tech=[], personal=[];
      (posts||[]).forEach(p => (p.tags.some(t => PERSONAL_TAGS.includes(t)) ? personal : tech).push(p));
      const byLikes = (a,b) => (b.likes - a.likes) || (new Date(b.date) - new Date(a.date));
      tech.sort(byLikes); personal.sort(byLikes);
      return { tech, personal };
    });
    return cache;
  };

  const arrow = '<svg class="ar" viewBox="0 0 16 16"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg>';
  function rows(list, prefix, limit){
    const shown = limit ? list.slice(0, limit) : list;
    if(!shown.length) return `<div class="reg-empty">nothing here yet. posts show up the moment they go live on dev.to.</div>`;
    return shown.map((p,i) => `<a class="reg-row" href="${esc(p.url)}" target="_blank" rel="noopener" data-cover="${esc(p.cover||'')}" data-l="${esc((p.title||'?').slice(0,1))}">
      <span class="no">${prefix}-${String(i+1).padStart(2,'0')}</span>
      <span class="tt">${esc(p.title)}<small>${esc((p.desc||'').slice(0,140))}</small></span>
      <span class="st">${prefix==='W'?'tech & ai':'off the clock'}</span>
      <span class="dt">${fmtDate(p.date)}</span><span class="rt">${p.read?p.read+' min':''}</span>${arrow}</a>`).join('');
  }
  window.renderRegister = function(host, opts={}){
    const { limit=null, peek=null } = opts;
    host.innerHTML = `<div class="reg-group"><span>loading the register</span><span class="loading-dots"><i></i><i></i><i></i></span></div>`;
    return window.fetchPosts().then(({tech, personal}) => {
      host.innerHTML = `<div class="reg-group"><span>tech & ai · ml, deep learning, the things I build & break</span><span>${tech.length}</span></div>${rows(tech,'W',limit)}
        <div class="reg-group"><span>off the clock · essays, my pov, everything non-tech</span><span>${personal.length}</span></div>${rows(personal,'E',limit)}`;
      if(peek && matchMedia('(hover:hover)').matches){
        host.querySelectorAll('.reg-row').forEach(r => {
          r.addEventListener('mouseenter', () => { const c=r.dataset.cover; peek.innerHTML = c ? `<img src="${c}" alt="">` : `<div class="ph">${r.dataset.l}</div>`; peek.classList.add('on'); });
          r.addEventListener('mousemove', e => { peek.style.left = (e.clientX + 140) + 'px'; peek.style.top = e.clientY + 'px'; });
          r.addEventListener('mouseleave', () => peek.classList.remove('on'));
        });
      }
    });
  };
})();
