/* ════════════ SHARED DEV.TO FEED ════════════
   window.fetchPosts()                 → Promise<{tech:[], personal:[]}>  (sorted: most liked first)
   window.renderRegister(host, opts)   → renders the "drawing register" list
        opts: { limit:number|null, peek:HTMLElement (floating cover preview) }
   Source: the dev.to articles API (one request), RSS as fallback. */
(function(){
  const USERNAME = 'anubhav_verma_c15696e7d7b';
  // Tags that route a post into "Off the clock" (personal)
  const PERSONAL_TAGS = ['life','personal','writing','thoughts','musings','poetry','love','she','beauty','story','relationships','nontech','offtopic','philosophy','mentalhealth','creativewriting','watercooler','discuss','motivation'];

  const esc = s => (s||'').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const fmtDate = iso => { try { return new Date(String(iso).replace(' ','T')).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}); } catch(e){ return ''; } };
  const readTime = html => { const t=(html||'').replace(/<[^>]+>/g,' ').trim(); const w=t?t.split(/\s+/).length:0; return Math.max(1,Math.round(w/200)); };

  let cache = null;
  const KEY = 'av_posts_v2';
  const fromApi = a => ({
    title:a.title, url:a.url, date:a.published_at||a.published_timestamp, desc:a.description||'',
    tags:(a.tag_list||[]).map(t=>String(t).toLowerCase()),
    cover:a.cover_image||a.social_image||'', read:a.reading_time_minutes, likes:a.public_reactions_count||0 });
  /* One request to the dev.to list API returns title, tags, cover, read time and reactions for every post.
     (The old per-post lookups got rate-limited by dev.to, which left some covers empty.)
     RSS is only a fallback if the API is down. Results are cached for the session. */
  window.fetchPosts = function(){
    if(cache) return cache;
    try { const c = JSON.parse(sessionStorage.getItem(KEY)||'null'); if(c && Date.now()-c.at < 6e5) return (cache = Promise.resolve(c.data)); } catch(e){}
    /* dev.to's CDN keeps this list for up to 48h, does not clear it when a post is published,
       and ignores unknown query params. per_page is a real param, so it is rotated every
       15 minutes (900 distinct values, ~9 days per cycle): a new post shows up here within ~15 min. */
    const bucket = Math.floor(Date.now() / 9e5);
    const apiList = `https://dev.to/api/articles?username=${USERNAME}&per_page=${100 + bucket % 900}`;
    const rssUrl = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(`https://dev.to/feed/${USERNAME}`);
    cache = fetch(apiList).then(r => { if(!r.ok) throw new Error(r.status); return r.json(); })
      .then(api => Array.isArray(api) && api.length ? api.map(fromApi) : Promise.reject())
      .catch(() => fetch(rssUrl).then(r => r.json()).then(rss => (rss && Array.isArray(rss.items) ? rss.items : []).map(it => {
        const img = (it.content||it.description||'').match(/<img[^>]+src="([^"]+)"/);
        return { title: it.title, url: it.link, date: it.pubDate, desc: (it.description || '').replace(/<[^>]+>/g,'').trim(),
          tags: (it.categories || []).map(t => t.toLowerCase()), cover: it.thumbnail || (img ? img[1] : ''), read: readTime(it.content || it.description), likes: 0 };
      })).catch(() => []))
      .then(posts => {
        const tech=[], personal=[];
        (posts||[]).forEach(p => (p.tags.some(t => PERSONAL_TAGS.includes(t)) ? personal : tech).push(p));
        const byLikes = (a,b) => (b.likes - a.likes) || (new Date(b.date) - new Date(a.date));
        tech.sort(byLikes); personal.sort(byLikes);
        const data = { tech, personal };
        if(tech.length || personal.length){ try { sessionStorage.setItem(KEY, JSON.stringify({at:Date.now(), data})); } catch(e){} }
        return data;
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
      [...tech, ...personal].forEach(p => { if(p.cover){ const i = new Image(); i.src = p.cover; } });   // warm the hover previews
      if(peek && matchMedia('(hover:hover)').matches){
        host.querySelectorAll('.reg-row').forEach(r => {
          r.addEventListener('mouseenter', () => { const c=r.dataset.cover; peek.innerHTML = c ? `<img src="${c}" alt="">` : `<div class="ph">${r.dataset.l}</div>`; peek.classList.add('on'); });
          r.addEventListener('mousemove', e => { const x = e.clientX + 150 > innerWidth - 120 ? e.clientX - 150 : e.clientX + 150; peek.style.left = x + 'px'; peek.style.top = Math.max(90, e.clientY - 84) + 'px'; });
          r.addEventListener('mouseleave', () => peek.classList.remove('on'));
        });
      }
    });
  };
})();
