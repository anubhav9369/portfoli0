/* ═══ HOME — intro · avatar · stack cube · music staff · sheets · builds · wall · punch list · journey · sign-off · writing ═══ */
(function(){
  const {$,$$,RM}=window.AV;
  const P=window.PROJECTS, ORDER=window.ORDER;
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const strip=s=>String(s).replace(/<[^>]+>/g,'');
  const onVisible=(el,fn,opts={threshold:.25})=>{const io=new IntersectionObserver(es=>es.forEach(e=>fn(e.isIntersecting,e)),opts);io.observe(el);return io};
  const typeInto=(el,text,speed=42,done)=>{el.textContent='';let i=0;const t=setInterval(()=>{el.textContent=text.slice(0,++i);if(i>=text.length){clearInterval(t);done&&done()}},speed);return t};

  /* ═══ INTRO — ink avatar card types hello, then flies into the profile photo ═══ */
  function intro(){
    const html=document.documentElement,ava=$('#avatar');
    const finish=()=>{try{sessionStorage.setItem('av_intro_v2','1')}catch(e){};ava&&ava.classList.remove('pre');window.rebuildMinimap&&window.rebuildMinimap()};
    if(!html.classList.contains('intro-pending')){finish();return}
    if('scrollRestoration' in history)history.scrollRestoration='manual';scrollTo(0,0);
    ava.classList.add('pre');
    const ov=document.createElement('div');ov.className='intro';ov.setAttribute('aria-hidden','true');
    ov.innerHTML=`<div class="card"><img src="${window.AVATAR}" alt=""></div><div class="bubble"><span class="t"></span><span class="caret"></span></div><span class="skip">click anywhere to skip</span>`;
    document.body.appendChild(ov);
    const card=$('.card',ov),bub=$('.bubble',ov),t=$('.t',bub),S=228;
    const cx=()=>(innerWidth-S)/2,cy=()=>(innerHeight-S)/2;
    card.style.left=cx()+'px';card.style.top=cy()+'px';if(cx()+S+170>innerWidth){bub.style.left=(innerWidth/2-84)+'px';bub.style.top=(cy()-58)+'px'}else{bub.style.left=(cx()+S-20)+'px';bub.style.top=(cy()-14)+'px'}
    card.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],{duration:520,easing:'cubic-bezier(.3,.7,.2,1)',fill:'forwards'});
    const timers=[];let typing,morphing=false;const at=(ms,f)=>timers.push(setTimeout(f,ms));
    at(620,()=>card.classList.add('ink'));
    at(1650,()=>{bub.classList.add('on');typing=typeInto(t,'oh hey, a new face. hi.',44)});
    at(3400,()=>morph(900));
    function morph(dur){
      if(morphing)return;morphing=true;timers.forEach(clearTimeout);clearInterval(typing);card.classList.add('ink');bub.classList.remove('on');
      const page=$('.page');page.style.opacity='0';html.classList.remove('intro-pending');void page.offsetWidth;
      page.style.transition=`opacity ${dur}ms cubic-bezier(.3,.7,.2,1)`;page.style.opacity='1';
      ov.style.transition=`background-color ${dur*.8}ms ease`;ov.style.backgroundColor='rgba(255,255,255,0)';ov.style.pointerEvents='none';$('.skip',ov).style.opacity=0;
      const r=$('img',ava).getBoundingClientRect(),k=r.width/S,dx=r.left-cx(),dy=r.top-cy();
      card.style.transformOrigin='0 0';
      card.animate([{transform:'translate(0,0) scale(1)',borderRadius:'30px',boxShadow:'0 24px 60px -24px rgba(16,20,28,.35)'},{transform:`translate(${dx}px,${dy}px) scale(${k})`,borderRadius:(S/2)+'px',boxShadow:'0 10px 24px -16px rgba(16,20,28,.35)'}],{duration:dur,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'})
        .onfinish=()=>{ava.classList.remove('pre');ov.remove();page.style.transition='';finish();setTimeout(()=>sayHi('welcome in.'),300)};
    }
    const skip=()=>morph(520);ov.addEventListener('click',skip);addEventListener('keydown',skip,{once:true});addEventListener('wheel',skip,{once:true,passive:true});addEventListener('touchmove',skip,{once:true,passive:true});
  }

  /* ═══ AVATAR — hover / click to get a line ═══ */
  const LINES=['hi again.','try dragging the cube →','the polaroids flip, by the way.','press ▶ on the journey map.','ask me anything ↓','yes, all ten are real projects.'];
  let li=0,hideT,typeT;
  function sayHi(text){const b=$('#ava-bubble');if(!b)return;clearTimeout(hideT);clearInterval(typeT);b.classList.add('on');typeT=typeInto($('.t',b),text,38,()=>{hideT=setTimeout(()=>b.classList.remove('on'),2200)})}
  function avatar(){
    const a=$('#avatar');if(!a)return;
    a.addEventListener('click',()=>{sayHi(LINES[li++%LINES.length])});
    a.addEventListener('mouseenter',()=>{if(!$('#ava-bubble').classList.contains('on'))sayHi(LINES[li++%LINES.length])});
  }

  /* ═══ STACK CUBE — 3×3×3, CSS 3D, auto-twists, drag to turn ═══ */
  const I={
    py:{g:'Py'},tf:{g:'TF'},sk:{g:'sk'},ts:{g:'TS'},js:{g:'JS'},r:{g:'R'},next:{g:'N'},pd:{g:'pd'},sql:{g:'SQL'},
    torch:'<path d="M12 3.5 7.6 7.9a6.2 6.2 0 1 0 8.8 0"/><circle cx="15.6" cy="6.2" r=".9"/>',
    attn:'<circle cx="5" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="19" cy="6" r="1.6"/><circle cx="5" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><circle cx="19" cy="18" r="1.6"/><path d="M5 7.6 12 16.4M5 7.6 19 16.4M12 7.6 5 16.4M19 7.6 12 16.4M12 7.6v8.8"/>',
    hug:'<circle cx="12" cy="12" r="8"/><path d="M8.5 14c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3"/><circle cx="9.3" cy="10" r=".8"/><circle cx="14.7" cy="10" r=".8"/>',
    llm:'<path d="M4 5h16v10H9l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
    rag:'<path d="M6 3h8l4 4v8"/><path d="M6 3v15h5"/><circle cx="15.5" cy="16.5" r="3.2"/><path d="m18 19 2.5 2.5"/>',
    vdb:'<ellipse cx="12" cy="6" rx="7" ry="2.6"/><path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6"/>',
    qubit:'<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="8" ry="2.8"/><path d="M12 12 15.5 5.5"/><circle cx="15.5" cy="5.5" r="1.1"/>',
    cam:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2"/>',
    bolt:'<path d="M13 3 6 13h5l-1 8 7-10h-5z"/>',
    flask:'<path d="M9.5 3h5M10.5 3v5.5L5.6 17.4A2.4 2.4 0 0 0 7.7 21h8.6a2.4 2.4 0 0 0 2.1-3.6L13.5 8.5V3"/><path d="M7.8 15h8.4"/>',
    atom:'<ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(-60 12 12)"/><circle cx="12" cy="12" r="1"/>',
    phone:'<rect x="7" y="3" width="10" height="18" rx="2.2"/><path d="M11 18h2"/>',
    tri:'<path d="M12 5 20 19H4z"/>',
    git:'<circle cx="7" cy="6" r="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="9" r="2"/><path d="M7 8v8M17 11c0 3-4 3-8.5 5.6"/>',
    bars:'<path d="M5 20V12M10 20V6M15 20v-9M20 20V9M3 20h18"/>',
    fire:'<path d="M12 3c1 3.5 5.5 5.6 5.5 10.5A5.5 5.5 0 0 1 6.5 13.5C6.5 10.8 8.4 9.3 9 7c1.5 1.3 1.8 3 1.6 4.4C12 10 12.5 7 12 3z"/>',
    wave:'<path d="M3 12h2l2-5 3 10 3-14 3 13 2-4h3"/>',
    ocr:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><path d="M8 10h8M8 14h5"/>',
    spark:'<path d="M12 3c.6 4.6 3.4 7.4 9 9-5.6 1.6-8.4 4.4-9 9-.6-4.6-3.4-7.4-9-9 5.6-1.6 8.4-4.4 9-9z"/>',
    globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.3 3.6 5.2 3.6 8.5s-1.1 6.2-3.6 8.5c-2.5-2.3-3.6-5.2-3.6-8.5S9.5 5.8 12 3.5z"/>',
    nn:'<circle cx="5" cy="7" r="1.6"/><circle cx="5" cy="17" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/><circle cx="19" cy="12" r="1.6"/><path d="M6.5 7.4 10.5 5.3M6.5 7.6l4 3.8M6.5 16.4l4-3.8M6.5 16.6l4 2M13.5 5.6l4 5.6M13.6 12h3.8M13.5 18.4l4-5.6"/>',
    shap:'<path d="M12 4v16"/><path d="M12 6h6M12 10H6M12 14h4M12 18H8"/>',
    tree:'<circle cx="12" cy="5" r="1.8"/><circle cx="6.5" cy="12" r="1.8"/><circle cx="17.5" cy="12" r="1.8"/><circle cx="4" cy="19" r="1.5"/><circle cx="9" cy="19" r="1.5"/><circle cx="20" cy="19" r="1.5"/><path d="M11 6.5 7.5 10.5M13 6.5l3.5 4M6 13.8 4.4 17.5M7 13.8l1.6 3.7M18.2 13.8l1.4 3.7"/>',
    vec:'<path d="M5 19V5M5 19h14M5 19l9-9"/><path d="m14 10-3.6.4M14 10l-.4 3.6"/>',
    term:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="m7 10 3 2-3 2M12 15h5"/>',
    csv:'<path d="M6 3h9l3 3v15H6z"/><path d="M9 10h6M9 13h6M9 16h6M12 10v6"/>',
    chart:'<path d="M4 4v16h16"/><path d="m7 15 4-5 3 3 5-6"/>',
    pin:'<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  };
  const STACK=[ // [icon, name, where I used it]
    ['py','Python','everything, really'],['torch','PyTorch','brain-tumor classifier'],['attn','BERT · Transformers','misinformation detector'],
    ['qubit','PennyLane','4-qubit variational circuit'],['nn','Deep learning','DenseNet121, BERT'],['cam','Grad-CAM','heatmaps on MRI scans'],
    ['spark','Gemini','PaperMind, ResumeAI, MediSimplify'],['vdb','Pinecone','vector search for RAG'],['rag','RAG','grounded answers, PaperMind'],
    ['sk','scikit-learn','RandomForest, grant evaluation'],['tf','TensorFlow','deep-learning work'],['hug','Hugging Face','pretrained models'],
    ['llm','LLMs','prompt strategies, ResumeAI'],['bolt','FastAPI','inference on Render'],['flask','Flask','REST API for the extension'],
    ['atom','React','front ends'],['phone','React Native','Spendly on Expo'],['tri','Vercel','where most things live'],
    ['sql','SQL','Turso, analytics'],['pd','Pandas','data wrangling'],['bars','Power BI · Tableau','dashboards'],
    ['ocr','OCR','scanned medical reports'],['wave','Web Audio','Clackr, Farmaish'],['globe','GIS','geospatial pipelines, ShieldNex'],
    ['shap','SHAP','explainability'],['tree','XGBoost','gradient boosting'],['vec','Embeddings','384-d Gemini vectors'],
    ['next','Next.js','Vercel apps'],['ts','TypeScript','Clackr, Spendly'],['js','JavaScript','extensions, Farmaish'],
    ['git','Git','version control'],['fire','Firebase','auth for Spendly'],['term','Terminal','where the work happens'],
    ['r','R','statistics'],['chart','Matplotlib','plots for every report'],['csv','Datasets','6,000 MRI scans, 50k+ articles'],['pin','Lucknow','home base, for now'],
  ];
  function iconHTML(key){const v=I[key];if(v&&v.g)return `<span class="glyph">${v.g}</span>`;return `<svg viewBox="0 0 24 24">${v||''}</svg>`}
  function cube(){
    const wrap=$('#cube');if(!wrap)return;const stage=$('.cube-stage',wrap),tip=$('.cube-tip',wrap);
    const S=60,H=29;const FACES=[[[1,0,0],'rotateY(90deg)'],[[-1,0,0],'rotateY(-90deg)'],[[0,1,0],'rotateX(-90deg)'],[[0,-1,0],'rotateX(90deg)'],[[0,0,1],''],[[0,0,-1],'rotateY(180deg)']];
    // visible-first icon order: top(-y), front(+z), right(+x), then the hidden faces
    const prio=n=>n[1]===-1?0:n[2]===1?1:n[0]===1?2:3;
    const cubies=[],faces=[];
    for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){if(!x&&!y&&!z)continue;const el=document.createElement('div');el.className='cubie';const c={el,pos:[x,y,z],M:[[1,0,0],[0,1,0],[0,0,1]],faces:[]};
      FACES.forEach(([n,rot])=>{if((n[0]&&n[0]===x)||(n[1]&&n[1]===y)||(n[2]&&n[2]===z)){const f=document.createElement('div');f.className='cf';f.style.transform=`${rot} translateZ(${H}px)`;el.appendChild(f);const fo={el:f,n,c};c.faces.push(fo);faces.push(fo)}});
      stage.appendChild(el);cubies.push(c)}
    faces.sort((a,b)=>prio(a.n)-prio(b.n));
    faces.forEach((f,i)=>{const [k,name,sub]=STACK[i%STACK.length];f.el.innerHTML=iconHTML(k);f.name=name;f.sub=sub});
    const mul=(A,B)=>A.map((r,i)=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j]));
    const mv=(A,v)=>A.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]);
    const m3d=M=>`matrix3d(${M[0][0]},${M[1][0]},${M[2][0]},0,${M[0][1]},${M[1][1]},${M[2][1]},0,${M[0][2]},${M[1][2]},${M[2][2]},0,0,0,0,1)`;
    const R=(ax,s)=>ax===0?[[1,0,0],[0,0,-s],[0,s,0]]:ax===1?[[0,0,s],[0,1,0],[-s,0,0]]:[[0,-s,0],[s,0,0],[0,0,1]];
    const place=(c,extra='')=>{c.el.style.transform=`${extra} translate3d(${c.pos[0]*S}px,${c.pos[1]*S}px,${c.pos[2]*S}px) ${m3d(c.M)}`};
    const shade=()=>faces.forEach(f=>{const w=mv(f.c.M,f.n);f.el.classList.remove('s1','s2','s3');f.el.classList.add(w[1]===-1?'s1':w[2]===1?'s2':w[0]===1?'s3':'s2')});
    cubies.forEach(c=>place(c));shade();
    // view + drag
    let yaw=0,pitch=0,dragging=false,hover=false;const view=()=>{stage.style.transform=`rotateX(${-33+pitch}deg) rotateY(${-45+yaw}deg)`};view();
    let sx,sy,y0,p0,springRaf=0;
    wrap.addEventListener('pointerdown',e=>{dragging=true;sx=e.clientX;sy=e.clientY;y0=yaw;p0=pitch;cancelAnimationFrame(springRaf);wrap.setPointerCapture(e.pointerId)});
    wrap.addEventListener('pointermove',e=>{if(!dragging)return;yaw=y0+(e.clientX-sx)*.45;pitch=Math.max(-40,Math.min(40,p0-(e.clientY-sy)*.35));view();tip.style.opacity=0});
    const release=()=>{if(!dragging)return;dragging=false;const spring=()=>{yaw*=.9;pitch*=.9;view();if(Math.abs(yaw)+Math.abs(pitch)>.1)springRaf=requestAnimationFrame(spring);else{yaw=pitch=0;view()}};spring()};
    wrap.addEventListener('pointerup',release);wrap.addEventListener('pointercancel',release);
    // tooltips
    faces.forEach(f=>{f.el.addEventListener('mouseenter',()=>{if(dragging)return;const r=f.el.getBoundingClientRect(),w=wrap.getBoundingClientRect();tip.innerHTML=`${esc(f.name)}<small>${esc(f.sub)}</small>`;tip.style.left=(r.left+r.width/2-w.left)+'px';tip.style.top=(r.top-w.top)+'px';tip.style.opacity=1});f.el.addEventListener('mouseleave',()=>{tip.style.opacity=0})});
    wrap.addEventListener('mouseenter',()=>hover=true);wrap.addEventListener('mouseleave',()=>{hover=false;tip.style.opacity=0});
    // twists
    let busy=false,visible=false,last=-1;
    function twist(){
      if(busy||dragging||hover||!visible||document.hidden)return;busy=true;
      let ax,layer;do{ax=Math.floor(Math.random()*3);layer=[-1,0,1][Math.floor(Math.random()*3)]}while(ax*3+layer===last);last=ax*3+layer;
      const dir=Math.random()<.5?1:-1,grp=cubies.filter(c=>c.pos[ax]===layer),fn=['rotateX','rotateY','rotateZ'][ax],t0=performance.now(),dur=620;
      (function step(now){const p=Math.min(1,(now-t0)/dur),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;grp.forEach(c=>place(c,`${fn}(${dir*90*e}deg)`));
        if(p<1)return requestAnimationFrame(step);const Rm=R(ax,dir);grp.forEach(c=>{c.pos=mv(Rm,c.pos).map(Math.round);c.M=mul(Rm,c.M);place(c)});shade();busy=false})(t0);
    }
    onVisible(wrap,v=>visible=v,{threshold:.3});
    if(!RM)setInterval(twist,2400);
  }

  /* ═══ MUSIC STAFF — scrolling notes; click to hear them ═══ */
  function staff(){
    const el=$('#staff');if(!el)return;
    const NOTE={E4:[0,329.63],G4:[2,392],A4:[3,440],C5:[5,523.25],D5:[6,587.33],E5:[7,659.25],G5:[9,783.99]};
    const MEL=['E4','G4','A4','C5','A4','G4','E4','G4','A4','C5','D5','E5','D5','C5','A4','G4','E4','A4','G4','E4'];
    const GAP=46,loopW=MEL.length*GAP;
    let notes='';for(let k=0;k<2;k++)MEL.forEach((n,i)=>{const [idx]=NOTE[n],y=42-idx*3.5,up=idx<4;notes+=`<span class="note" data-n="${n}" style="left:${(k*MEL.length+i)*GAP}px;top:${y-15}px"><svg viewBox="0 0 14 30"><ellipse cx="7" cy="15" rx="4.6" ry="3.4" transform="rotate(-22 7 15)"/>${up?'<line x1="11.2" y1="14" x2="11.2" y2="-6"/>':'<line x1="2.8" y1="16" x2="2.8" y2="36"/>'}</svg></span>`});
    el.innerHTML=`<div class="lines"></div><svg class="clef" viewBox="0 0 20 42"><path d="M11 40c-3 1-5-1-4-3s4-1 3 1M10 39 9 3c0-3 4-3 4 1 0 5-8 8-8 14 0 4 3 6 6 6s5-2 5-5-2-5-5-5-5 3-4 6"/></svg><div class="roll"><div class="notes">${notes}</div><i class="head"></i></div><span class="label">♪ <b id="staff-state">a tune for 2 am</b> · click to listen</span>`;
    const roll=$('.roll',el),track=$('.notes',el),label=$('#staff-state'),items=$$('.note',el);
    let x=0,lastT=0,on=false,ctx=null,visible=false,raf=0,headX=0;
    const tone=f=>{const t=ctx.currentTime,o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter(),lfo=ctx.createOscillator(),lg=ctx.createGain();
      o.type='sine';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2;lfo.frequency.value=5.2;lg.gain.value=f*.004;lfo.connect(lg);lg.connect(o.frequency);
      const g2=ctx.createGain();g2.gain.value=.12;o2.connect(g2);g2.connect(lp);o.connect(lp);lp.type='lowpass';lp.frequency.value=2200;lp.connect(g);g.connect(ctx.destination);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.11,t+.06);g.gain.exponentialRampToValueAtTime(.05,t+.35);g.gain.exponentialRampToValueAtTime(.0001,t+1.1);
      [o,o2,lfo].forEach(n=>{n.start(t);n.stop(t+1.15)})};
    function frame(now){raf=0;const dt=lastT?Math.min(64,now-lastT):16;lastT=now;x=(x+dt*.04)%loopW;track.style.transform=`translateX(${-x}px)`;
      if(!headX)headX=roll.offsetWidth*.38;
      items.forEach(n=>{const nx=parseFloat(n.style.left)-x+7,cross=nx<=headX&&nx>headX-dt*.04-.01;if(cross){n.classList.add('hit');setTimeout(()=>n.classList.remove('hit'),380);if(on&&ctx)tone(NOTE[n.dataset.n][1])}});
      if(visible)raf=requestAnimationFrame(frame)}
    onVisible(el,v=>{visible=v;lastT=0;if(v&&!raf&&!RM)raf=requestAnimationFrame(frame)},{threshold:0});
    addEventListener('resize',()=>headX=0);
    el.addEventListener('click',()=>{on=!on;if(on&&!ctx){try{ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ctx&&ctx.state==='suspended')ctx.resume();label.textContent=on?'playing':'a tune for 2 am';el.querySelector('.label').lastChild.textContent=on?' · click to stop':' · click to listen'});
  }

  /* ═══ FRAME 02 · DRAWING SHEETS ═══ */
  function sheets(){
    const host=$('#sheets');if(!host)return;const ids=ORDER.filter(id=>P[id].group==='sheet');
    host.innerHTML=`<div class="tabs" role="tablist" aria-label="Case studies">${ids.map((id,i)=>`<button class="tab" role="tab" id="tab-${id}" aria-selected="${i===0}" aria-controls="panel-${id}" tabindex="${i===0?0:-1}">${P[id].code} · ${esc(P[id].short)}</button>`).join('')}</div>
      <div class="sheet" id="sheet"><div class="sheet-stamp"><b id="st-code"></b>·<span id="st-status"></span></div>
      <div class="sheet-stage">${ids.map(id=>{const p=P[id];const url=(p.visit||p.source||'').replace(/^https?:\/\//,'').replace(/\/$/,'');
        return `<div class="sheet-panel" id="panel-${id}" role="tabpanel" aria-labelledby="tab-${id}"><div class="drawing">${window.DRAWINGS[id]()}</div><div class="asbuilt"><div class="browser"><div class="bar"><i></i><i></i><i></i><span>${esc(url)}</span></div><img loading="lazy" src="${p.shot}" alt="${esc(p.title)} — screenshot of the live app"${p.shotFit?` style="object-fit:${p.shotFit};background:#fff"`:''}></div></div></div>`}).join('')}
        <div class="view-toggle" role="group" aria-label="Sheet view"><button aria-pressed="true" data-v="draw">drawing</button><button aria-pressed="false" data-v="built">as built</button></div>
        <span class="view-hint">hover the parts ↗</span><div class="dw-tip"></div></div>
      <div class="tblock" id="tblock"></div></div>`;
    const sheet=$('#sheet'),tip=$('.dw-tip',sheet),tabs=$$('.tab',host),panels=$$('.sheet-panel',host);
    panels.forEach(pn=>window.prepDrawing(pn,tip));
    let cur=0,seen=false;
    function show(i,focus){cur=i;const id=ids[i],p=P[id];
      tabs.forEach((t,j)=>{t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1});if(focus)tabs[i].focus();
      panels.forEach((pn,j)=>pn.classList.toggle('on',seen&&j===i));
      $('#st-code').textContent=p.code;$('#st-status').textContent=' '+p.status;
      $('#tblock').innerHTML=`<div class="c"><div class="k">sheet</div><div class="v">${p.code}</div></div><div class="c"><div class="k">project</div><div class="v">${esc(p.title)}</div></div><div class="c"><div class="k">type</div><div class="v sm">${esc(p.type)}</div></div><div class="c"><div class="k">role</div><div class="v sm">${esc(p.role)}</div></div><div class="c"><div class="k">year</div><div class="v">${p.year}</div></div><div class="c"><div class="k">stack</div><div class="v sm">${p.tech.slice(0,3).map(esc).join(' · ')}</div></div><div class="c"><div class="k">outcome</div><div class="dim"><span class="bar"></span><span class="v">${esc(p.outcome.v)}</span></div><div class="cap">${esc(p.outcome.cap)}</div></div><div class="c open"><a href="project.html?p=${id}">open sheet ↗</a></div>`;
    }
    tabs.forEach((t,i)=>{t.addEventListener('click',()=>show(i));t.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show((cur+1)%ids.length,true);if(e.key==='ArrowLeft')show((cur-1+ids.length)%ids.length,true)})});
    $$('.view-toggle button',sheet).forEach(b=>b.addEventListener('click',()=>{const built=b.dataset.v==='built';sheet.classList.toggle('built',built);$$('.view-toggle button',sheet).forEach(x=>x.setAttribute('aria-pressed',x===b))}));
    show(0);
    onVisible(sheet,v=>{if(v&&!seen){seen=true;show(cur)}},{threshold:.35});
  }

  /* ═══ FRAME 03 · BUILDS MOSAIC + ENTRY MODAL ═══ */
  function builds(){
    const host=$('#mosaic');if(!host)return;const ids=ORDER.filter(id=>P[id].group==='build');const cls=['t-a','t-b','t-c','t-d','t-e','t-f'];
    const media=p=>p.loop&&!RM?`<video muted loop playsinline preload="none" poster="${p.shot}" src="${p.loop}"></video>`:`<img loading="lazy" src="${p.shot}" alt="">`;
    host.innerHTML=ids.map((id,i)=>{const p=P[id];return `<button class="tile ${cls[i%cls.length]}${p.phone?' phone':''}" data-id="${id}" aria-label="Open ${esc(p.title)}">${media(p)}<span class="tno">${p.code}</span><span class="chip"><small>${p.code}</small>${esc(p.title)} ↗</span></button>`}).join('');
    $$('video',host).forEach(v=>onVisible(v,on=>{if(on){v.play().catch(()=>{})}else v.pause()},{threshold:.2}));
    const modal=$('#modal');let idx=0,lastFocus=null;
    function render(){const id=ids[idx],p=P[id];const url=(p.visit||p.source).replace(/^https?:\/\//,'').replace(/\/$/,'');
      const vis=p.phone?`<div class="phone-frame"><img src="${p.shot}" alt="${esc(p.title)} screenshot"></div>`:`<div class="browser${p.desktop?' desk':''}">${p.desktop?'':`<div class="bar"><i></i><i></i><i></i><span>${esc(url)}</span></div>`}${p.loop&&!RM?`<video muted loop playsinline autoplay poster="${p.shot}" src="${p.loop}" style="width:100%;display:block"></video>`:`<img src="${p.shot}" alt="${esc(p.title)} screenshot">`}</div>`;
      const body=p.sections.slice(0,2).map(s=>`<p class="body">${s.body[0]}</p>`).join('');
      modal.innerHTML=`<div class="modal-card"><div class="modal-vis"><span class="no">EXP-${p.code}</span>${vis}</div><div class="modal-side"><div class="modal-nav"><button class="ibtn" data-a="prev" aria-label="Previous"><svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5"/></svg></button><button class="ibtn" data-a="next" aria-label="Next"><svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5"/></svg></button><button class="ibtn x" data-a="close" aria-label="Close"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div>
        <div class="entry">entry ${p.code}</div><h3>${esc(p.title)}</h3><p class="one">${esc(p.one)}</p>
        <dl class="kv"><div><dt>date</dt><dd>${esc(p.built)}</dd></div><div><dt>type</dt><dd>${esc(p.type)}</dd></div><div><dt>made with</dt><dd>${p.tech.map(esc).join(', ')}</dd></div><div><dt>status</dt><dd>${esc(p.status)}</dd></div></dl>
        ${body}<div class="acts">${p.visit?`<a class="btn dark" href="${p.visit}" target="_blank" rel="noopener">Open the app ↗</a>`:''}<a class="btn line" href="project.html?p=${id}">Full sheet →</a>${p.source?`<a class="btn line" href="${p.source}" target="_blank" rel="noopener">Source</a>`:''}</div></div></div>`;
      $$('[data-a]',modal).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const a=b.dataset.a;if(a==='close')close();else{idx=(idx+(a==='next'?1:-1)+ids.length)%ids.length;render();$('[data-a="'+a+'"]',modal).focus()}}));
    }
    function open(i){idx=i;lastFocus=document.activeElement;render();modal.classList.add('open');document.body.style.overflow='hidden';setTimeout(()=>$('[data-a="close"]',modal).focus(),50)}
    function close(){modal.classList.remove('open');document.body.style.overflow='';lastFocus&&lastFocus.focus()}
    $$('.tile',host).forEach((t,i)=>t.addEventListener('click',()=>open(i)));
    modal.addEventListener('click',e=>{if(e.target===modal)close()});
    addEventListener('keydown',e=>{if(!modal.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight'){idx=(idx+1)%ids.length;render()}if(e.key==='ArrowLeft'){idx=(idx-1+ids.length)%ids.length;render()}});
  }

  /* ═══ FRAME 04 · OUTSIDE THE GRID — draggable polaroids that flip ═══ */
  const PHOTOS=[
    {src:'podium',x:70,y:70,w:250,r:-4,ar:'4/5',pos:'50% 45%',cap:'at DTTC, DRDO',when:'lucknow · 19 nov 2026',back:'Addressing the MSME Meet at DTTC, DRDO Lucknow, for ShieldNex Aerospace: satellite intelligence.'},
    {src:'hills',x:370,y:30,w:232,r:3,ar:'3/4',cap:'13,000 ft',when:'madhyamaheshwar · oct 2026',back:'Madhyamaheshwar, up to 13,000 ft. A multi-day Himalayan trek with full disconnection. ✓'},
    {src:'run',x:650,y:96,w:200,r:-2,ar:'2/3',pos:'50% 60%',cap:'22.04 km',when:'strava · 22 oct 2026',back:'Half marathon ✓ 22.04 km · 6:47 /km · 2h 29m · 187 m of climbing.',tape:'blue'},
    {src:'desk',x:884,y:44,w:196,r:4,ar:'3/4',pos:'50% 70%',cap:'the night shift',when:'the desk',back:'Lamp on, coffee out, papers open.'},
    {src:'suit',x:64,y:540,w:228,r:3,ar:'4/5',pos:'50% 25%',cap:'suited up',when:'mirror check',back:'Blazer on. It happens.',tape:'blue'},
    {src:'ride',x:336,y:488,w:214,r:-3,ar:'3/4',pos:'50% 60%',cap:'morning//',when:'two wheels',back:'Morning rides, before the city is awake.'},
    {src:'flex',x:600,y:560,w:244,r:2,ar:'4/5',cap:'grip, grit, gravity',when:'calisthenics',back:'50 push-ups in a row ✓ · one-hand pull-up ✓ · next: a freestanding handstand.'},
    {src:'clouds',x:886,y:520,w:204,r:-4,ar:'3/4',pos:'50% 40%',cap:'head in the clouds',when:'wander',back:'Jaipur for 20+ days, no itinerary ✓ · Chennai, 1,800 km from home ✓',tape:'blue'},
    {src:'book',x:190,y:1010,w:216,r:-3,ar:'3/4',cap:'on the desk',when:'reading',back:'David Goggins, Can’t Hurt Me. Part of the 20-books-a-year goal.'},
    {src:'kit',x:470,y:990,w:200,r:4,ar:'3/5',pos:'50% 55%',cap:'the usual kit',when:'bodyweight',back:'Push-up bars and a rope. Bodyweight mastery, no shortcuts.',tape:'blue'},
  ];
  const NOTES=[
    {x:648,y:40,r:-3,t:'1,800 km from home'},
    {x:640,y:452,r:-2,t:'half marathon ✓ next: 42.',svg:'<svg width="40" height="40" style="left:-46px;top:-26px"><path d="M36 30c-6-4-14-12-16-24M20 6l-5 6M20 6l4 7"/></svg>'},
    {x:70,y:938,r:-2,t:'life’s about balance.',cls:'big keep'},
    {x:700,y:948,r:-3,t:'next: a freestanding handstand'},
    {x:750,y:1050,r:-1,t:'I’m chasing range,<br>not just depth.',cls:'caps keep',svg:'<svg width="300" height="12" style="left:0;top:64px"><path d="M2 6c90-5 190-6 296-1"/></svg>'},
    {x:740,y:1250,r:-2,t:'the list is still long.',cls:'caps keep'},
    {x:770,y:1290,r:-3,t:'see for yourself',svg:'<svg width="80" height="150" style="left:150px;top:6px"><path d="M4 8c50 10 70 50 54 130M58 138l-9-10M58 138l6-12"/></svg>'},
  ];
  function wall(){
    const host=$('#wall');if(!host)return;
    host.insertAdjacentHTML('beforeend',PHOTOS.map((p,i)=>`<figure class="pol" data-rv style="left:${p.x}px;top:${p.y}px;--w:${p.w}px;--r:${p.r}deg;--ar:${p.ar};--d:${i%4}" tabindex="0" aria-label="${esc(p.cap)} — press Enter to flip">
      <span class="tape${p.tape==='blue'?' blue':''}" style="--tr:${(i%3-1)*3}deg"></span>
      <div class="inner"><div class="front"><div class="ph"><img loading="lazy" src="assets/img/photos/${p.src}.webp" alt="${esc(p.cap)}" style="object-position:${p.pos||'50% 50%'}"></div><figcaption class="cap">${esc(p.cap)}</figcaption></div>
      <div class="back"><span class="when">${esc(p.when)}</span><p>${esc(p.back)}</p><span class="flip-hint">click to flip back</span></div></div></figure>`).join('')
      +NOTES.map(n=>`<div class="note ${n.cls||''}" style="left:${n.x}px;top:${n.y}px;--r:${n.r}deg">${n.t}${n.svg||''}</div>`).join(''));
    $$('.pol',host).forEach(el=>{window.observeReveal&&observeReveal(el);
      let sx,sy,ox,oy,moved=false,down=false,z=10;
      el.addEventListener('pointerdown',e=>{if(innerWidth<=860)return;down=true;moved=false;sx=e.clientX;sy=e.clientY;ox=parseFloat(el.style.left);oy=parseFloat(el.style.top);el.setPointerCapture(e.pointerId);el.style.zIndex=++wall.z});
      el.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.hypot(dx,dy)>5){moved=true;el.classList.add('dragging')}if(moved){el.style.left=(ox+dx)+'px';el.style.top=(oy+dy)+'px'}});
      el.addEventListener('pointerup',()=>{if(!down)return;down=false;el.classList.remove('dragging');if(!moved)el.classList.toggle('flipped')});
      el.addEventListener('click',e=>{if(innerWidth<=860)el.classList.toggle('flipped')});
      el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.classList.toggle('flipped')}});
    });
  }
  wall.z=20;

  /* punch list (bucket list) */
  const BUCKET=[
    ['Tinker / dabble',[[1,'Restore something old and ride it daily','father’s old bike, rebuilt & running'],[0,'Learn to cook one cuisine end-to-end'],[0,'Learn flute well enough to play something beautiful at 2 AM'],[0,'Get good at billiards'],[0,'Shoot a short film, raw and unscripted'],[0,'Hold a freestanding handstand']]],
    ['Learn',[[1,'50 push-ups in a row','clean reps, chest to floor'],[1,'Do a one-hand pull-up','grip, grit, gravity'],[1,'Run a 10K','legs earned it'],[1,'Run a half marathon','22.04 km · 22 Oct 2026'],[0,'Run a full marathon'],[0,'Read 20+ books in a year'],[0,'Study philosophy seriously'],[0,'Learn enough of 3 languages to hold a conversation'],[0,'Meditate for 30 days straight'],[0,'Learn to swim properly']]],
    ['Wander',[[1,'Live like a local in one city for a month','Jaipur · 20+ days · no itinerary'],[1,'Study far from home','Chennai, 1,800 km from Lucknow'],[0,'Solo trip with zero fixed plan'],[1,'Multi-day Himalayan trek, full disconnection','Madhyamaheshwar · 13,000 ft · Oct 2026'],[0,'Spend a month writing from a foreign city'],[1,'Camp under the stars and go stargazing','camped + stargazed'],[0,'Skydive from 13,000 feet']]],
    ['Build',[[1,'Deploy a production ML system','done ×5'],[1,'Build a mobile app','Spendly, React Native'],[1,'Create a portfolio website','you’re on it'],[0,'Publish a book'],[0,'Publish a peer-reviewed research paper'],[0,'Build a SaaS that earns while I sleep','FrameFinder · live Oct 2026'],[1,'Speak at a conference','ICNCS 2025 · VIT Chennai']]],
  ];
  function punch(){
    const host=$('#punch');if(!host)return;const all=BUCKET.flatMap(c=>c[1]),done=all.filter(x=>x[0]).length;
    const box='<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2"/><path d="M3.5 8.5 7 12l6-9"/></svg>';
    host.innerHTML=`<div class="punch-head"><span class="t">Punch list</span><span class="meter"><span class="track"><i style="width:0"></i></span></span><span class="hand ink">${done} of ${all.length} closed</span></div>
      <div class="punch-cols">${BUCKET.map(([h,items])=>`<div class="punch-col"><h4><span>${h}</span><span>${items.filter(x=>x[0]).length}/${items.length}</span></h4>${items.map(([d,t,n])=>`<div class="pi${d?' done':''}">${box}<span>${esc(t)}${n?`<span class="pn">${esc(n)}</span>`:''}</span></div>`).join('')}</div>`).join('')}</div>`;
    onVisible(host,v=>{if(v){host.classList.add('vis');$('.track i',host).style.width=(done/all.length*100)+'%'}},{threshold:.2});
  }

  /* ═══ FRAME 05 · JOURNEY — schematic, lanes × time ═══ */
  const YX=[[2021,180],[2022,400],[2023,560],[2024,720],[2025,900],[2026,1300],[2027,2300]];
  const X=y=>{for(let i=0;i<YX.length-1;i++){const [a,xa]=YX[i],[b,xb]=YX[i+1];if(y<=b)return xa+(y-a)/(b-a)*(xb-xa)}return YX[YX.length-1][1]};
  const LANES=[['Education',40,170],['Research & awards',170,350],['Work',350,520],['Builds',520,730],['Life',730,840]];
  function journeyNodes(){
    const N=[
      {id:'e1',t:2021,y:70,ref:'U1 · start',yr:'2021',title:'Intermediate, PCM',sub:'RLB School · CGPA 8.7',where:'RLB School · 2021',pts:['Physics, Chemistry, Maths','CGPA 8.7']},
      {id:'e2',t:2021.9,y:70,ref:'U2 · foundation',yr:'2021–24',title:'B.Sc. PCM',sub:'Dr. RML Avadh University',where:'Dr. RML Avadh University, Ayodhya · 2021 – 2024',pts:['Linear algebra, probability & statistics, quantum physics','CGPA 8.1'],span:[2021.5,2024.4]},
      {id:'e3',t:2024.6,y:70,ref:'U3 · uplevel',yr:'2024–26',title:'M.Sc. Data Science',sub:'VIT Chennai · CGPA 8.67',where:'VIT Chennai · 2024 – Aug 2026',pts:['ML, deep learning, NLP, big data analytics','CGPA 8.67, completed Aug 2026'],span:[2024.55,2026.62]},
      {id:'r0',t:2021,x:392,y:190,ref:'R1 · award',yr:'',title:'DST INSPIRE Scholar',sub:'Top 1% nationwide in STEM',where:'Department of Science & Technology, Govt. of India',pts:['Top 1% nationwide in STEM']},
      {id:'r1',t:2024.1,y:190,ref:'R2 · hackathon',yr:'2024',title:'Shaastra, IIT Madras',sub:'Hackathon · took part',where:'IIT Madras · 2024',pts:['Took part in the Shaastra hackathon','Competitive ML']},
      {id:'r3',t:2025.67,y:268,ref:'R3 · research',yr:'2025–26',title:'GDG VIT Chennai',sub:'AI/ML research & workshops',where:'Data Science Researcher · Sep 2025 – May 2026',pts:['AI/ML research, workshops and community'],span:[2025.67,2026.4]},
      {id:'r2',t:2025.98,y:190,ref:'R4 · paper',yr:'2025',title:'ICNCS 2025',sub:'Fake-news paper presented',where:'VIT Chennai · 2025',pts:['Presented my fake-news detection paper','The BERT extension, sheet A-02'],link:'project.html?p=misinformation'},
      {id:'r4',t:2026.88,y:190,ref:'R5 · talk',yr:'19 Nov 2026',title:'DTTC, DRDO Lucknow',sub:'Addressed the MSME Meet',where:'Defence Technology & Test Centre, DRDO · 19 Nov 2026',pts:['Addressed the MSME Meet on DRDO initiatives for regional MSMEs in defence manufacturing','Represented ShieldNex Aerospace: satellite intelligence, securing what’s yours','Takeaway: capacity building is the real bottleneck, and the real opportunity']},
      {id:'w1',t:2023.5,y:400,ref:'W1 · intern',yr:'2023',title:'Deloitte',sub:'Data analytics, virtual',where:'Data analytics virtual internship · 2023',pts:['Data analytics virtual intern']},
      {id:'w2',t:2026.36,y:368,ref:'W2 · intern',yr:'2026–',title:'CDAC India',sub:'ML Engineer intern',where:'ML Engineer intern · May 2026 – present',pts:['Automating ML pipelines','Integrating the Q-Arunayaa Build workspace into QTelescope (Nov 2026)']},
      {id:'w3',t:2026.45,y:446,ref:'W3 · engineer',yr:'2026–',title:'ShieldNex',sub:'GIS & data pipelines',where:'GIS & data pipeline engineer · Jun 2026 – present',pts:['Geospatial pipelines for a defence startup','Under India’s IN-SPACe NGP 2024 programme']},
      {id:'l1',t:2024.6,y:756,ref:'L1 · move',yr:'2024',title:'Lucknow → Chennai',sub:'1,800 km from home',where:'2024 · for the M.Sc.',pts:['Study far from home ✓','1,800 km from Lucknow'],life:1},
      {id:'l2',t:2026.72,y:756,ref:'L2 · trek',yr:'Oct 2026',title:'Madhyamaheshwar',sub:'Himalayan trek · 13,000 ft',where:'Himalayan trek · Oct 2026',pts:['Multi-day trek, full disconnection ✓','Up to 13,000 ft'],life:1},
      {id:'now',t:2026.99,x:2400,y:406,ref:'now',yr:'Dec 2026',title:'Open to work',sub:'DS / ML Engineer roles',where:'Data Scientist / ML Engineer roles',pts:['Full-time roles, research collaborations and interesting builds','anubhavverma9369@gmail.com'],now:1,link:'mailto:anubhavverma9369@gmail.com'},
    ];
    const MONTH={'Jan':0,'Feb':1,'Mar':2,'Apr':3,'May':4,'Jun':5,'Jul':6,'Aug':7,'Sep':8,'Oct':9,'Nov':10,'Dec':11};
    const rows=[-1e9,-1e9,-1e9],ry=[548,612,676];
    ORDER.map(id=>({id,p:P[id]})).map(o=>{const m=o.p.built.match(/([A-Z][a-z]{2})\s+(\d{4})/);o.t=m?+m[2]+MONTH[m[1]]/12:+o.p.built+.55;return o}).sort((a,b)=>a.t-b.t).forEach(o=>{
      const x=X(o.t);let r=rows.findIndex(end=>x>end+8);if(r<0)r=0;rows[r]=x+150;
      N.push({id:'b-'+o.id,t:o.t,y:ry[r],ref:o.p.code,yr:o.p.built,title:o.p.title.length>16?o.p.short:o.p.title,full:o.p.title,sub:'',where:`${o.p.type} · ${o.p.built}`,pts:o.p.metrics.map(m=>`${m.v} — ${m.cap}`),build:1,link:'project.html?p='+o.id,tags:o.p.tech.slice(0,4),note:o.p.note});
    });
    N.forEach(n=>{if(n.x==null)n.x=Math.round(X(n.t))});
    return N;
  }
  function journey(){
    const wrap=$('#jwrap');if(!wrap)return;const N=journeyNodes(),byId=Object.fromEntries(N.map(n=>[n.id,n]));
    const CW=2650,CH=850,BUS=532;
    // [from, to, route]  route: h = elbow from right pin to left pin · v = from top/bottom centre
    const LINKS=[['e1','e2'],['e2','e3'],['e1','r0'],['e2','r1'],['e2','w1'],['e3','r3'],['e3','b-misinformation','bus'],['b-misinformation','r2','v'],['r2','r4'],['w3','r4'],['w1','w2'],['w1','w3'],['l1','l2'],
      ['r4','now'],['w2','now'],['w3','now'],['l2','now'],['bus','now']];
    let html=`<div class="jcanvas" id="jcanvas" style="width:${CW}px;height:${CH}px">`;
    LANES.forEach(([l,y0],i)=>{html+=`<div class="lane-band" style="top:${y0}px;width:${CW}px"></div><span class="lane-label" style="top:${y0+10}px">${String(i+1).padStart(2,'0')} · ${l}</span>`});
    YX.slice(0,-1).forEach(([y,x])=>{html+=`<span class="yr-line" style="left:${x}px;top:22px;height:${CH-22}px"></span><span class="yr" style="left:${x+6}px;top:14px">${y}</span>`});
    html+=`<svg class="wires" width="${CW}" height="${CH}" id="jsvg"></svg>`;
    N.forEach(n=>{html+=`<button class="chipn${n.build?' build':''}${n.life?' life':''}${n.tbd?' tbd':''}${n.now?' now':''}" data-id="${n.id}" style="left:${n.x}px;top:${n.y}px"><span class="ref"><span>${esc(n.ref)}</span><span>${esc(n.yr)}</span></span><h4>${esc(n.title)}</h4>${n.sub?`<p>${esc(n.sub)}</p>`:''}</button>`});
    html+=`</div><div class="jlegend"><span><i></i>milestone</span><span><i class="d"></i>life</span></div><div class="jmini" id="jmini"></div>
      <aside class="jdrawer" id="jdrawer" aria-live="polite"></aside>
      <div class="jhud"><button class="jbtn play" id="jplay"><svg viewBox="0 0 10 10"><path d="M1 0l9 5-9 5z"/></svg><span>play the route</span></button><button class="jbtn" id="jin" aria-label="Zoom in">+</button><button class="jbtn" id="jout" aria-label="Zoom out">−</button><button class="jbtn" id="jfit" aria-label="Fit">⊡</button><span class="jfocus" id="jfocus">focus · <b>hover a part</b></span></div>`;
    wrap.innerHTML=html;
    const canvas=$('#jcanvas'),svg=$('#jsvg'),drawer=$('#jdrawer'),focus=$('#jfocus'),mini=$('#jmini');
    const chips=Object.fromEntries($$('.chipn',canvas).map(c=>[c.dataset.id,c]));
    const box=id=>{const n=byId[id],c=chips[id];return {x:n.x,y:n.y,w:c.offsetWidth,h:c.offsetHeight}};
    const elbow=(x1,y1,x2,y2,mx)=>{if(Math.abs(y2-y1)<1)return `M${x1} ${y1}H${x2}`;const r=Math.min(8,Math.abs(y2-y1)/2),sg=y2>y1?1:-1;return `M${x1} ${y1}H${mx-r}Q${mx} ${y1} ${mx} ${y1+sg*r}V${y2-sg*r}Q${mx} ${y2} ${mx+r} ${y2}H${x2}`};
    function wires(){let s='';const ids=[];
      N.filter(n=>n.span).forEach(n=>{const b=box(n.id),y=n.y+b.h+12,a=X(n.span[0]),e=X(n.span[1]);s+=`<path class="wire" d="M${a} ${y-4}v8M${e} ${y-4}v8M${a} ${y}H${e}"/>`});
      // builds bus: one rail along the top of the lane, a tap down to every build
      const builds=N.filter(n=>n.build),bx0=Math.min(...builds.map(n=>n.x))-30,nb=box('now');
      s+=`<path class="wire" id="jbus" d="M${bx0} ${BUS}H${nb.x+nb.w/2}V${nb.y+nb.h}"/>`;ids.push('jbus');
      builds.forEach(n=>{const b=box(n.id);s+=`<path class="wire" data-a="${n.id}" data-b="bus" d="M${n.x+24} ${BUS}V${n.y}"/><circle cx="${n.x+24}" cy="${BUS}" r="2.4" fill="#9AA0A9"/>`});
      s+=`<text x="${bx0}" y="${BUS-6}" style="font:9px 'Architects Daughter';letter-spacing:.14em;fill:#8B909A">BUILD BUS · 10 SHIPPED</text>`;
      LINKS.forEach(([a,b,rt],i)=>{if(a==='bus'||b==='bus'&&rt!=='bus')return;const A=box(a),B=box(b);let d;
        if(rt==='bus'){const x1=A.x+A.w,y1=A.y+A.h/2;d=elbow(x1,y1,bx0,BUS,x1+40)}
        else if(rt==='v'){const x1=A.x+A.w,y1=A.y+A.h/2,x2=Math.round(B.x+B.w*.6),y2=B.y+B.h;d=`M${x1} ${y1}H${x2-8}Q${x2} ${y1} ${x2} ${y1-8}V${y2}`}
        else{const x1=A.x+A.w,y1=A.y+A.h/2,x2=B.x,y2=B.y+B.h/2;d=elbow(x1,y1,x2,y2,Math.round(x1+Math.min(40,(x2-x1)/2)))}
        s+=`<path class="wire" id="jw${i}" data-a="${a}" data-b="${b}" d="${d}"/>`;ids.push('jw'+i)});
      if(!RM)s+=ids.filter((_,k)=>k%2===0).map((id,k)=>`<circle class="wire-pulse" r="2.6"><animateMotion dur="${(id==='jbus'?6:3)+k%3}s" begin="${k*.45}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join('');
      svg.innerHTML=s}
    let sc=.72,px=0,py=0;const apply=()=>{canvas.style.transform=`translate(${px}px,${py}px) scale(${sc})`;miniSync()};
    const clamp=()=>{const W=wrap.clientWidth,H=wrap.clientHeight;px=Math.min(120,Math.max(W-CW*sc-120,px));py=Math.min(80,Math.max(H-CH*sc-80,py))};
    function fit(){const W=wrap.clientWidth,H=wrap.clientHeight;const x0=960,x1=2600;sc=Math.min(1,(H-64)/CH,(W-40)/(x1-x0));px=20-x0*sc;py=(H-CH*sc)/2-14;if(W<700){sc=.6;px=W-CW*sc;py=8}clamp();apply()}
    function zoom(f,cx=wrap.clientWidth/2,cy=wrap.clientHeight/2){const o=sc;sc=Math.max(.3,Math.min(1.6,sc*f));px=cx-(cx-px)*(sc/o);py=cy-(cy-py)*(sc/o);clamp();apply()}
    function centerOn(n,s=1){const b=box(n.id);const W=wrap.clientWidth-(innerWidth>860?340:0),H=wrap.clientHeight-(innerWidth>860?0:220);sc=s;px=W/2-(n.x+b.w/2)*sc;py=H/2-(n.y+b.h/2)*sc;canvas.style.transition='transform .9s cubic-bezier(.45,0,.25,1)';apply();setTimeout(()=>canvas.style.transition='',950)}
    let drag=false,sx,sy,ox,oy,moved=false;
    wrap.addEventListener('pointerdown',e=>{if(e.target.closest('.jhud,.jdrawer,.jmini'))return;drag=true;moved=false;sx=e.clientX;sy=e.clientY;ox=px;oy=py});
    addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.hypot(dx,dy)>4){moved=true;stopPlay();wrap.classList.add('grabbing')}if(moved){px=ox+dx;py=oy+dy;clamp();apply()}});
    addEventListener('pointerup',()=>{drag=false;wrap.classList.remove('grabbing')});
    wrap.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();const r=wrap.getBoundingClientRect();zoom(e.deltaY>0?.92:1.08,e.clientX-r.left,e.clientY-r.top)},{passive:false});
    let pinch=0;wrap.addEventListener('touchmove',e=>{if(e.touches.length===2){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(pinch)zoom(d/pinch);pinch=d}},{passive:true});wrap.addEventListener('touchend',()=>pinch=0);
    $('#jin').onclick=()=>zoom(1.2);$('#jout').onclick=()=>zoom(1/1.2);$('#jfit').onclick=()=>{stopPlay();fit()};
    function miniBuild(){const k=160/CW;mini.style.height=(CH*k)+'px';mini.innerHTML=N.map(n=>{const b=box(n.id);return `<i data-id="${n.id}" style="left:${n.x*k}px;top:${n.y*k}px;width:${b.w*k}px;height:${b.h*k}px"></i>`}).join('')+'<span class="vp"></span>'}
    function miniSync(){const vp=mini.querySelector('.vp');if(!vp)return;const k=160/CW;Object.assign(vp.style,{left:(-px/sc*k)+'px',top:(-py/sc*k)+'px',width:(wrap.clientWidth/sc*k)+'px',height:(wrap.clientHeight/sc*k)+'px'})}
    function highlight(id){$$('.chipn',canvas).forEach(c=>c.classList.toggle('on',c.dataset.id===id));$$('.wire',svg).forEach(w=>w.classList.toggle('on',!!id&&(w.dataset.a===id||w.dataset.b===id)));$$('i',mini).forEach(i=>i.classList.toggle('on',i.dataset.id===id))}
    function openDrawer(n){highlight(n.id);
      drawer.innerHTML=`<div class="ref"><span>${esc(n.ref)}${n.yr?' · '+esc(n.yr):''}</span><button class="ibtn" id="jclose" aria-label="Close"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div><h3>${esc(n.full||n.title)}</h3><p class="where">${esc(n.where)}</p>${n.note?`<p class="note-sc">${esc(n.note)}</p>`:''}<ul>${n.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>${n.tags?`<div class="tags">${n.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}${n.link?`<a class="btn ${n.build?'dark':'line'}" href="${n.link}">${n.build?'Open the sheet →':n.now?'Email me ↗':'Read more →'}</a>`:''}`;
      drawer.classList.add('open');$('#jclose').onclick=()=>{drawer.classList.remove('open');highlight(null);stopPlay()}}
    $$('.chipn',canvas).forEach(c=>{const n=byId[c.dataset.id];
      c.addEventListener('mouseenter',()=>{focus.innerHTML=`focus · <b>${esc(n.title)}</b> · ${esc(n.where)}`});
      c.addEventListener('mouseleave',()=>{focus.innerHTML='focus · <b>hover a part</b>'});
      c.addEventListener('click',()=>{if(moved)return;stopPlay();openDrawer(n)})});
    const route=[...N].sort((a,b)=>a.t-b.t);let playT=0,step=0;const playBtn=$('#jplay');
    function stopPlay(){if(!playT)return;clearTimeout(playT);playT=0;playBtn.querySelector('span').textContent='play the route'}
    function next(){const n=route[step++];if(!n){stopPlay();return}centerOn(n,.95);openDrawer(n);playT=setTimeout(next,2300)}
    playBtn.onclick=()=>{if(playT){stopPlay();return}step=0;playBtn.querySelector('span').textContent='stop';playT=1;next()};
    const init=()=>{wires();miniBuild();fit()};
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(init);
    addEventListener('resize',()=>{clearTimeout(journey.rt);journey.rt=setTimeout(fit,200)});
  }

  /* ═══ FRAME 06 · SIGNED OFF — stamps + table ═══ */
  const CHECKS=[
    {pin:'A',by:'DST, Govt. of India',what:'INSPIRE Scholar',note:'Top 1% nationwide in STEM.',top:'dst · govt. of india',mid:'INSPIRE',sub:'top 1% · stem',bot:'scholar',x:24,y:30,r:-8,
      body:'Selected as a <mark>DST INSPIRE Scholar</mark>, a Government of India scholarship for the <mark>top 1% of students nationwide</mark> in science.',seal:'DST',role:'Department of Science & Technology'},
    {pin:'B',by:'ICNCS 2025',what:'Paper presented',note:'Fake-news detection with BERT.',top:'icncs 2025 · vit chennai',mid:'PAPER',sub:'fake news',bot:'presented',x:244,y:50,r:-3,
      body:'Presented my <mark>fake-news detection paper</mark> at ICNCS 2025, VIT Chennai: the fine-tuned BERT model behind the browser extension on sheet A-02.',seal:'ICN',role:'Conference · VIT Chennai'},
    {pin:'C',by:'DTTC, DRDO Lucknow',what:'Addressed the MSME Meet',note:'For ShieldNex Aerospace, 19 Nov 2026.',top:'dttc · drdo · lucknow',mid:'TALK',sub:'msme meet',bot:'19 · 11 · 2026',x:462,y:24,r:5,
      body:'On <mark>19 November 2026</mark> I addressed the MSME Meet at the <mark>Defence Technology & Test Centre (DTTC), DRDO, Lucknow</mark>, representing ShieldNex Aerospace, and shared what we are building: satellite intelligence. What stayed with me: DRDO is bringing regional MSMEs in as partners in building capability, not as vendors on the sidelines.',seal:'DRDO',role:'Ministry of Defence, Govt. of India'},
    {pin:'D',by:'NPTEL, IIT Madras',what:'Elite certificate',note:'Large Language Models.',top:'nptel · iit madras',mid:'ELITE',sub:'llms',bot:'certified',x:60,y:212,r:7,
      body:'Earned an <mark>NPTEL Elite certificate in Large Language Models</mark> from IIT Madras.',seal:'NPTEL',role:'IIT Madras'},
    {pin:'E',by:'Intel Unnati',what:'Generative AI',note:'Certification.',top:'intel unnati',mid:'GenAI',sub:'generative ai',bot:'certified',x:262,y:200,r:4,
      body:'Completed <mark>Generative AI</mark> through the Intel Unnati programme.',seal:'INTEL',role:'Intel Unnati'},
    {pin:'F',by:'IBM',what:'Quantum Information',note:'Badge.',top:'ibm quantum',mid:'|ψ⟩',sub:'quantum info',bot:'badge',x:466,y:214,r:-6,
      body:'Earned IBM’s <mark>Quantum Information badge</mark>, the groundwork for the 4-qubit circuit on sheet A-01.',seal:'IBM',role:'IBM Quantum'},
  ];
  function stampSVG(c,i){const R=60,id='sp'+i;return `<svg viewBox="-66 -66 132 132"><defs><path id="${id}t" d="M-47 0a47 47 0 0 1 94 0"/><path id="${id}b" d="M-50 0a50 50 0 0 0 100 0"/></defs><circle class="ring" r="${R}"/><circle class="ring2" r="${R-17}"/><text><textPath href="#${id}t" startOffset="50%" text-anchor="middle"${c.top.length>16?' textLength="128" lengthAdjust="spacing"':''}>${esc(c.top)}</textPath></text><text><textPath href="#${id}b" startOffset="50%" text-anchor="middle" dominant-baseline="hanging"${c.bot.length>16?' textLength="120" lengthAdjust="spacing"':''}>${esc(c.bot)}</textPath></text><text class="mid" y="6">${esc(c.mid)}</text><text class="sub" y="22">${esc(c.sub)}</text></svg>`}
  function signed(){
    const host=$('#signedBody');if(!host)return;
    host.innerHTML=`<div class="signed-top"><div><div class="stampboard" id="board">${CHECKS.map((c,i)=>`<button class="stamp" data-i="${i}" style="left:${c.x}px;top:${c.y}px;--r:${c.r}deg" aria-label="${esc(c.by)}: ${esc(c.what)}">${stampSVG(c,i)}<span class="pinlbl">${c.pin}</span></button>`).join('')}</div><div class="board-cap">↳ six stamps, as issued · click one</div></div>
      <div class="feature" id="feature"></div></div>
      <table class="ctable"><thead><tr><th>check</th><th>issued by</th><th>what</th><th>note</th><th>pin</th></tr></thead><tbody>${CHECKS.map((c,i)=>`<tr data-i="${i}"><td class="chk">chk ${i+1}</td><td class="by">${esc(c.by)}</td><td class="role">${esc(c.what)}</td><td>${esc(c.note)}</td><td class="pin">${c.pin}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td colspan="2">project · <b>Anubhav Verma, ML engineer</b></td><td>frame 06 / 07</td><td>scale 1:1</td><td>status · <b>approved</b></td></tr></tfoot></table>`;
    const feat=$('#feature'),stamps=$$('.stamp',host),rows=$$('tbody tr',host);let cur=-1,hov=false;
    function pick(i,thud){if(i===cur)return;cur=i;const c=CHECKS[i];
      stamps.forEach((s,j)=>{s.classList.toggle('on',j===i);s.classList.remove('thud')});if(thud&&!RM){void stamps[i].offsetWidth;stamps[i].classList.add('thud')}
      rows.forEach((r,j)=>r.classList.toggle('on',j===i));
      feat.innerHTML=`<div class="k">chk ${i+1} · ${esc(c.what)}</div><blockquote>${c.body}</blockquote><div class="who"><span class="seal">${esc(c.seal)}</span><div><b>${esc(c.by)}</b><span>${esc(c.role)}</span></div></div><div class="sig">✓ checked</div>`}
    stamps.forEach((s,i)=>s.addEventListener('click',()=>pick(i,true)));rows.forEach((r,i)=>r.addEventListener('click',()=>pick(i,true)));
    host.addEventListener('mouseenter',()=>hov=true);host.addEventListener('mouseleave',()=>hov=false);
    pick(0);let vis=false;onVisible(host,v=>vis=v,{threshold:.3});
    if(!RM)setInterval(()=>{if(vis&&!hov&&!document.hidden)pick((cur+1)%CHECKS.length,true)},4200);
  }

  /* ═══ FRAME 07 · WRITING ═══ */
  function writing(){const host=$('#register');if(!host||!window.renderRegister)return;window.renderRegister(host,{limit:3,peek:$('#regPeek')}).then(()=>window.rebuildMinimap&&window.rebuildMinimap())}

  addEventListener('DOMContentLoaded',()=>{intro();avatar();cube();staff();sheets();builds();wall();punch();journey();signed();writing()});
})();
