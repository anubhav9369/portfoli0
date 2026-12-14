/* ═══ SHARED CHROME — rulers · minimap · status clock/weather · frame counter · reveal · ask bar + chat · footer drawing ═══ */
(function(){
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.AV={$,$$,RM};
  window.AVATAR=window.AVATAR||'assets/img/avatar.webp';

  const frameLeft=()=>{const f=$('.frame');return f?f.getBoundingClientRect().left:0};
  const frameW=()=>{const f=$('.frame');return f?f.offsetWidth:1132};

  /* ── rulers ── */
  function setupRulers(){
    const host=$('.rulers');if(!host)return;
    host.innerHTML='<div class="ru ru-x"><canvas></canvas><i class="ru-mark"></i><span class="ru-val"></span></div><div class="ru ru-y"><canvas></canvas><i class="ru-mark"></i><span class="ru-val"></span></div><div class="ru ru-yr"><canvas></canvas><i class="ru-mark"></i></div>';
    const [cx,cy,cyr]=$$('canvas',host);const dpr=Math.min(2,devicePixelRatio||1);
    const size=(c)=>{const r=c.getBoundingClientRect();c.width=r.width*dpr;c.height=r.height*dpr;const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);return [g,r.width,r.height]};
    function drawX(){const [g,W,H]=size(cx);g.clearRect(0,0,W,H);const x0=frameLeft();g.strokeStyle='#C9CDD3';g.fillStyle='#B3B8C0';g.font='8px "Architects Daughter", cursive';g.lineWidth=1;
      const start=Math.floor(-x0/10)*10;for(let v=start;v<=W-x0;v+=10){const x=Math.round(x0+v)+.5;const h=v%100===0?8:v%50===0?5:3;g.beginPath();g.moveTo(x,H);g.lineTo(x,H-h);g.stroke();if(v%100===0)g.fillText(String(v),x+3,8)}}
    function drawY(c,right){const [g,W,H]=size(c);g.clearRect(0,0,W,H);const off=scrollY;g.strokeStyle='#C9CDD3';g.fillStyle='#B3B8C0';g.font='8px "Architects Daughter", cursive';
      const start=Math.floor(off/10)*10;for(let v=start;v<=off+H;v+=10){const y=Math.round(v-off)+.5;const w=v%100===0?8:v%50===0?5:3;g.beginPath();if(right){g.moveTo(0,y);g.lineTo(w,y)}else{g.moveTo(W,y);g.lineTo(W-w,y)}g.stroke();
        if(v%100===0&&v>0){g.save();g.translate(right?12:7,y+3);g.rotate(right?Math.PI/2:-Math.PI/2);g.fillText(String(v),right?0:-g.measureText(String(v)).width-6+0,0);g.restore()}}}
    let raf=0;const redrawY=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;drawY(cy,false);drawY(cyr,true)})};
    const all=()=>{drawX();drawY(cy,false);drawY(cyr,true)};
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(all);all();
    addEventListener('resize',all);addEventListener('scroll',redrawY,{passive:true});
    const mx=$('.ru-x .ru-mark',host),vx=$('.ru-x .ru-val',host),my=$('.ru-y .ru-mark',host),vy=$('.ru-y .ru-val',host),myr=$('.ru-yr .ru-mark',host);
    addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;document.body.classList.add('has-cursor');mx.style.left=e.clientX+'px';vx.style.left=(e.clientX+4)+'px';vx.textContent=Math.round(e.clientX-frameLeft());
      const yy=e.clientY-14;my.style.top=yy+'px';myr.style.top=yy+'px';vy.style.top=(yy-5)+'px';vy.textContent=Math.round(e.clientY+scrollY)},{passive:true});
    document.addEventListener('mouseleave',()=>document.body.classList.remove('has-cursor'));
  }

  /* ── minimap: a scaled-down copy of the real page ── */
  let mmScale=1;
  function buildMinimap(){
    const mm=$('.minimap');if(!mm||innerWidth<1440)return;
    const src=$('.page');if(!src)return;
    const box=$('.mm-page',mm),view=$('.mm-view',mm);
    const W=document.documentElement.clientWidth,Hp=document.documentElement.scrollHeight;
    mmScale=Math.min(96/W,(innerHeight-80)/Hp);
    box.style.width=(W*mmScale)+'px';box.style.height=(Hp*mmScale)+'px';
    const clone=src.cloneNode(true);
    // ids must stay unique in the document; videos become their posters; nothing in the copy is interactive
    clone.removeAttribute('id');clone.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
    clone.querySelectorAll('video').forEach(v=>{const i=document.createElement('img');i.src=v.poster;i.className=v.className;i.style.cssText='width:100%;height:100%;object-fit:cover;object-position:top';v.replaceWith(i)});
    clone.querySelectorAll('img').forEach(i=>{i.loading='eager';i.removeAttribute('srcset')});
    clone.querySelectorAll('animateMotion,.wire-pulse,.pulse').forEach(n=>n.remove());
    clone.querySelectorAll('[tabindex],a,button').forEach(n=>n.setAttribute('tabindex','-1'));
    clone.setAttribute('aria-hidden','true');clone.setAttribute('inert','');
    let shot=$('.mm-shot',box);if(!shot){shot=document.createElement('div');shot.className='mm-shot';box.insertBefore(shot,view)}
    Object.assign(shot.style,{width:W+'px',height:Hp+'px',transform:`scale(${mmScale})`});
    shot.replaceChildren(clone);
    view.style.height=(innerHeight*mmScale)+'px';syncView();mm.classList.add('on');
  }
  function syncView(){const v=$('.mm-view');if(v)v.style.top=(scrollY*mmScale)+'px'}
  function setupMinimap(){
    const mm=$('.minimap');if(!mm)return;
    document.body.appendChild(mm);   // keep the page copy last in the DOM, so lookups always find the real elements first
    mm.innerHTML='<div class="mm-label"><b id="mm-no">01</b><span id="mm-name">Identity</span></div><div class="mm-page"><div class="mm-view"></div></div>';
    let t;const rb=()=>{clearTimeout(t);t=setTimeout(buildMinimap,500)};
    addEventListener('resize',rb);addEventListener('load',()=>setTimeout(buildMinimap,1200));window.rebuildMinimap=rb;
    addEventListener('scroll',syncView,{passive:true});
    let drag=false;const go=e=>{const r=$('.mm-page',mm).getBoundingClientRect();window.scrollTo({top:(e.clientY-r.top)/mmScale-innerHeight/2,behavior:drag?'auto':'smooth'})};
    mm.addEventListener('pointerdown',e=>{drag=false;go(e);const mv=ev=>{drag=true;go(ev)};const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});
  }

  /* ── status bar: clock + weather ── */
  const WX={0:'Clear',1:'Mostly clear',2:'Partly cloudy',3:'Overcast',45:'Fog',48:'Fog',51:'Drizzle',53:'Drizzle',55:'Drizzle',56:'Drizzle',57:'Drizzle',61:'Rain',63:'Rain',65:'Heavy rain',66:'Rain',67:'Rain',71:'Snow',73:'Snow',75:'Snow',77:'Snow',80:'Showers',81:'Showers',82:'Heavy showers',95:'Thunderstorm',96:'Thunderstorm',99:'Thunderstorm'};
  function setupClock(){
    const el=$('#sb-time');if(!el)return;
    const f=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true});
    const tick=()=>{el.textContent=f.format(new Date()).replace(/\s?(AM|PM)/i,(m,p)=>' '+p.toLowerCase())};tick();setInterval(tick,15000);
    const w=$('#sb-wx');if(!w)return;
    const lat=w.dataset.lat||'13.08',lon=w.dataset.lon||'80.27',key='av_wx_'+lat;
    const show=d=>{w.innerHTML=`<span class="sep">·</span><svg class="ic" viewBox="0 0 16 16"><path d="M4.5 12.5h7a3 3 0 0 0 .3-6 4 4 0 0 0-7.6 1.2A2.4 2.4 0 0 0 4.5 12.5z"/></svg>${Math.round(d.t)}°C · ${WX[d.c]||'—'}`};
    try{const c=JSON.parse(sessionStorage.getItem(key)||'null');if(c&&Date.now()-c.at<9e5)return show(c)}catch(e){}
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=Asia%2FKolkata`).then(r=>r.json()).then(j=>{const d={t:j.current.temperature_2m,c:j.current.weather_code,at:Date.now()};try{sessionStorage.setItem(key,JSON.stringify(d))}catch(e){}show(d)}).catch(()=>{});
  }

  /* ── frame counter ── */
  function setupFrames(){
    const secs=$$('[data-frame]');if(!secs.length)return;const total=String(secs.length).padStart(2,'0');
    const sb=$('#sb-frame'),no=()=>$('#mm-no'),nm=()=>$('#mm-name');
    const set=s=>{const n=s.dataset.frame;if(sb)sb.textContent=`${n} / ${total}`;if(no())no().textContent='#'+n;if(nm())nm().textContent=s.dataset.name||''};
    set(secs[0]);
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)set(e.target)}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>io.observe(s));
  }

  /* ── reveal ── */
  function setupReveal(){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.12});
    window.observeReveal=el=>io.observe(el);$$('[data-rv]').forEach(el=>io.observe(el));
  }

  /* ── time on site + visits ── */
  function setupCounters(){
    const t=$('#ft-time');if(t){let s=0;setInterval(()=>{s++;t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},1000)}
    const v=$('#ft-visits');if(v){try{let n=+(localStorage.getItem('av_v')||0);if(!sessionStorage.getItem('av_vs')){n++;localStorage.setItem('av_v',n);sessionStorage.setItem('av_vs','1')}v.textContent=n}catch(e){v.textContent='1'}}
  }

  /* ═══ ASK BAR + CHAT (local knowledge base, nothing leaves the browser) ═══ */
  const MAIL='anubhavverma9369@gmail.com';
  const KB=[
    {k:['what does he want','want to do','goal','ambition','future','dream','vision','aspire'],a:`Anubhav wants to build AI that actually matters — not notebooks that get abandoned. Long-term: publish a book, build a SaaS that earns on its own, and shape AI policy. He did the Madhyamaheshwar trek in Oct 2026, up to 13,000 ft, and wants to shoot a short film — just his camera and a raw POV of the world.`},
    {k:['best project','favourite','favorite','proud','top project','impressive'],a:`The Hybrid Quantum-Classical Brain Tumor Classifier — DenseNet121 + a 4-qubit PennyLane circuit on 6,000 MRI scans, 88.3% accuracy (+6% over the classical baseline). Full-stack React/FastAPI app with Grad-CAM heatmaps and auto-generated clinical reports. Sheet A-01, up in Frame 02.`},
    {k:['drdo','dttc','msme','defence','defense'],a:`On 19 Nov 2026 he addressed the MSME Meet at the Defence Technology & Test Centre (DTTC), DRDO, Lucknow, representing ShieldNex Aerospace and its satellite-intelligence work. The meet was about DRDO bringing regional MSMEs into defence manufacturing. Stamp C in Frame 06.`},
    {k:['beyond code','hobby','hobbies','interest','personal','outside','fun','life','travel','read','write','run','running'],a:`Beyond code — Anubhav travels (lived in Jaipur 20+ days, no itinerary), reads (philosophy, fiction, science), and writes sometimes. He restored his father's old bike and rides it. Into calisthenics (50 push-ups in a row, a one-hand pull-up) and running — a 22.04 km half marathon on 22 Oct 2026. He's also camped under the stars and gone stargazing. Frame 04, "Outside the Grid", has the photos.`},
    {k:['why hire','hire him','why should','what makes','stand out','different','unique','value'],a:`5+ production ML systems shipped — not demos. 96% accuracy misinformation detector as a live browser extension. Quantum ML in healthcare. RAG in production. He goes research → deployment without handholding. DST INSPIRE Scholar (Top 1% nationwide), presented at ICNCS 2025, spoke at DRDO's DTTC Lucknow in Nov 2026, and currently ships at CDAC India and the defence startup ShieldNex.`},
    {k:['project','built','build','show me','ship','work'],a:`10 projects:\n1. Brain Tumor Classifier — quantum + classical, 88.3% on 6k MRI\n2. Misinformation Detector — BERT, 96%, browser extension (ICNCS 2025)\n3. PaperMind — RAG with Gemini embeddings + Pinecone\n4. Grant Evaluation — TF-IDF + RandomForest, on Vercel\n5. Farmaish — a vintage Indian cassette deck in the browser\n6. Clackr — mechanical-keyboard typing test\n7. Spendly — React Native finance app\n8. MediSimplify — medical report simplifier\n9. ResumeAI — resume analyzer on Gemini 3.5 Flash-Lite\n10. Ghar — desktop companion where Maa leans in from the top of your screen with reminders in 11 Indian languages (Tauri + Rust)`},
    {k:['quantum','pennylane','qubit','brain tumor','brain tumor','mri'],a:`Hybrid Quantum-Classical Brain Tumor Classifier — DenseNet121 + 4-qubit variational PennyLane circuit. 88.3% on 6,000 MRI scans (+6% over baseline). React/Vite on Vercel, FastAPI on Render, Grad-CAM heatmaps, circuit diagrams, auto clinical reports.`},
    {k:['tech stack','skill','language','tool','framework','know','use','python','stack'],a:`Python, SQL, R, Java, C. ML: Scikit-learn, XGBoost, TensorFlow, PyTorch. NLP/GenAI: BERT, Hugging Face, LLMs, RAG, FAISS, Pinecone, PennyLane. Deploy: Flask, FastAPI, React, React Native, Vercel, Render. Analytics: Pandas, Power BI, Tableau. XAI: SHAP, Grad-CAM. Hover the cube in Frame 01 to see them.`},
    {k:['open to work','available','hire','job','role','opportunity','looking','seeking'],a:`Yes — actively seeking full-time Data Scientist / ML Engineer roles. Currently interning at CDAC India and ShieldNex, available for the right full-time opportunity. Reach out: ${MAIL}`},
    {k:['experience','intern','cdac','shieldnex','gdg','deloitte'],a:`Current: ML Engineer Intern @ CDAC India and GIS & Data Pipeline Engineer @ ShieldNex (defence startup, IN-SPACe NGP 2024). At C-DAC he's integrating the Q-Arunayaa Build workspace into QTelescope (Nov 2026). Previously: Data Science Researcher @ GDG VIT Chennai and Data Analytics Virtual Intern @ Deloitte.`},
    {k:['education','study','degree','vit','university','cgpa','msc','bsc'],a:`M.Sc. Data Science at VIT Chennai (CGPA 8.67, completed Aug 2026). B.Sc. PCM from Dr. RML Avadh University, Ayodhya (CGPA 8.1, 2021–2024) — Linear Algebra, Quantum Physics, Probability & Stats.`},
    {k:['award','achievement','inspire','dst','hackathon','shaastra','certif','nptel','ibm','intel'],a:`DST INSPIRE Scholar — Top 1% nationwide in STEM. Presented the fake-news-detection paper at ICNCS 2025 (VIT Chennai). NPTEL Elite in LLMs from IIT Madras. Generative AI from Intel Unnati. IBM Quantum Information badge. On 19 Nov 2026 he addressed the MSME Meet at DRDO's Defence Technology & Test Centre (DTTC), Lucknow, for ShieldNex Aerospace.`},
    {k:['contact','email','reach','connect','linkedin','github','twitter','instagram','social'],a:`Email: ${MAIL}\nGitHub: github.com/anubhav9369\nLinkedIn: linkedin.com/in/anubhav-verma-b389201a7\nX: @_anubhav_tweets`},
    {k:['rag','papermind','pinecone'],a:`PaperMind — RAG pipeline for research Q&A. 500-word chunks → 384-dim Gemini embeddings → Pinecone → top-5 context → Gemini 3.5 Flash-Lite. Live on Vercel with chunk-score transparency, a figures gallery and semantic search.`},
    {k:['spendly','finance','mobile','react native','expo'],a:`Spendly — cross-platform finance app. React Native + Expo + Firebase + Zustand. ML auto-categorizes transactions across 13 categories. Charts, budget alerts, CSV/PDF export. Live via Expo Go.`},
    {k:['misinformation','fake news','bert','extension','news'],a:`Fine-tuned BERT on 50k+ news articles — 96% accuracy. Deployed as a Flask REST API + JavaScript browser extension. Sub-second inference at the point of reading. Presented at ICNCS 2025.`},
    {k:['fitness','workout','gym','pullup','pull-up','pushup','push-up','handstand','calisthenics'],a:`Calisthenics — 50 push-ups in a row and a one-hand pull-up, both done. Next: a freestanding handstand.`},
    {k:['farmaish','cassette','tape','deck','vintage'],a:`Farmaish — a vintage Indian stereo cassette recorder you can actually operate in the browser. Pick a tape off the shelf, push it in, and the room it came from arrives around the deck. Vanilla JavaScript + Vercel. Live at farmaish-rose.vercel.app.`},
    {k:['clackr','typing','keyboard'],a:`Clackr — a typing test where every key has its own mechanical sound (Web Audio API). Time, words, quote and zen modes, 8 themes, live WPM. Live at clackr-two.vercel.app.`},
    {k:['ghar','maa','reminder app','desktop companion'],a:`Ghar — a little home on your screen. A free desktop companion for macOS and Windows where Maa leans in from the top edge of your display with affectionate reminders — water, posture, bedtime, low battery, call home — in 11 romanized Indian language packs, with 10 mom designs and 8 expressions. Tauri 2 + Rust + TypeScript, fully local-first: no account, no ads, no analytics. Source: github.com/anubhav9369/Ghar`},
    {k:['who','about','anubhav','background','introduce','yourself','tell me'],a:`Anubhav Verma — Data Science grad, based in Lucknow for now. M.Sc. Data Science at VIT Chennai (8.67, Aug 2026). Built 5+ production ML systems across healthcare, NLP, finance & quantum ML. DST INSPIRE Scholar (Top 1% nationwide). Traveller, reader, occasional writer.`},
  ];
  const answer=q=>{const l=q.toLowerCase();for(const e of KB)if(e.k.some(k=>l.includes(k)))return e.a;return null};
  function setupChat(){
    const bar=$('#askbar'),chat=$('#chat');if(!bar||!chat)return;
    const ava=`<img src="assets/img/avatar-sm.webp" alt="">`;
    bar.innerHTML=`<span class="ava">${ava}</span><span class="typed" id="ask-typed"></span><kbd>⌘K</kbd>`;
    chat.innerHTML=`<div class="chat-head"><span class="ava">${ava}</span><div><b>Portfolio assistant</b><span>answers from this site · runs in your browser</span></div><button class="ibtn x" id="chat-x" aria-label="Close chat"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div>
      <div class="chat-msgs" id="chat-msgs"><div class="msg bot">Hi! I know Anubhav's projects, experience, achievements and what he's like outside work. Ask away.</div></div>
      <div class="chips" id="chat-chips">${['Best project?','Is he open to work?','Beyond code?','Why hire him?','Achievements'].map(c=>`<button>${c}</button>`).join('')}</div>
      <form class="chat-in" id="chat-form"><input id="chat-input" placeholder="Ask anything…" autocomplete="off" aria-label="Your question"><button aria-label="Send"><svg viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button></form>`;
    const msgs=$('#chat-msgs'),inp=$('#chat-input');
    const add=(t,who,html)=>{const d=document.createElement('div');d.className='msg '+who;if(html)d.innerHTML=t;else d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight};
    const send=q=>{q=q.trim();if(!q)return;add(q,'me');inp.value='';
      setTimeout(()=>{const a=answer(q);if(a)add(a,'bot');else{const m=`mailto:${MAIL}?subject=${encodeURIComponent('Question from your portfolio')}&body=${encodeURIComponent('Hi Anubhav,\n\n'+q)}`;add(`I don't have that one. Ask Anubhav directly: <a href="${m}">${MAIL}</a>`,'bot',true)}},450)};
    const open=v=>{chat.classList.toggle('open',v);bar.classList.toggle('hide',v);if(v)setTimeout(()=>inp.focus(),200)};
    bar.addEventListener('click',()=>open(true));$('#chat-x').addEventListener('click',()=>open(false));
    $('#chat-form').addEventListener('submit',e=>{e.preventDefault();send(inp.value)});
    $$('#chat-chips button').forEach(b=>b.addEventListener('click',()=>send(b.textContent.replace('?',''))));
    addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open(!chat.classList.contains('open'))}if(e.key==='Escape'&&chat.classList.contains('open'))open(false)});
    // typed placeholder
    const lines=['ask my portfolio anything','who is anubhav?','what’s his best project?','is he open to work?','what’s he like beyond code?'];const el=$('#ask-typed');let li=0,ci=0,del=false;
    if(RM){el.textContent=lines[0];return}
    (function tick(){const w=lines[li];if(!del){el.textContent=w.slice(0,++ci);if(ci===w.length){del=true;return setTimeout(tick,2200)}}else{el.textContent=w.slice(0,--ci);if(ci===0){del=false;li=(li+1)%lines.length}}setTimeout(tick,del?28:62)})();
  }

  /* ═══ FOOTER DRAWING — the ML pipeline as a circuit board ═══ */
  function footDrawing(){
    const host=$('#footDraw');if(!host)return;
    const W=1132,H=400;let s='',ids=0;const P=[];
    const blk=(x,y,w,h,label,cls='blk',lx,ly)=>{s+=`<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;if(label)s+=`<text x="${lx??x+8}" y="${ly??y-7}">${label}</text>`};
    const tr=(d,pulse,cls='tr')=>{const id='ft'+(ids++);s+=`<path id="${id}" class="${cls}" d="${d}"/>`;if(pulse)P.push([id,pulse])};
    const pins=(x,y,n,gap,dir)=>{for(let i=0;i<n;i++){const px=x+i*gap;s+=`<rect class="pinr" x="${px-2}" y="${dir==='top'?y-6:y}" width="4" height="6"/>`}};
    // gauges (top corners)
    [[60,60,'96%'],[118,60,'88.3%'],[176,60,'20/20']].forEach(([cx,cy,l])=>{s+=`<circle class="blk" cx="${cx}" cy="${cy}" r="26"/><circle class="tr solid" cx="${cx}" cy="${cy}" r="20"/><text x="${cx}" y="${cy+3}" text-anchor="middle">${l}</text>`});s+=`<text class="m" x="34" y="104">eval · accuracy / parity</text>`;
    [[W-118,60],[W-60,60]].forEach(([cx,cy])=>{s+=`<circle class="blk" cx="${cx}" cy="${cy}" r="26"/><circle class="tr solid" cx="${cx}" cy="${cy}" r="20"/>`});s+=`<text x="${W-118}" y="63" text-anchor="middle">users</text><text x="${W-60}" y="63" text-anchor="middle">you</text>`;
    // data inputs
    ['mri','news','pdf','text'].forEach((l,i)=>{const y=150+i*56;blk(20,y,92,36,'data · '+l);for(let r=0;r<2;r++)for(let c=0;c<8;c++)s+=`<rect class="pinr" x="${30+c*10}" y="${y+9+r*11}" width="5" height="5"/>`;tr(`M112 ${y+18}H150V${210+i*8}H176`,i%2?0:4.5)});
    blk(176,190,96,96,'preprocess');['tokenize','chunk','augment','embed'].forEach((l,i)=>s+=`<text class="m" x="188" y="${214+i*18}">${l}</text>`);
    // model components
    const M=['bert','densenet','qubits','forest','gemini','tf-idf','grad-cam'];
    M.forEach((l,i)=>{const x=330+i*86,y=150;blk(x,y,70,52,l,'blk ink',x+35,y+64);s+=`<rect class="blk" x="${x+14}" y="${y+16}" width="42" height="20" rx="2"/>`;pins(x+10,y,5,12,'top');pins(x+10,y+52,5,12,'bottom');
      for(let k=0;k<3;k++)tr(`M272 ${210+k*10}H${300-k*4}V${100-i*5-k*3}H${x+10+k*12+12}V${y-6}`,k===1?3+i*.4:0)});
    s+=`<text x="330" y="${136}">models</text>`;
    // apps board
    blk(330,250,590,128,'apps · 10 shipped');const A=['brain tumor','misinfo','papermind','grant eval','farmaish','clackr','spendly','medisimplify','resumeai','ghar'];
    A.forEach((l,i)=>{const x=344+(i%5)*114,y=264+Math.floor(i/5)*56;s+=`<rect class="blk" x="${x}" y="${y}" width="100" height="40" rx="2"/><text class="m" x="${x+6}" y="${y+24}">${l}</text>`});
    M.forEach((l,i)=>{const x=330+i*86+35;tr(`M${x} 208V250`,0,'tr')});
    // api + deploy
    blk(950,150,150,60,'api');s+=`<text class="m" x="962" y="174">flask</text><text class="m" x="962" y="192">fastapi</text>`;
    blk(950,250,150,128,'deploy');['vercel','render','expo go','github'].forEach((l,i)=>s+=`<text class="m" x="962" y="${274+i*24}">${l}</text>`);
    tr('M920 300H950',4);tr('M930 176H950',0);tr('M902 176H930V300',0);tr(`M1025 150V100H${W-118}V86`,3.5);tr(`M1060 150V112H${W-60}V86`,0);
    let pulses='';if(!RM)P.forEach(([id,dur],i)=>{pulses+=`<circle class="pulse" r="2.4"><animateMotion dur="${dur}s" begin="${i*.6}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`});
    host.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${s}${pulses}</svg>`;
  }

  addEventListener('DOMContentLoaded',()=>{setupRulers();setupMinimap();setupClock();setupFrames();setupReveal();setupCounters();setupChat();footDrawing()});
})();
